"use server";
import { revalidatePath } from "next/cache";
import { and, eq, inArray, max, ne, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { parseTRYToKurus } from "@/lib/money";
import { END_ERROR, EXPENSE_CATEGORY, PAY_METHOD, STAFF_PAYMENT_KIND, STAFF_STATUS, STOCK_DIRECTION, STOCK_KIND, WA_TEMPLATES, endsNextDay, splitInstallments } from "@/lib/venue";
import { AuthzError, assertBusiness } from "@/server/authz";
import { bidFields, readQuoteValues } from "@/lib/quote-forms";
import { quoteFormOf } from "@/server/queries/profession";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const money = (required: boolean) =>
  z
    .string()
    .trim()
    .transform((v, ctx) => {
      if (v === "") {
        if (required) {
          ctx.addIssue({ code: "custom", message: "Tutar girin." });
          return z.NEVER;
        }
        return null;
      }
      const k = parseTRYToKurus(v);
      if (k === null) {
        ctx.addIssue({ code: "custom", message: "Geçerli bir tutar girin." });
        return z.NEVER;
      }
      return k;
    });
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin.");
const optDate = isoDate.or(z.literal("")).transform((v) => v || null);
const optUuid = z.string().uuid().or(z.literal("")).transform((v) => v || null);
const opt = (n: number) => z.string().trim().max(n).optional().transform((v) => v || null);
const keys = <T extends Record<string, unknown>>(o: T) => Object.keys(o) as [keyof T & string, ...(keyof T & string)[]];
const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;

async function ownReservation(businessId: string, id: string | null) {
  if (!id) return true;
  const [r] = await db.select({ id: s.reservations.id }).from(s.reservations).where(and(eq(s.reservations.id, id), eq(s.reservations.businessId, businessId)));
  return !!r;
}
async function ownSupplier(businessId: string, id: string | null) {
  if (!id) return true;
  const [r] = await db.select({ id: s.businessSuppliers.id }).from(s.businessSuppliers).where(and(eq(s.businessSuppliers.id, id), eq(s.businessSuppliers.businessId, businessId)));
  return !!r;
}
async function saveSettings(businessId: string, patch: Record<string, unknown>) {
  await db
    .update(s.businesses)
    .set({ settings: sql`${s.businesses.settings} || ${JSON.stringify(patch)}::jsonb` })
    .where(eq(s.businesses.id, businessId));
}

// ───────────── Seanslar ─────────────

export async function saveSessions(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const sessions: { key: string; label: string; start: string; end: string }[] = [];
    for (let i = 0; i < 3; i++) {
      const label = String(fd.get(`label_${i}`) ?? "").trim().slice(0, 24);
      const start = String(fd.get(`start_${i}`) ?? "");
      const end = String(fd.get(`end_${i}`) ?? "");
      if (!label && !start && !end) continue;
      if (!label) return { fieldErrors: { [`label_${i}`]: "Seans adı girin." } };
      if (!HHMM.test(start) || !HHMM.test(end)) return { fieldErrors: { [`start_${i}`]: "Saatleri seçin." } };
      if (end <= start && !endsNextDay(start, end)) return { fieldErrors: { [`end_${i}`]: END_ERROR } };
      sessions.push({ key: `s${i}`, label, start, end });
    }
    if (!sessions.length) return { error: "En az bir seans tanımlayın." };
    await saveSettings(ctx.businessId, { sessions });
    revalidatePath("/isletme/takvim");
    return { ok: true, message: "Seanslar kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── CRM: temsilci ─────────────

export async function assignCustomer(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager"]);
  const id = z.string().uuid().parse(fd.get("id"));
  const userId = optUuid.parse(fd.get("userId") ?? "");
  if (userId) {
    const [m] = await db.select({ u: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, ctx.businessId), eq(s.businessMembers.userId, userId)));
    if (!m) throw new AuthzError();
  }
  await db.update(s.customers).set({ assignedUserId: userId }).where(and(eq(s.customers.id, id), eq(s.customers.businessId, ctx.businessId)));
  revalidatePath("/isletme/musteriler", "layout");
}

// ───────────── Müşteri teklifleri ─────────────

const VARIANTS = ["A", "B", "C", "D", "E", "F"];

export async function saveQuote(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const parsed = z
      .object({
        customerId: z.string().uuid(),
        title: z.string().trim().min(2, "Teklif başlığı girin.").max(200),
        discount: money(false),
        eventDate: optDate,
        guestCount: z.coerce.number().int().min(0).max(100000).optional(),
        validUntil: optDate,
        notes: opt(3000),
        mode: z.enum(["new", "alt", "rev"]).default("new"),
        fromId: optUuid.optional(),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const [cust] = await db.select({ id: s.customers.id, stage: s.customers.stage }).from(s.customers).where(and(eq(s.customers.id, d.customerId), eq(s.customers.businessId, ctx.businessId)));
    if (!cust) return { error: "Müşteri bulunamadı." };

    const form = await quoteFormOf(ctx.business);
    const { values: info, errors } = readQuoteValues(bidFields(form), fd, "b_");
    if (info.gidis && info.donus && info.donus <= info.gidis) errors.b_donus = "Dönüş, gidişten sonra olmalı.";
    if (Object.keys(errors).length) return { fieldErrors: errors };

    const items: s.QuoteLine[] = [];
    for (let i = 0; i < 20; i++) {
      const description = String(fd.get(`desc_${i}`) ?? "").trim().slice(0, 200);
      const rawQty = String(fd.get(`qty_${i}`) ?? "").trim();
      const rawPrice = String(fd.get(`price_${i}`) ?? "").trim();
      if (!description && !rawPrice) continue;
      if (!description) return { fieldErrors: { [`desc_${i}`]: "Kalem açıklaması girin." } };
      const quantity = rawQty === "" ? 1 : Number(rawQty.replace(",", "."));
      if (!Number.isFinite(quantity) || quantity <= 0 || quantity > 100000) return { fieldErrors: { [`qty_${i}`]: "Geçerli miktar girin." } };
      const unitPrice = parseTRYToKurus(rawPrice);
      if (unitPrice === null) return { fieldErrors: { [`price_${i}`]: "Birim fiyat girin." } };
      items.push({ description, quantity, unitPrice });
    }
    if (!items.length) return { error: "En az bir teklif kalemi ekleyin." };
    const subtotal = items.reduce((a, it) => a + Math.round(it.quantity * it.unitPrice), 0);
    const discount = d.discount ?? 0;
    if (discount > subtotal) return { fieldErrors: { discount: "İndirim ara toplamdan büyük olamaz." } };

    let number: number;
    let variant = "A";
    let revision = 1;
    let from: typeof s.customerQuotes.$inferSelect | undefined;
    if (d.mode !== "new" && d.fromId) {
      [from] = await db.select().from(s.customerQuotes).where(and(eq(s.customerQuotes.id, d.fromId), eq(s.customerQuotes.businessId, ctx.businessId), eq(s.customerQuotes.customerId, cust.id)));
      if (!from) return { error: "Kaynak teklif bulunamadı." };
    }
    if (from && d.mode === "alt") {
      number = from.number;
      const used = await db.select({ v: s.customerQuotes.variant }).from(s.customerQuotes).where(and(eq(s.customerQuotes.businessId, ctx.businessId), eq(s.customerQuotes.number, from.number)));
      const next = VARIANTS.find((v) => !used.some((u) => u.v === v));
      if (!next) return { error: "Bir teklif için en fazla 6 alternatif hazırlanabilir." };
      variant = next;
    } else if (from && d.mode === "rev") {
      number = from.number;
      variant = from.variant;
      const [r] = await db.select({ m: max(s.customerQuotes.revision) }).from(s.customerQuotes).where(and(eq(s.customerQuotes.businessId, ctx.businessId), eq(s.customerQuotes.number, from.number), eq(s.customerQuotes.variant, from.variant)));
      revision = (r?.m ?? 1) + 1;
    } else {
      const [r] = await db.select({ m: max(s.customerQuotes.number) }).from(s.customerQuotes).where(eq(s.customerQuotes.businessId, ctx.businessId));
      number = (r?.m ?? 0) + 1;
    }
    const [q] = await db
      .insert(s.customerQuotes)
      .values({
        businessId: ctx.businessId,
        customerId: cust.id,
        number,
        variant,
        revision,
        title: d.title,
        items,
        discount,
        total: subtotal - discount,
        eventDate: d.eventDate,
        guestCount: d.guestCount || null,
        validUntil: d.validUntil,
        notes: d.notes,
        details: { form: form.key, values: info },
        createdBy: ctx.viewer.id,
      })
      .returning({ id: s.customerQuotes.id });
    if (from && d.mode === "rev") await db.update(s.customerQuotes).set({ status: "revised" }).where(eq(s.customerQuotes.id, from.id));
    revalidatePath(`/isletme/musteriler/${cust.id}`);
    return { ok: true, message: d.mode === "alt" ? `Alternatif ${variant} hazırlandı.` : d.mode === "rev" ? `Revizyon ${revision} hazırlandı.` : "Teklif hazırlandı.", data: { id: q.id } };
  } catch (e) {
    return fail(e);
  }
}

export async function setQuoteStatus(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager", "staff"]);
  const id = z.string().uuid().parse(fd.get("id"));
  const status = z.enum(["sent", "accepted", "rejected", "draft"]).parse(fd.get("status"));
  const [q] = await db.select().from(s.customerQuotes).where(and(eq(s.customerQuotes.id, id), eq(s.customerQuotes.businessId, ctx.businessId)));
  if (!q) throw new AuthzError();
  await db.update(s.customerQuotes).set({ status }).where(eq(s.customerQuotes.id, q.id));
  const [cust] = await db.select({ stage: s.customers.stage }).from(s.customers).where(eq(s.customers.id, q.customerId));
  if (status === "sent" && cust?.stage === "lead") await db.update(s.customers).set({ stage: "offer" }).where(eq(s.customers.id, q.customerId));
  if (status === "accepted") {
    // Aynı teklifin diğer açık alternatifleri kapanır
    await db
      .update(s.customerQuotes)
      .set({ status: "rejected" })
      .where(and(eq(s.customerQuotes.businessId, ctx.businessId), eq(s.customerQuotes.number, q.number), ne(s.customerQuotes.id, q.id), inArray(s.customerQuotes.status, ["draft", "sent"])));
    if (cust && cust.stage !== "completed") await db.update(s.customers).set({ stage: "won" }).where(eq(s.customers.id, q.customerId));
  }
  revalidatePath(`/isletme/musteriler/${q.customerId}`);
  revalidatePath("/isletme/musteriler");
}

// ───────────── Ödeme planı ─────────────

export async function createPaymentPlan(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "accountant"]);
    const parsed = z
      .object({
        reservationId: z.string().uuid("Rezervasyon seçin."),
        amount: money(true),
        count: z.coerce.number().int().min(1, "En az 1 taksit.").max(36, "En fazla 36 taksit."),
        firstDue: isoDate,
        label: opt(80),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (!d.amount || d.amount <= 0) return { fieldErrors: { amount: "Tutar girin." } };
    if (!(await ownReservation(ctx.businessId, d.reservationId))) return { fieldErrors: { reservationId: "Rezervasyon bulunamadı." } };
    const parts = splitInstallments(d.amount, d.count, d.firstDue);
    await db.insert(s.paymentSchedules).values(
      parts.map((p, i) => ({
        businessId: ctx.businessId,
        reservationId: d.reservationId,
        label: d.count === 1 ? (d.label ?? "Ödeme") : `${d.label ?? "Taksit"} ${i + 1}/${d.count}`,
        dueDate: p.dueDate,
        amount: p.amount,
        status: "open",
      })),
    );
    await audit({ actorUserId: ctx.viewer.id, action: "payment_plan.create", entityType: "reservation", entityId: d.reservationId, metadata: { amount: d.amount, count: d.count } });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: `${d.count} vadeli ödeme planı oluşturuldu.` };
  } catch (e) {
    return fail(e);
  }
}

export async function markSchedulePaid(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager", "accountant"]);
  const id = z.string().uuid().parse(fd.get("id"));
  const method = z.enum(keys(PAY_METHOD)).catch("cash").parse(fd.get("method"));
  const [row] = await db.select().from(s.paymentSchedules).where(and(eq(s.paymentSchedules.id, id), eq(s.paymentSchedules.businessId, ctx.businessId)));
  if (!row || row.status === "paid" || row.status === "cancelled") return;
  const [p] = await db
    .insert(s.payments)
    .values({ businessId: ctx.businessId, reservationId: row.reservationId, kind: "installment", amount: row.amount, method, paidAt: new Date(), payerLabel: null, note: row.label, recordedBy: ctx.viewer.id })
    .returning({ id: s.payments.id });
  await db.update(s.paymentSchedules).set({ status: "paid", paymentId: p.id }).where(eq(s.paymentSchedules.id, row.id));
  await audit({ actorUserId: ctx.viewer.id, action: "payment.record", entityType: "business", entityId: ctx.businessId, metadata: { amount: row.amount, kind: "installment", scheduleId: row.id } });
  revalidatePath("/isletme", "layout");
}

export async function cancelSchedule(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager", "accountant"]);
  const id = z.string().uuid().parse(fd.get("id"));
  await db.update(s.paymentSchedules).set({ status: "cancelled" }).where(and(eq(s.paymentSchedules.id, id), eq(s.paymentSchedules.businessId, ctx.businessId), eq(s.paymentSchedules.status, "open")));
  revalidatePath("/isletme", "layout");
}

// ───────────── Giderler ─────────────

export async function addExpense(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "accountant"]);
    const parsed = z
      .object({
        spentOn: isoDate,
        category: z.enum(keys(EXPENSE_CATEGORY)),
        title: z.string().trim().min(2, "Gider açıklaması girin.").max(200),
        amount: money(true),
        method: z.enum(keys(PAY_METHOD)),
        supplierId: optUuid,
        reservationId: optUuid,
        note: opt(300),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (!d.amount || d.amount <= 0) return { fieldErrors: { amount: "Tutar girin." } };
    if (!(await ownReservation(ctx.businessId, d.reservationId))) return { fieldErrors: { reservationId: "Rezervasyon bulunamadı." } };
    if (!(await ownSupplier(ctx.businessId, d.supplierId))) return { fieldErrors: { supplierId: "Tedarikçi bulunamadı." } };
    await db.insert(s.businessExpenses).values({ businessId: ctx.businessId, ...d, amount: d.amount, recordedBy: ctx.viewer.id });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Gider kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteExpense(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager", "accountant"]);
  const id = z.string().uuid().parse(fd.get("id"));
  await db.delete(s.businessExpenses).where(and(eq(s.businessExpenses.id, id), eq(s.businessExpenses.businessId, ctx.businessId)));
  revalidatePath("/isletme", "layout");
}

// ───────────── Personel ve puantaj ─────────────

export async function addStaff(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = z
      .object({
        fullName: z.string().trim().min(2, "Ad soyad girin.").max(160),
        title: opt(80),
        phone: opt(32),
        wageType: z.enum(["daily", "monthly"]),
        wageAmount: money(false),
        startDate: optDate,
        note: opt(1000),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    await db.insert(s.businessStaff).values({ businessId: ctx.businessId, ...parsed.data });
    revalidatePath("/isletme/personel");
    return { ok: true, message: "Personel eklendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function setStaffActive(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager"]);
  const id = z.string().uuid().parse(fd.get("id"));
  const active = fd.get("active") === "1";
  await db.update(s.businessStaff).set({ isActive: active }).where(and(eq(s.businessStaff.id, id), eq(s.businessStaff.businessId, ctx.businessId)));
  revalidatePath("/isletme/personel");
}

async function staffIds(businessId: string) {
  const rows = await db.select({ id: s.businessStaff.id }).from(s.businessStaff).where(eq(s.businessStaff.businessId, businessId));
  return new Set(rows.map((r) => r.id));
}

export async function saveAttendance(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const day = isoDate.safeParse(fd.get("workDate"));
    if (!day.success) return { fieldErrors: { workDate: "Tarih seçin." } };
    const reservationId = optUuid.parse(fd.get("reservationId") ?? "");
    if (!(await ownReservation(ctx.businessId, reservationId))) return { fieldErrors: { reservationId: "Rezervasyon bulunamadı." } };
    const own = await staffIds(ctx.businessId);
    let n = 0;
    for (const [k, v] of fd.entries()) {
      const m = /^st_([0-9a-f-]{36})$/.exec(k);
      if (!m || !own.has(m[1])) continue;
      const staffId = m[1];
      const status = String(v);
      if (status === "") {
        await db.delete(s.staffAttendance).where(and(eq(s.staffAttendance.staffId, staffId), eq(s.staffAttendance.workDate, day.data)));
        continue;
      }
      if (!(status in STAFF_STATUS)) continue;
      const ot = Math.max(0, Math.min(24, Number(fd.get(`ot_${staffId}`) || 0) | 0));
      const values = { businessId: ctx.businessId, staffId, workDate: day.data, status, overtimeHours: ot, reservationId, recordedBy: ctx.viewer.id };
      await db
        .insert(s.staffAttendance)
        .values(values)
        .onConflictDoUpdate({ target: [s.staffAttendance.staffId, s.staffAttendance.workDate], set: { status, overtimeHours: ot, reservationId, recordedBy: ctx.viewer.id } });
      n++;
    }
    revalidatePath("/isletme/personel");
    return { ok: true, message: `${n} personelin puantajı kaydedildi.` };
  } catch (e) {
    return fail(e);
  }
}

export async function addLeave(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = z
      .object({ staffId: z.string().uuid("Personel seçin."), from: isoDate, to: isoDate, status: z.enum(["leave", "sick", "off"]), note: opt(200) })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (!(await staffIds(ctx.businessId)).has(d.staffId)) return { fieldErrors: { staffId: "Personel bulunamadı." } };
    if (d.to < d.from) return { fieldErrors: { to: "Bitiş, başlangıçtan önce olamaz." } };
    const days: string[] = [];
    for (let t = new Date(`${d.from}T12:00:00Z`); t <= new Date(`${d.to}T12:00:00Z`); t = new Date(t.getTime() + 864e5)) days.push(t.toISOString().slice(0, 10));
    if (days.length > 62) return { fieldErrors: { to: "Tek seferde en fazla 62 gün girilebilir." } };
    for (const workDate of days) {
      await db
        .insert(s.staffAttendance)
        .values({ businessId: ctx.businessId, staffId: d.staffId, workDate, status: d.status, note: d.note, recordedBy: ctx.viewer.id })
        .onConflictDoUpdate({ target: [s.staffAttendance.staffId, s.staffAttendance.workDate], set: { status: d.status, note: d.note, overtimeHours: 0 } });
    }
    revalidatePath("/isletme/personel");
    return { ok: true, message: `${days.length} gün ${STAFF_STATUS[d.status].toLowerCase()} olarak işlendi.` };
  } catch (e) {
    return fail(e);
  }
}

export async function addStaffPayment(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "accountant"]);
    const parsed = z
      .object({ staffId: z.string().uuid("Personel seçin."), paidOn: isoDate, kind: z.enum(keys(STAFF_PAYMENT_KIND)), amount: money(true), method: z.enum(keys(PAY_METHOD)), note: opt(200), asExpense: z.literal("1").optional() })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (!d.amount || d.amount <= 0) return { fieldErrors: { amount: "Tutar girin." } };
    const [st] = await db.select({ name: s.businessStaff.fullName }).from(s.businessStaff).where(and(eq(s.businessStaff.id, d.staffId), eq(s.businessStaff.businessId, ctx.businessId)));
    if (!st) return { fieldErrors: { staffId: "Personel bulunamadı." } };
    await db.insert(s.staffPayments).values({ businessId: ctx.businessId, staffId: d.staffId, paidOn: d.paidOn, kind: d.kind, amount: d.amount, method: d.method, note: d.note, recordedBy: ctx.viewer.id });
    if (d.asExpense) {
      await db.insert(s.businessExpenses).values({ businessId: ctx.businessId, spentOn: d.paidOn, category: "staff", title: `${st.name} · ${STAFF_PAYMENT_KIND[d.kind]}`, amount: d.amount, method: d.method, note: d.note, recordedBy: ctx.viewer.id });
    }
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Personel ödemesi kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Tedarikçi ve stok ─────────────

