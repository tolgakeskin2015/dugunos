"use server";
import { revalidatePath } from "next/cache";
import { and, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { NIKAH_DOCS, NIKAH_KINDS, PROVA_KINDS, SIDES, TROUSSEAU_CATEGORIES, TROUSSEAU_STARTER, TROUSSEAU_STATUS } from "@/lib/couple-tools";
import { parseTRYToKurus } from "@/lib/money";
import { AuthzError, assertCouple } from "@/server/authz";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}

const sideEnum = z.enum(Object.keys(SIDES) as [keyof typeof SIDES, ...(keyof typeof SIDES)[]]);

// ───────────── Çeyiz listesi ─────────────

const MAX_ITEMS = 500;

const itemSchema = z.object({
  category: z.enum(TROUSSEAU_CATEGORIES),
  name: z.string().trim().min(1, "Ürün adını yazın.").max(120),
  quantity: z.coerce.number().int().min(1).max(999).default(1),
  side: sideEnum.default("ortak"),
  amount: z.string().trim().max(20).optional(),
  note: z.string().trim().max(300).optional(),
});

export async function addTrousseauItem(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("trousseau", { edit: true });
    const parsed = itemSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const amount = d.amount ? parseTRYToKurus(d.amount) : null;
    if (d.amount && amount === null) return { fieldErrors: { amount: "Tutarı 12.500 veya 12500,50 biçiminde yazın." } };
    const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(s.trousseauItems).where(eq(s.trousseauItems.projectId, ctx.projectId));
    if (n >= MAX_ITEMS) return { error: `Listede en fazla ${MAX_ITEMS} kalem olabilir.` };
    await db.insert(s.trousseauItems).values({ projectId: ctx.projectId, category: d.category, name: d.name, quantity: d.quantity, side: d.side, amount, note: d.note || null, createdBy: ctx.viewer.id });
    revalidatePath("/panel/ceyiz");
    return { ok: true, message: "Eklendi." };
  } catch (e) {
    return fail(e);
  }
}

/** Hazır listeden seçilen kategorileri ekler; listede aynı adla olanlar tekrar eklenmez. */
export async function addTrousseauStarter(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("trousseau", { edit: true });
    const cats = fd.getAll("cat").map(String).filter((c): c is keyof typeof TROUSSEAU_STARTER => c in TROUSSEAU_STARTER);
    if (!cats.length) return { error: "En az bir kategori seçin." };
    const existing = await db.select({ name: s.trousseauItems.name }).from(s.trousseauItems).where(eq(s.trousseauItems.projectId, ctx.projectId));
    const have = new Set(existing.map((e) => e.name.toLocaleLowerCase("tr-TR")));
    const rows = cats.flatMap((c) => TROUSSEAU_STARTER[c].filter((n) => !have.has(n.toLocaleLowerCase("tr-TR"))).map((name) => ({ projectId: ctx.projectId, category: c, name, createdBy: ctx.viewer.id })));
    if (existing.length + rows.length > MAX_ITEMS) return { error: `Listede en fazla ${MAX_ITEMS} kalem olabilir.` };
    if (rows.length) await db.insert(s.trousseauItems).values(rows);
    revalidatePath("/panel/ceyiz");
    return { ok: true, message: rows.length ? `${rows.length} kalem eklendi.` : "Seçtiğiniz kalemler zaten listede." };
  } catch (e) {
    return fail(e);
  }
}

