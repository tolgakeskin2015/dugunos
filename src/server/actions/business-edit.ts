"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, count, eq, inArray, isNotNull, ne } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { type ActionState, zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { formatDate, formatTime } from "@/lib/dates";
import { parseTRYToKurus } from "@/lib/money";
import { MAX_EXTRA_CATEGORIES } from "@/lib/catalog";
import { STOCK_KIND } from "@/lib/venue";
import { AuthzError, assertBusiness } from "@/server/authz";
import { notify } from "@/server/notify";
import { updateReservationDetails } from "@/server/reservations";

/** Firmanın kendi kayıtlarını düzeltmesi ve silmesi: müşteri, randevu, kaynak, rezervasyon bilgisi, görev, tahsilat, personel, stok, tedarikçi. */

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const id = z.string().uuid();
const optId = id.or(z.literal("")).transform((v) => v || null);
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin.");
const optDate = isoDate.or(z.literal("")).transform((v) => v || null);
const hhmm = z.string().regex(/^\d{2}:\d{2}$/, "Saat seçin.");
const opt = (n: number) => z.string().trim().max(n).optional().transform((v) => v || null);
const optEmail = z.string().trim().toLowerCase().email("Geçerli e-posta girin.").or(z.literal("")).optional().transform((v) => v || null);
const optMoney = z
  .string()
  .trim()
  .transform((v, ctx) => {
    if (!v) return null;
    const k = parseTRYToKurus(v);
    if (k === null) {
      ctx.addIssue({ code: "custom", message: "Geçerli bir tutar girin." });
      return z.NEVER;
    }
    return k;
  });
const at = (d: string, t: string) => new Date(`${d}T${t}:00+03:00`);
const done = (message: string): ActionState => {
  revalidatePath("/isletme", "layout");
  return { ok: true, message };
};

async function ownCustomer(businessId: string, customerId: string | null) {
  if (!customerId) return true;
  const [c] = await db.select({ id: s.customers.id }).from(s.customers).where(and(eq(s.customers.id, customerId), eq(s.customers.businessId, businessId)));
  return !!c;
}

// ───────────── Müşteri ─────────────

export async function updateCustomer(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const p = z
      .object({ id, fullName: z.string().trim().min(2, "Müşteri adını girin.").max(200), partnerName: opt(200), phone: opt(32), email: optEmail, eventDate: optDate, notes: opt(2000) })
      .safeParse(Object.fromEntries(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const { id: customerId, eventDate, ...d } = p.data;
    const upd = await db
      .update(s.customers)
      .set({ ...d, eventDate: eventDate ? at(eventDate, "12:00") : null })
      .where(and(eq(s.customers.id, customerId), eq(s.customers.businessId, ctx.businessId)))
      .returning({ id: s.customers.id });
    if (!upd.length) return { error: "Müşteri bulunamadı." };
    return done("Müşteri bilgileri güncellendi.");
  } catch (e) {
    return fail(e);
  }
}

/** Rezervasyonu, sözleşmesi ya da siparişi olan müşteri silinmez: geçmiş kayıtlar sahipsiz kalır. */
export async function deleteCustomer(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const p = id.safeParse(fd.get("id"));
    if (!p.success || !(await ownCustomer(ctx.businessId, p.data))) return { error: "Müşteri bulunamadı." };
    const customerId = p.data;
    const [[res], [con], [ord]] = await Promise.all([
      db.select({ n: count() }).from(s.reservations).where(eq(s.reservations.customerId, customerId)),
      db.select({ n: count() }).from(s.contracts).where(eq(s.contracts.customerId, customerId)),
      db.select({ n: count() }).from(s.orders).where(eq(s.orders.customerId, customerId)),
    ]);
    if (res.n || con.n || ord.n) return { error: "Bu müşterinin rezervasyon ya da sözleşme kaydı var, bu yüzden silinemez. Aşamasını “Kaybedildi” ya da “Tamamlandı” yapabilirsiniz." };
    await db.transaction(async (tx) => {
      await tx.update(s.appointments).set({ customerId: null }).where(eq(s.appointments.customerId, customerId));
      await tx.delete(s.customers).where(and(eq(s.customers.id, customerId), eq(s.customers.businessId, ctx.businessId)));
      await audit({ actorUserId: ctx.viewer.id, action: "customer.delete", entityType: "customer", entityId: customerId, metadata: { businessId: ctx.businessId } }, tx);
    });
    revalidatePath("/isletme", "layout");
  } catch (e) {
    return fail(e);
  }
  redirect("/isletme/musteriler");
}