export async function addSupplier(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const parsed = z
      .object({
        name: z.string().trim().min(2, "Tedarikçi adını girin.").max(160),
        category: opt(80),
        contactName: opt(120),
        phone: opt(32),
        email: z.string().trim().toLowerCase().email("Geçerli e-posta girin.").or(z.literal("")).optional().transform((v) => v || null),
        note: opt(1000),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    await db.insert(s.businessSuppliers).values({ businessId: ctx.businessId, ...parsed.data });
    revalidatePath("/isletme/stok");
    return { ok: true, message: "Tedarikçi eklendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function addStockItem(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const parsed = z
      .object({
        name: z.string().trim().min(2, "Kalem adını girin.").max(160),
        kind: z.enum(keys(STOCK_KIND)),
        unit: z.string().trim().min(1, "Birim girin.").max(24),
        quantity: z.coerce.number().int("Tam sayı girin.").min(0).max(10_000_000).default(0),
        reorderLevel: z.coerce.number().int("Tam sayı girin.").min(0).max(10_000_000).default(0),
        unitCost: money(false),
        supplierId: optUuid,
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (!(await ownSupplier(ctx.businessId, d.supplierId))) return { fieldErrors: { supplierId: "Tedarikçi bulunamadı." } };
    const [item] = await db.insert(s.stockItems).values({ businessId: ctx.businessId, ...d }).returning({ id: s.stockItems.id });
    if (d.quantity > 0) {
      await db.insert(s.stockMovements).values({ businessId: ctx.businessId, itemId: item.id, direction: "adjust", quantity: d.quantity, unitCost: d.unitCost, movedOn: new Date().toISOString().slice(0, 10), note: "Açılış stoku", recordedBy: ctx.viewer.id });
    }
    revalidatePath("/isletme/stok");
    return { ok: true, message: "Stok kalemi eklendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function addStockMovement(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const parsed = z
      .object({
        itemId: z.string().uuid("Kalem seçin."),
        direction: z.enum(keys(STOCK_DIRECTION)),
        quantity: z.coerce.number().int("Tam sayı girin.").refine((v) => v !== 0, "Miktar girin.").refine((v) => Math.abs(v) <= 10_000_000, "Miktar çok büyük."),
        unitCost: money(false),
        supplierId: optUuid,
        reservationId: optUuid,
        movedOn: isoDate,
        note: opt(200),
        asExpense: z.literal("1").optional(),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const [item] = await db.select().from(s.stockItems).where(and(eq(s.stockItems.id, d.itemId), eq(s.stockItems.businessId, ctx.businessId)));
    if (!item) return { fieldErrors: { itemId: "Kalem bulunamadı." } };
    if (!(await ownReservation(ctx.businessId, d.reservationId))) return { fieldErrors: { reservationId: "Rezervasyon bulunamadı." } };
    if (!(await ownSupplier(ctx.businessId, d.supplierId))) return { fieldErrors: { supplierId: "Tedarikçi bulunamadı." } };
    if (d.direction !== "adjust" && d.quantity < 0) return { fieldErrors: { quantity: "Pozitif bir miktar girin." } };
    const signed = d.direction === "out" ? -Math.abs(d.quantity) : d.direction === "adjust" ? d.quantity : Math.abs(d.quantity);
    // Stok eksiye düşemez; güncelleme koşullu yapılır (eşzamanlı çıkışlarda da tutarlı kalır)
    const updated = await db
      .update(s.stockItems)
      .set({ quantity: sql`${s.stockItems.quantity} + ${signed}`, ...(d.direction === "purchase" && d.unitCost ? { unitCost: d.unitCost, supplierId: d.supplierId ?? item.supplierId } : {}) })
      .where(and(eq(s.stockItems.id, item.id), sql`${s.stockItems.quantity} + ${signed} >= 0`))
      .returning({ q: s.stockItems.quantity });
    if (!updated.length) return { fieldErrors: { quantity: `Stokta yeterli miktar yok (mevcut ${item.quantity} ${item.unit}).` } };
    const unitCost = d.unitCost ?? (d.direction === "out" ? item.unitCost : null);
    const [mv] = await db
      .insert(s.stockMovements)
      .values({ businessId: ctx.businessId, itemId: item.id, direction: d.direction, quantity: signed, unitCost, supplierId: d.supplierId, reservationId: d.reservationId, movedOn: d.movedOn, note: d.note, recordedBy: ctx.viewer.id })
      .returning({ id: s.stockMovements.id });
    if (d.direction === "purchase" && d.asExpense && d.unitCost) {
      await db.insert(s.businessExpenses).values({ businessId: ctx.businessId, spentOn: d.movedOn, category: "purchase", title: `${item.name} · ${signed} ${item.unit}`, amount: d.unitCost * signed, method: "transfer", supplierId: d.supplierId, reservationId: d.reservationId, stockMovementId: mv.id, recordedBy: ctx.viewer.id });
    }
    revalidatePath("/isletme", "layout");
    return { ok: true, message: `Stok güncellendi: ${item.name} ${updated[0].q} ${item.unit}.` };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Şablonlar ─────────────

export async function saveWaTemplates(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const waTemplates: Record<string, string> = {};
    for (const k of Object.keys(WA_TEMPLATES)) {
      const v = String(fd.get(k) ?? "").trim();
      if (v.length > 1000) return { fieldErrors: { [k]: "En fazla 1000 karakter." } };
      if (v) waTemplates[k] = v;
    }
    await saveSettings(ctx.businessId, { waTemplates });
    revalidatePath("/isletme/whatsapp");
    return { ok: true, message: "Mesaj şablonları kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function saveContractTemplate(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const v = String(fd.get("contractTemplate") ?? "").trim();
    if (v.length > 20000) return { fieldErrors: { contractTemplate: "Şablon en fazla 20.000 karakter olabilir." } };
    await saveSettings(ctx.businessId, { contractTemplate: v || null });
    revalidatePath("/isletme/belgeler");
    return { ok: true, message: v ? "Sözleşme şablonu kaydedildi." : "Varsayılan şablona dönüldü." };
  } catch (e) {
    return fail(e);
  }
}

