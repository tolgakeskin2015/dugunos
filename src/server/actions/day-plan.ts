"use server";
import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { and, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { TIME_RE, dayMinutes, starterItems } from "@/lib/day-plan";
import { maskContactInfo } from "@/lib/quotes";
import { AuthzError, assertCouple } from "@/server/authz";
import { eligibleVendors } from "@/server/queries/real-weddings";
import { notify } from "@/server/notify";

const PATH = "/panel/dugun-gunu";
const MAX_ITEMS = 150;
const opt = (max: number) => z.string().trim().max(max).optional().transform((v) => v || null);

const itemSchema = z
  .object({
    id: z.string().uuid().optional().or(z.literal("").transform(() => undefined)),
    day: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().or(z.literal("").transform(() => undefined)),
    startTime: z.string().regex(TIME_RE, "Saat seçin."),
    endTime: z.string().regex(TIME_RE).optional().or(z.literal("").transform(() => undefined)),
    title: z.string().trim().min(2, "Ne yapılacağını yazın.").max(160),
    location: opt(200),
    responsible: opt(120),
    notes: opt(500),
    businessId: z.string().uuid().optional().or(z.literal("").transform(() => undefined)),
  })
  .refine((d) => !d.endTime || dayMinutes(d.endTime) > dayMinutes(d.startTime), { path: ["endTime"], message: "Bitiş başlangıçtan sonra olmalı." });

export async function saveDayItem(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("wedding_day", { edit: true });
    const parsed = itemSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (d.businessId && !(await eligibleVendors(ctx.coupleId)).some((v) => v.id === d.businessId))
      return { fieldErrors: { businessId: "Yalnızca onaylı rezervasyonunuz olan firmalar atanabilir." } };
    // Akış firmalarla paylaşılabildiği için notlarda iletişim bilgisi tutulmaz
    const notes = d.notes ? maskContactInfo(d.notes).text : null;
    const values = { day: d.day ?? null, startTime: d.startTime, endTime: d.endTime ?? null, title: d.title, location: d.location, responsible: d.responsible, notes, businessId: d.businessId ?? null, updatedAt: new Date() };
    let before: { businessId: string | null; startTime: string; day: string | null } | undefined;
    if (d.id) {
      [before] = await db.select({ businessId: s.dayPlanItems.businessId, startTime: s.dayPlanItems.startTime, day: s.dayPlanItems.day }).from(s.dayPlanItems).where(and(eq(s.dayPlanItems.id, d.id), eq(s.dayPlanItems.projectId, ctx.projectId)));
      if (!before) return { error: "Madde bulunamadı." };
      await db.update(s.dayPlanItems).set(values).where(and(eq(s.dayPlanItems.id, d.id), eq(s.dayPlanItems.projectId, ctx.projectId)));
    } else {
      if ((await db.$count(s.dayPlanItems, eq(s.dayPlanItems.projectId, ctx.projectId))) >= MAX_ITEMS) return { error: `En fazla ${MAX_ITEMS} madde eklenebilir.` };
      await db.insert(s.dayPlanItems).values({ projectId: ctx.projectId, ...values });
    }
    // Firmaya haber: yeni atama ya da atanmış görevin saati/günü değişti
    if (values.businessId) {
      const fresh = !before || before.businessId !== values.businessId;
      const moved = before && !fresh && (before.startTime !== values.startTime || before.day !== values.day);
      if (fresh || moved) {
        const managers = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, values.businessId), inArray(s.businessMembers.role, ["owner", "manager"])));
        const title = fresh ? `${ctx.coupleName} düğün günü akışında size görev verdi: ${values.startTime} ${values.title}` : `${ctx.coupleName} düğün günü görevinizin saatini güncelledi: ${values.startTime} ${values.title}`;
        for (const m of managers) await notify(m.userId, { type: "wedding_day_task", title, link: "/isletme/operasyon" });
      }
    }
    revalidatePath(PATH);
    return { ok: true, message: d.id ? "Güncellendi." : "Akışa eklendi." };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}

export async function deleteDayItem(fd: FormData) {
  const ctx = await assertCouple("wedding_day", { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  await db.delete(s.dayPlanItems).where(and(eq(s.dayPlanItems.id, id), eq(s.dayPlanItems.projectId, ctx.projectId)));
  revalidatePath(PATH);
}

/** Boş akışa tören saatine göre kaydırılmış örnek program ekler. */
export async function applyStarterPlan() {
  const ctx = await assertCouple("wedding_day", { edit: true });
  if ((await db.$count(s.dayPlanItems, eq(s.dayPlanItems.projectId, ctx.projectId))) > 0) return;
  const [p] = await db.select({ time: s.weddingProjects.weddingTime }).from(s.weddingProjects).where(eq(s.weddingProjects.id, ctx.projectId));
  await db.insert(s.dayPlanItems).values(starterItems(p?.time).map((i) => ({ projectId: ctx.projectId, startTime: i.startTime, title: i.title, responsible: i.responsible ?? null })));
  revalidatePath(PATH);
}

export async function setDayPlanSharing(fd: FormData) {
  const ctx = await assertCouple("wedding_day", { edit: true });
  const op = z.enum(["on", "off", "rotate"]).parse(fd.get("op"));
  const key = op === "off" ? null : randomBytes(18).toString("base64url");
  await db.update(s.weddingProjects).set({ dayPlanKey: key }).where(eq(s.weddingProjects.id, ctx.projectId));
  revalidatePath(PATH);
}