// ───────────── Randevu ─────────────

/** Randevu bir çift hesabına bağlıysa değişiklik çifte bildirilir. */
async function tellCouple(coupleId: string | null, title: string) {
  if (!coupleId) return;
  const ms = await db.select({ userId: s.coupleMembers.userId }).from(s.coupleMembers).where(and(eq(s.coupleMembers.coupleId, coupleId), eq(s.coupleMembers.role, "partner")));
  for (const m of ms) await notify(m.userId, { type: "reservation_confirmed", title, link: "/panel" }).catch(() => undefined);
}

export async function updateAppointment(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const p = z
      .object({ id, title: z.string().trim().min(2, "Başlık girin.").max(200), kind: z.enum(["meeting", "fitting", "tasting", "signing", "shoot"]), date: isoDate, start: hhmm, customerId: optId })
      .safeParse(Object.fromEntries(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const d = p.data;
    const [cur] = await db.select().from(s.appointments).where(and(eq(s.appointments.id, d.id), eq(s.appointments.businessId, ctx.businessId)));
    if (!cur) return { error: "Randevu bulunamadı." };
    if (!(await ownCustomer(ctx.businessId, d.customerId))) return { fieldErrors: { customerId: "Müşteri bulunamadı." } };
    const startsAt = at(d.date, d.start);
    const moved = startsAt.getTime() !== cur.startsAt.getTime();
    await db
      .update(s.appointments)
      .set({ title: d.title, kind: d.kind, startsAt, endsAt: cur.endsAt ? new Date(startsAt.getTime() + (cur.endsAt.getTime() - cur.startsAt.getTime())) : null, customerId: d.customerId })
      .where(eq(s.appointments.id, cur.id));
    if (moved) await tellCouple(cur.coupleId, `${ctx.business.displayName}: randevunuz ${formatDate(startsAt)} ${formatTime(startsAt)} olarak değiştirildi`);
    return done("Randevu güncellendi.");
  } catch (e) {
    return fail(e);
  }
}

export async function setAppointmentStatus(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager", "staff"]);
  const appointmentId = id.parse(fd.get("id"));
  const status = z.enum(["scheduled", "done", "cancelled"]).parse(fd.get("status"));
  const [a] = await db
    .update(s.appointments)
    .set({ status })
    .where(and(eq(s.appointments.id, appointmentId), eq(s.appointments.businessId, ctx.businessId), ne(s.appointments.status, status)))
    .returning({ coupleId: s.appointments.coupleId, startsAt: s.appointments.startsAt });
  if (a && status === "cancelled") await tellCouple(a.coupleId, `${ctx.business.displayName}: ${formatDate(a.startsAt)} ${formatTime(a.startsAt)} randevunuz iptal edildi`);
  revalidatePath("/isletme", "layout");
}

// ───────────── Kaynak (salon, ekip, kıyafet, araç) ─────────────

export async function updateResource(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const p = z
      .object({
        id,
        name: z.string().trim().min(2, "Ad girin.").max(160),
        kind: z.enum(["hall", "dress", "vehicle", "team", "equipment", "room"]),
        capacity: z.coerce.number().int().min(0).max(100000).optional(),
        bufferHours: z.coerce.number().int().min(0).max(240).default(0),
        active: z.enum(["1", "0"]).default("1"),
      })
      .safeParse(Object.fromEntries(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const { id: resourceId, active, ...d } = p.data;
    const upd = await db
      .update(s.bookableResources)
      .set({ ...d, capacity: d.capacity || null, isActive: active === "1" })
      .where(and(eq(s.bookableResources.id, resourceId), eq(s.bookableResources.businessId, ctx.businessId)))
      .returning({ id: s.bookableResources.id });
    if (!upd.length) return { error: "Kayıt bulunamadı." };
    return done("Kaydedildi.");
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Rezervasyon bilgisi ─────────────

export async function editReservation(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const p = z
      .object({ id, title: z.string().trim().min(2, "Başlık girin.").max(200), guestCount: z.coerce.number().int().min(0).max(100000).optional(), totalAmount: optMoney, customerId: optId, resourceId: optId })
      .safeParse(Object.fromEntries(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const d = p.data;
    if (!(await ownCustomer(ctx.businessId, d.customerId))) return { fieldErrors: { customerId: "Müşteri bulunamadı." } };
    if (d.resourceId) {
      const [r] = await db.select({ id: s.bookableResources.id }).from(s.bookableResources).where(and(eq(s.bookableResources.id, d.resourceId), eq(s.bookableResources.businessId, ctx.businessId)));
      if (!r) return { fieldErrors: { resourceId: "Kayıt bulunamadı." } };
    }
    const r = await updateReservationDetails({ reservationId: d.id, businessId: ctx.businessId, actorUserId: ctx.viewer.id, title: d.title, guestCount: d.guestCount || null, totalAmount: d.totalAmount, customerId: d.customerId, resourceId: d.resourceId });
    if (!r.ok) return { error: r.error };
    revalidatePath("/panel", "layout");
    return done("Rezervasyon bilgileri güncellendi.");
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Görev ─────────────

export async function deleteBusinessTask(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    await db.delete(s.businessTasks).where(and(eq(s.businessTasks.id, id.parse(fd.get("id"))), eq(s.businessTasks.businessId, ctx.businessId)));
    return done("Görev silindi.");
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Tahsilat ─────────────

/** Yanlış girilen tahsilatı siler. Ödeme planındaki taksit yeniden açılır; faturası işaretlenmiş tahsilat silinmez. */
export async function deleteBusinessPayment(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "accountant"]);
    const p = id.safeParse(fd.get("id"));
    if (!p.success) return { error: "Kayıt bulunamadı." };
    const [pay] = await db.select().from(s.payments).where(and(eq(s.payments.id, p.data), eq(s.payments.businessId, ctx.businessId)));
    if (!pay) return { error: "Kayıt bulunamadı." };
    const [inv] = await db.select({ id: s.businessInvoices.id }).from(s.businessInvoices).where(eq(s.businessInvoices.paymentId, pay.id)).limit(1);
    if (inv) return { error: "Bu tahsilat için fatura işaretlenmiş. Önce Faturalar sayfasında işareti kaldırın." };
    await db.transaction(async (tx) => {
      await tx.update(s.paymentSchedules).set({ status: "open", paymentId: null }).where(and(eq(s.paymentSchedules.paymentId, pay.id), eq(s.paymentSchedules.businessId, ctx.businessId)));
      await tx.delete(s.payments).where(eq(s.payments.id, pay.id));
      await audit({ actorUserId: ctx.viewer.id, action: "payment.delete", entityType: "business", entityId: ctx.businessId, metadata: { amount: pay.amount, kind: pay.kind, paidAt: pay.paidAt.toISOString() } }, tx);
    });
    return done("Tahsilat kaydı silindi.");
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Personel ─────────────

export async function updateStaff(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const p = z
      .object({ id, fullName: z.string().trim().min(2, "Ad soyad girin.").max(160), title: opt(80), phone: opt(32), wageType: z.enum(["daily", "monthly"]), wageAmount: optMoney, startDate: optDate })
      .safeParse(Object.fromEntries(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const { id: staffId, ...d } = p.data;
    const upd = await db.update(s.businessStaff).set(d).where(and(eq(s.businessStaff.id, staffId), eq(s.businessStaff.businessId, ctx.businessId))).returning({ id: s.businessStaff.id });
    if (!upd.length) return { error: "Personel bulunamadı." };
    return done("Personel bilgileri güncellendi.");
  } catch (e) {
    return fail(e);
  }
}

/** Yalnızca personel ödemesini siler; gider kaydı ayrıca tutulduğu için Giderler sayfasından silinir. */
export async function deleteStaffPayment(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "accountant"]);
    const [row] = await db
      .delete(s.staffPayments)
      .where(and(eq(s.staffPayments.id, id.parse(fd.get("id"))), eq(s.staffPayments.businessId, ctx.businessId)))
      .returning({ amount: s.staffPayments.amount, kind: s.staffPayments.kind });
    if (!row) return { error: "Kayıt bulunamadı." };
    await audit({ actorUserId: ctx.viewer.id, action: "staff.payment_delete", entityType: "business", entityId: ctx.businessId, metadata: row });
    return done("Ödeme silindi.");
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Stok ve tedarikçi ─────────────

/** Mevcut miktar buradan değişmez; sayım farkı "Hareket" ile girilir ki geçmişi kalsın. */
export async function updateStockItem(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const p = z
      .object({
        id,
        name: z.string().trim().min(2, "Kalem adını girin.").max(160),
        kind: z.enum(Object.keys(STOCK_KIND) as [keyof typeof STOCK_KIND]),
        unit: z.string().trim().min(1, "Birim girin.").max(24),
        reorderLevel: z.coerce.number().int("Tam sayı girin.").min(0).max(10_000_000).default(0),
        unitCost: optMoney,
        supplierId: optId,
        active: z.enum(["1", "0"]).default("1"),
      })
      .safeParse(Object.fromEntries(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const { id: itemId, active, ...d } = p.data;
    if (d.supplierId) {
      const [x] = await db.select({ id: s.businessSuppliers.id }).from(s.businessSuppliers).where(and(eq(s.businessSuppliers.id, d.supplierId), eq(s.businessSuppliers.businessId, ctx.businessId)));
      if (!x) return { fieldErrors: { supplierId: "Tedarikçi bulunamadı." } };
    }
    const upd = await db.update(s.stockItems).set({ ...d, isActive: active === "1" }).where(and(eq(s.stockItems.id, itemId), eq(s.stockItems.businessId, ctx.businessId))).returning({ id: s.stockItems.id });
    if (!upd.length) return { error: "Stok kalemi bulunamadı." };
    return done("Stok kalemi güncellendi.");
  } catch (e) {
    return fail(e);
  }
}

export async function updateSupplier(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const p = z
      .object({ id, name: z.string().trim().min(2, "Tedarikçi adını girin.").max(160), category: opt(80), contactName: opt(120), phone: opt(32), email: optEmail, note: opt(1000) })
      .safeParse(Object.fromEntries(fd));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const { id: supplierId, ...d } = p.data;
    const upd = await db.update(s.businessSuppliers).set(d).where(and(eq(s.businessSuppliers.id, supplierId), eq(s.businessSuppliers.businessId, ctx.businessId))).returning({ id: s.businessSuppliers.id });
    if (!upd.length) return { error: "Tedarikçi bulunamadı." };
    return done("Tedarikçi güncellendi.");
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Hizmet dalları ─────────────

/** Ana kategoriye ek olarak verilen hizmetler: firma bu kategorilerin arama ve il sayfalarında da görünür. */
export async function saveBusinessCategories(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const primary = ctx.business.primaryCategoryId;
    const wanted = [...new Set(fd.getAll("categoryIds").map(String))].filter((x) => x !== primary && id.safeParse(x).success);
    if (wanted.length > MAX_EXTRA_CATEGORIES) return { error: `Ana hizmetinize ek olarak en fazla ${MAX_EXTRA_CATEGORIES} hizmet dalı seçebilirsiniz.` };
    const ids = wanted.length
      ? (await db.select({ id: s.categories.id }).from(s.categories).where(and(inArray(s.categories.id, wanted), eq(s.categories.isActive, true), isNotNull(s.categories.parentId)))).map((c) => c.id)
      : [];
    await db.transaction(async (tx) => {
      await tx.delete(s.businessCategories).where(eq(s.businessCategories.businessId, ctx.businessId));
      await tx.insert(s.businessCategories).values([primary, ...ids].map((categoryId) => ({ businessId: ctx.businessId, categoryId }))).onConflictDoNothing();
      await audit({ actorUserId: ctx.viewer.id, action: "business.categories_update", entityType: "business", entityId: ctx.businessId, metadata: { count: ids.length } }, tx);
    });
    revalidatePath(`/firma/${ctx.business.slug}`);
    return done(ids.length ? `${ids.length} ek hizmet dalı kaydedildi.` : "Yalnızca ana hizmet dalınız kaydedildi.");
  } catch (e) {
    return fail(e);
  }
}