export async function setTrousseauStatus(fd: FormData) {
  const ctx = await assertCouple("trousseau", { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  const status = z.enum(Object.keys(TROUSSEAU_STATUS) as [keyof typeof TROUSSEAU_STATUS, ...(keyof typeof TROUSSEAU_STATUS)[]]).parse(fd.get("status"));
  await db
    .update(s.trousseauItems)
    .set({ status, doneAt: status === "needed" ? null : new Date() })
    .where(and(eq(s.trousseauItems.id, id), eq(s.trousseauItems.projectId, ctx.projectId)));
  revalidatePath("/panel/ceyiz");
}

export async function updateTrousseauItem(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("trousseau", { edit: true });
    const id = z.string().uuid().safeParse(fd.get("id"));
    const parsed = itemSchema.safeParse(Object.fromEntries(fd));
    if (!id.success) return { error: "Kalem bulunamadı." };
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const amount = d.amount ? parseTRYToKurus(d.amount) : null;
    if (d.amount && amount === null) return { fieldErrors: { amount: "Tutarı 12.500 veya 12500,50 biçiminde yazın." } };
    await db
      .update(s.trousseauItems)
      .set({ category: d.category, name: d.name, quantity: d.quantity, side: d.side, amount, note: d.note || null })
      .where(and(eq(s.trousseauItems.id, id.data), eq(s.trousseauItems.projectId, ctx.projectId)));
    revalidatePath("/panel/ceyiz");
    return { ok: true, message: "Kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteTrousseauItem(fd: FormData) {
  const ctx = await assertCouple("trousseau", { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  await db.delete(s.trousseauItems).where(and(eq(s.trousseauItems.id, id), eq(s.trousseauItems.projectId, ctx.projectId)));
  revalidatePath("/panel/ceyiz");
}

// ───────────── Randevular (nikâh + prova) ─────────────

const AREA = { nikah: { scope: "documents", kinds: NIKAH_KINDS, path: "/panel/nikah" }, prova: { scope: "tasks", kinds: PROVA_KINDS, path: "/panel/provalar" } } as const;
type Area = keyof typeof AREA;

const apptSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  area: z.enum(["nikah", "prova"]),
  kind: z.string().max(40),
  title: z.string().trim().min(2, "Başlık yazın.").max(120),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin."),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Saat SS:DD olmalı.").or(z.literal("")).optional(),
  place: z.string().trim().max(200).optional(),
  who: sideEnum.default("ortak"),
  note: z.string().trim().max(500).optional(),
});

export async function saveAppointment(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const area = z.enum(["nikah", "prova"]).safeParse(fd.get("area"));
    if (!area.success) return { error: "Geçersiz istek." };
    const cfg = AREA[area.data as Area];
    const ctx = await assertCouple(cfg.scope, { edit: true });
    const parsed = apptSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const kind = d.kind in cfg.kinds ? d.kind : "diger";
    const values = { area: d.area, kind, title: d.title, date: d.date, time: d.time || null, place: d.place || null, who: d.who, note: d.note || null };
    if (d.id) {
      const r = await db
        .update(s.coupleAppointments)
        .set(values)
        .where(and(eq(s.coupleAppointments.id, d.id), eq(s.coupleAppointments.projectId, ctx.projectId), eq(s.coupleAppointments.area, d.area)))
        .returning({ id: s.coupleAppointments.id });
      if (!r.length) return { error: "Randevu bulunamadı." };
    } else {
      const [{ n }] = await db.select({ n: sql<number>`count(*)::int` }).from(s.coupleAppointments).where(eq(s.coupleAppointments.projectId, ctx.projectId));
      if (n >= 200) return { error: "En fazla 200 randevu eklenebilir." };
      await db.insert(s.coupleAppointments).values({ projectId: ctx.projectId, createdBy: ctx.viewer.id, ...values });
    }
    revalidatePath(cfg.path);
    return { ok: true, message: "Randevu kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

async function apptCtx(fd: FormData) {
  const area = z.enum(["nikah", "prova"]).parse(fd.get("area")) as Area;
  const ctx = await assertCouple(AREA[area].scope, { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  return { ctx, area, id, where: and(eq(s.coupleAppointments.id, id), eq(s.coupleAppointments.projectId, ctx.projectId), eq(s.coupleAppointments.area, area)) };
}

export async function toggleAppointmentDone(fd: FormData) {
  const { area, where } = await apptCtx(fd);
  await db.update(s.coupleAppointments).set({ done: sql`not ${s.coupleAppointments.done}` }).where(where);
  revalidatePath(AREA[area].path);
}

export async function deleteAppointment(fd: FormData) {
  const { area, where } = await apptCtx(fd);
  await db.delete(s.coupleAppointments).where(where);
  revalidatePath(AREA[area].path);
}

// ───────────── Nikâh belge kontrol listesi ─────────────

const DOC_KEYS = NIKAH_DOCS.map((d) => d.key) as [string, ...string[]];

export async function setNikahDoc(fd: FormData) {
  const ctx = await assertCouple("documents", { edit: true });
  const key = z.enum(DOC_KEYS).parse(fd.get("key"));
  const value = z.enum(["done", "na", "todo"]).parse(fd.get("value"));
  const [row] = await db.select().from(s.coupleToolData).where(and(eq(s.coupleToolData.projectId, ctx.projectId), eq(s.coupleToolData.key, "nikah_docs")));
  const data = { ...(row?.data ?? {}), [key]: value };
  if (row) await db.update(s.coupleToolData).set({ data }).where(eq(s.coupleToolData.id, row.id));
  else await db.insert(s.coupleToolData).values({ projectId: ctx.projectId, key: "nikah_docs", data });
  revalidatePath("/panel/nikah");
}

// ───────────── LCV hatırlatma ─────────────

/** Çift WhatsApp ile hatırlatma gönderdiğinde işaretlenir (mesaj çiftin kendi telefonundan gider). */
export async function markGuestsReminded(ids: string[]): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const list = z.array(z.string().uuid()).min(1).max(50).safeParse(ids);
    if (!list.success) return { error: "Geçersiz istek." };
    await db
      .update(s.guests)
      .set({ remindedAt: new Date(), reminderCount: sql`${s.guests.reminderCount} + 1` })
      .where(and(eq(s.guests.projectId, ctx.projectId), inArray(s.guests.id, list.data)));
    revalidatePath("/panel/misafirler/hatirlat");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}
