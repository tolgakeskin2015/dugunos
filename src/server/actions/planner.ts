"use server";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { parseTRYToKurus } from "@/lib/money";
import type { CoupleScope } from "@/lib/permissions";
import {
  HOME_CHECKLIST,
  HOME_ROOMS,
  HOME_STATUS,
  HOME_SUGGESTIONS,
  HONEYMOON_CHECKLIST,
  HONEYMOON_GROUPS,
  HONEYMOON_STATUS,
  MAX_PLANNER_ITEMS,
  PURCHASE_STATUS,
  type HomeRoom,
  type PlannerData,
  type PlannerItem,
  type PlannerKey,
} from "@/lib/planner";
import { AuthzError, assertCouple } from "@/server/authz";

const CFG: Record<PlannerKey, { scope: CoupleScope; path: string; groups: string[] | null; statuses: string[]; checks: string[] }> = {
  honeymoon: { scope: "honeymoon", path: "/panel/balayi", groups: Object.keys(HONEYMOON_GROUPS), statuses: Object.keys(HONEYMOON_STATUS), checks: HONEYMOON_CHECKLIST.map((c) => c.key) },
  home: { scope: "trousseau", path: "/panel/ev-kurma", groups: Object.keys(HOME_ROOMS), statuses: Object.keys(HOME_STATUS), checks: HOME_CHECKLIST.map((c) => c.key) },
  purchases: { scope: "purchases", path: "/panel/satin-alimlar", groups: null, statuses: Object.keys(PURCHASE_STATUS), checks: [] },
};

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const keySchema = z.enum(["honeymoon", "home", "purchases"]);
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin.");

async function load(projectId: string, key: PlannerKey) {
  const [row] = await db.select().from(s.coupleToolData).where(and(eq(s.coupleToolData.projectId, projectId), eq(s.coupleToolData.key, key)));
  return { row, data: (row?.data ?? {}) as PlannerData };
}
async function save(projectId: string, key: PlannerKey, rowId: string | undefined, data: PlannerData) {
  if (rowId) await db.update(s.coupleToolData).set({ data, updatedAt: new Date() }).where(eq(s.coupleToolData.id, rowId));
  else await db.insert(s.coupleToolData).values({ projectId, key, data }).onConflictDoUpdate({ target: [s.coupleToolData.projectId, s.coupleToolData.key], set: { data, updatedAt: new Date() } });
}

const itemSchema = z.object({
  key: keySchema,
  id: z.string().uuid().or(z.literal("")).default(""),
  title: z.string().trim().min(2, "Ad yazın.").max(160),
  group: z.string().trim().max(80).default(""),
  date: isoDate.or(z.literal("")).default(""),
  amount: z.string().trim().max(20).default(""),
  status: z.string().max(20),
  note: z.string().trim().max(500).default(""),
  measure: z.string().trim().max(60).default(""),
  priority: z.enum(["must", "nice", ""]).default(""),
});

