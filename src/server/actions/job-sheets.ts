"use server";
import { revalidatePath } from "next/cache";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { todayISO } from "@/lib/dates";
import { MEASURES, cleanSheet, getJobSheet } from "@/lib/job-sheets";
import { AuthzError, assertBusiness, type BusinessContext } from "@/server/authz";
import { professionOf } from "@/server/queries/profession";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((v) => !Number.isNaN(Date.parse(v)));
const EDIT = ["owner", "manager", "staff"] as const;

async function own(ctx: BusinessContext, id: unknown) {
  const p = z.string().uuid().safeParse(id);
  if (!p.success) return null;
  const [r] = await db.select({ id: s.reservations.id, status: s.reservations.status }).from(s.reservations).where(and(eq(s.reservations.id, p.data), eq(s.reservations.businessId, ctx.businessId)));
  return r ?? null;
}
function refresh(id: string) {
  revalidatePath(`/isletme/rezervasyonlar/${id}`, "layout");
  revalidatePath("/isletme/isler");
  revalidatePath("/isletme/bugun");
}

/** Adımı işaretler: done | skip (bu işte gerekmiyor) | open (geri al) */
export async function setJobStep(fd: FormData) {
  const ctx = await assertBusiness([...EDIT]);
  const r = await own(ctx, fd.get("id"));
  const sheet = getJobSheet((await professionOf(ctx.business)).key);
  const step = sheet?.steps.find((x) => x.key === fd.get("step"));
  const to = z.enum(["done", "skip", "open"]).safeParse(fd.get("to"));
  if (!r || !step || !to.success) return;
  const patch = to.data === "open" ? {} : { [step.key]: to.data === "skip" ? "skip" : todayISO() };
  await db
    .insert(s.jobSheets)
    .values({ reservationId: r.id, businessId: ctx.businessId, steps: patch, updatedBy: ctx.viewer.id })
    .onConflictDoUpdate({ target: s.jobSheets.reservationId, set: { steps: sql`(${s.jobSheets.steps} - ${step.key}::text) || ${JSON.stringify(patch)}::jsonb`, updatedBy: ctx.viewer.id, updatedAt: new Date() } });
  refresh(r.id);
}

export async function saveJobSheet(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness([...EDIT]);
    const r = await own(ctx, fd.get("id"));
    const sheet = getJobSheet((await professionOf(ctx.business)).key);
    if (!r || !sheet) return { error: "Kayıt bulunamadı." };
    const [before] = await db.select({ data: s.jobSheets.data }).from(s.jobSheets).where(eq(s.jobSheets.reservationId, r.id));
    const c = cleanSheet(sheet, (k) => String(fd.get(k) ?? ""), before?.data);
    if ("field" in c) return { fieldErrors: { [c.field]: c.message } };
    await db.insert(s.jobSheets).values({ reservationId: r.id, businessId: ctx.businessId, data: c.data, updatedBy: ctx.viewer.id }).onConflictDoUpdate({ target: s.jobSheets.reservationId, set: { data: c.data, updatedBy: ctx.viewer.id, updatedAt: new Date() } });
    refresh(r.id);
    return { ok: true, message: `${sheet.title} kaydedildi.` };
  } catch (e) {
    return fail(e);
  }
}

export async function saveOptionUntil(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness([...EDIT]);
    const r = await own(ctx, fd.get("id"));
    if (!r) return { error: "Rezervasyon bulunamadı." };
    const raw = String(fd.get("optionUntil") ?? "");
    const d = raw ? isoDate.safeParse(raw) : null;
    if (d && !d.success) return { fieldErrors: { optionUntil: "Tarih seçin." } };
    const optionUntil = d?.data ?? null;
    await db.insert(s.jobSheets).values({ reservationId: r.id, businessId: ctx.businessId, optionUntil, updatedBy: ctx.viewer.id }).onConflictDoUpdate({ target: s.jobSheets.reservationId, set: { optionUntil, updatedBy: ctx.viewer.id, updatedAt: new Date() } });
    refresh(r.id);
    return { ok: true, message: optionUntil ? "Opsiyon süresi kaydedildi." : "Opsiyon süresi kaldırıldı." };
  } catch (e) {
    return fail(e);
  }
}

export async function saveMeasurements(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness([...EDIT]);
    const id = z.string().uuid().safeParse(fd.get("customerId"));
    const [c] = id.success ? await db.select({ id: s.customers.id }).from(s.customers).where(and(eq(s.customers.id, id.data), eq(s.customers.businessId, ctx.businessId))) : [];
    if (!c) return { error: "Müşteri bulunamadı." };
    const data: Record<string, string> = {};
    for (const m of [...MEASURES, { key: "not", label: "Not" }]) {
      const v = String(fd.get(m.key) ?? "").trim().slice(0, m.key === "not" ? 1000 : 20);
      if (v) data[m.key] = v;
    }
    const day = isoDate.safeParse(fd.get("takenOn"));
    const takenOn = day.success ? day.data : null;
    await db.insert(s.customerMeasurements).values({ customerId: c.id, businessId: ctx.businessId, data, takenOn, updatedBy: ctx.viewer.id }).onConflictDoUpdate({ target: s.customerMeasurements.customerId, set: { data, takenOn, updatedBy: ctx.viewer.id, updatedAt: new Date() } });
    revalidatePath(`/isletme/musteriler/${c.id}`);
    return { ok: true, message: "Ölçü kartı kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

/** Kişi başı malzeme listesi: her satır "ad ; miktar ; birim". */
export async function savePerGuest(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    let raw: unknown;
    try {
      raw = JSON.parse(String(fd.get("perGuest") ?? "[]"));
    } catch {
      return { error: "Liste okunamadı." };
    }
    const rows = z.array(z.object({ name: z.string().trim().max(80), qty: z.string().trim(), unit: z.string().trim() })).max(60).safeParse(raw);
    if (!rows.success) return { error: "Liste okunamadı." };
    const list = [];
    for (const r of rows.data) {
      if (!r.name && !r.qty) continue;
      const qty = Number(r.qty.replace(",", "."));
      if (!r.name || !(qty > 0) || qty > 100_000) return { error: `"${r.name || "Adsız satır"}" için ad ve kişi başı miktar yazın.` };
      if (!["adet", "gram", "ml", "kg", "litre"].includes(r.unit)) return { error: `"${r.name}" için birim seçin.` };
      list.push({ name: r.name, qty, unit: r.unit });
    }
    await db.update(s.businesses).set({ settings: sql`${s.businesses.settings} || ${JSON.stringify({ perGuest: list })}::jsonb` }).where(eq(s.businesses.id, ctx.businessId));
    await audit({ actorUserId: ctx.viewer.id, action: "per_guest.save", entityType: "business", entityId: ctx.businessId, metadata: { rows: list.length } });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Kişi başı malzeme listesi kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}