/** Plan kalemi ekler veya günceller (balayı rezervasyonu, ev eşyası, sipariş). */
export async function savePlannerItem(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const parsed = itemSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const cfg = CFG[d.key];
    const ctx = await assertCouple(cfg.scope, { edit: true });
    if (cfg.groups && !cfg.groups.includes(d.group)) return { fieldErrors: { group: "Bir seçenek seçin." } };
    if (!cfg.groups && d.group.length < 2) return { fieldErrors: { group: d.key === "purchases" ? "Mağaza veya satıcı adını yazın." : "Bir seçenek seçin." } };
    if (!cfg.statuses.includes(d.status)) return { fieldErrors: { status: "Durum seçin." } };
    let amount: number | null = null;
    if (d.amount) {
      amount = parseTRYToKurus(d.amount);
      if (amount === null || amount < 0 || amount > 10_000_000_000) return { fieldErrors: { amount: "Geçerli bir tutar girin." } };
    }
    const { row, data } = await load(ctx.projectId, d.key);
    const items = data.items ?? [];
    const item: PlannerItem = { id: d.id || crypto.randomUUID(), title: d.title, group: d.group, date: d.date || null, amount, status: d.status, note: d.note || null, measure: d.measure || null, priority: d.priority || null };
    if (d.id) {
      const i = items.findIndex((x) => x.id === d.id);
      if (i < 0) return { error: "Kayıt bulunamadı." };
      items[i] = item;
    } else {
      if (items.length >= MAX_PLANNER_ITEMS) return { error: `En fazla ${MAX_PLANNER_ITEMS} kayıt ekleyebilirsiniz.` };
      items.push(item);
    }
    await save(ctx.projectId, d.key, row?.id, { ...data, items });
    revalidatePath(cfg.path);
    return { ok: true, message: d.id ? "Güncellendi." : "Eklendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function setPlannerItemStatus(fd: FormData) {
  const key = keySchema.parse(fd.get("key"));
  const cfg = CFG[key];
  const ctx = await assertCouple(cfg.scope, { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  const status = z.string().parse(fd.get("status"));
  const { row, data } = await load(ctx.projectId, key);
  if (!row) return;
  const items = (data.items ?? []).flatMap((x) => (x.id !== id ? [x] : status === "__delete" ? [] : cfg.statuses.includes(status) ? [{ ...x, status }] : [x]));
  await save(ctx.projectId, key, row.id, { ...data, items });
  revalidatePath(cfg.path);
}

export async function togglePlannerCheck(fd: FormData) {
  const key = keySchema.parse(fd.get("key"));
  const cfg = CFG[key];
  const ctx = await assertCouple(cfg.scope, { edit: true });
  const check = z.string().parse(fd.get("check"));
  if (!cfg.checks.includes(check)) throw new AuthzError("Geçersiz madde.");
  const { row, data } = await load(ctx.projectId, key);
  const checks = { ...(data.checks ?? {}), [check]: !data.checks?.[check] };
  await save(ctx.projectId, key, row?.id, { ...data, checks });
  revalidatePath(cfg.path);
}

const honeymoonInfo = z.object({
  destination: z.string().trim().max(120).default(""),
  startDate: isoDate.or(z.literal("")).default(""),
  endDate: isoDate.or(z.literal("")).default(""),
  budget: z.string().trim().max(20).default(""),
});

export async function saveHoneymoonInfo(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("honeymoon", { edit: true });
    const parsed = honeymoonInfo.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (d.startDate && d.endDate && d.endDate < d.startDate) return { fieldErrors: { endDate: "Dönüş, gidişten önce olamaz." } };
    const budget = d.budget ? parseTRYToKurus(d.budget) : null;
    if (d.budget && (budget === null || budget <= 0)) return { fieldErrors: { budget: "Geçerli bir tutar girin." } };
    const { row, data } = await load(ctx.projectId, "honeymoon");
    await save(ctx.projectId, "honeymoon", row?.id, { ...data, info: { destination: d.destination || null, startDate: d.startDate || null, endDate: d.endDate || null, budget } });
    revalidatePath("/panel/balayi");
    return { ok: true, message: "Balayı bilgileri kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

/** Ev kurma: oda ölçüleri ve toplam bütçe. */
export async function saveHomeInfo(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("trousseau", { edit: true });
    const info: Record<string, string | number | null> = {};
    for (const room of Object.keys(HOME_ROOMS)) {
      const v = String(fd.get(`m_${room}`) ?? "").trim().slice(0, 60);
      info[`m_${room}`] = v || null;
    }
    const b = String(fd.get("budget") ?? "").trim();
    const budget = b ? parseTRYToKurus(b) : null;
    if (b && (budget === null || budget <= 0)) return { fieldErrors: { budget: "Geçerli bir tutar girin." } };
    info.budget = budget;
    const { row, data } = await load(ctx.projectId, "home");
    await save(ctx.projectId, "home", row?.id, { ...data, info });
    revalidatePath("/panel/ev-kurma");
    return { ok: true, message: "Kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

/** Seçilen odanın önerilen eşyalarını listeye ekler (zaten olanları atlar). */
export async function addHomeSuggestions(fd: FormData) {
  const ctx = await assertCouple("trousseau", { edit: true });
  const room = z.enum(Object.keys(HOME_ROOMS) as [HomeRoom, ...HomeRoom[]]).parse(fd.get("room"));
  const { row, data } = await load(ctx.projectId, "home");
  const items = data.items ?? [];
  const have = new Set(items.filter((i) => i.group === room).map((i) => i.title.toLocaleLowerCase("tr")));
  for (const title of HOME_SUGGESTIONS[room]) {
    if (items.length >= MAX_PLANNER_ITEMS) break;
    if (!have.has(title.toLocaleLowerCase("tr"))) items.push({ id: crypto.randomUUID(), title, group: room, status: "needed", priority: "must", amount: null, date: null, note: null, measure: null });
  }
  await save(ctx.projectId, "home", row?.id, { ...data, items });
  revalidatePath("/panel/ev-kurma");
}
