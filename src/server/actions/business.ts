"use server";
import { revalidatePath } from "next/cache";
import { withHttps } from "@/lib/url";
import { cookies } from "next/headers";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { RESERVATION_STATUSES } from "@/lib/reservation-flow";
import { assertBusinessCapacity, logReservationEvent, rescheduleReservation, transitionReservation } from "@/server/reservations";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { parseTRYToKurus } from "@/lib/money";
import { audit } from "@/lib/audit";
import { ACTIVE_BUSINESS_COOKIE, AuthzError, assertBusiness, getViewer } from "@/server/authz";
import { collectFormFiles, storeUpload, UploadError } from "@/server/storage";
import { notify } from "@/server/notify";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError || e instanceof UploadError) return { error: e.message };
  throw e;
}
const optMoney = z
  .string()
  .trim()
  .transform((v, ctx) => {
    if (v === "") return null;
    const k = parseTRYToKurus(v);
    if (k === null) {
      ctx.addIssue({ code: "custom", message: "Geçerli bir tutar girin." });
      return z.NEVER;
    }
    return k;
  });
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin.");
const hhmm = z.string().regex(/^\d{2}:\d{2}$/, "Saat seçin.");
const at = (d: string, t: string) => new Date(`${d}T${t}:00+03:00`);

export async function switchBusiness(fd: FormData) {
  const v = await getViewer();
  if (!v) throw new AuthzError();
  const id = z.string().uuid().parse(fd.get("businessId"));
  const [m] = await db.select().from(s.businessMembers).where(and(eq(s.businessMembers.businessId, id), eq(s.businessMembers.userId, v.id)));
  if (!m) throw new AuthzError();
  (await cookies()).set(ACTIVE_BUSINESS_COOKIE, id, { httpOnly: true, sameSite: "lax", path: "/" });
  revalidatePath("/isletme", "layout");
}

// ───────────── CRM ─────────────

export async function addCustomer(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const parsed = z
      .object({
        fullName: z.string().trim().min(2, "Müşteri adını girin.").max(200),
        partnerName: z.string().trim().max(200).optional(),
        phone: z.string().trim().max(32).optional(),
        email: z.string().trim().toLowerCase().email("Geçerli e-posta girin.").or(z.literal("")).optional(),
        eventDate: isoDate.or(z.literal("")),
        notes: z.string().max(2000).optional(),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    await db.insert(s.customers).values({
      businessId: ctx.businessId,
      fullName: d.fullName,
      partnerName: d.partnerName || null,
      phone: d.phone || null,
      email: d.email || null,
      eventDate: d.eventDate ? at(d.eventDate, "12:00") : null,
      notes: d.notes || null,
      source: "manual",
      createdBy: ctx.viewer.id,
    });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Müşteri eklendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function setCustomerStage(fd: FormData) {
  const ctx = await assertBusiness();
  const id = z.string().uuid().parse(fd.get("id"));
  const stage = z.enum(["lead", "offer", "won", "lost", "completed"]).parse(fd.get("stage"));
  await db.update(s.customers).set({ stage }).where(and(eq(s.customers.id, id), eq(s.customers.businessId, ctx.businessId)));
  revalidatePath("/isletme/musteriler");
}

// ───────────── Kaynaklar ve rezervasyonlar ─────────────

export async function addResource(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = z
      .object({
        name: z.string().trim().min(2, "Ad girin.").max(160),
        kind: z.enum(["hall", "dress", "vehicle", "team", "equipment", "room"]),
        capacity: z.coerce.number().int().min(0).max(100000).optional(),
        bufferHours: z.coerce.number().int().min(0).max(240).default(0),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    await db.insert(s.bookableResources).values({ businessId: ctx.businessId, ...parsed.data, capacity: parsed.data.capacity || null });
    revalidatePath("/isletme/takvim");
    return { ok: true, message: "Kaynak eklendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function createReservation(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const parsed = z
      .object({
        title: z.string().trim().min(2, "Başlık girin.").max(200),
        resourceId: z.string().uuid().or(z.literal("")),
        customerId: z.string().uuid().or(z.literal("")),
        date: isoDate,
        start: hhmm,
        endDate: isoDate.or(z.literal("")),
        end: hhmm,
        guestCount: z.coerce.number().int().min(0).max(100000).optional(),
        totalAmount: optMoney,
        status: z.enum(["pending", "confirmed"]),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const startsAt = at(d.date, d.start);
    const endsAt = at(d.endDate || d.date, d.end);
    if (endsAt <= startsAt) return { fieldErrors: { end: "Bitiş, başlangıçtan sonra olmalı." } };
    // Kaynak ve müşteri bu işletmeye ait olmalı (URL/parametre ile başka işletmenin kaydına erişim engellenir)
    let buffer = 0;
    if (d.resourceId) {
      const [r] = await db.select().from(s.bookableResources).where(and(eq(s.bookableResources.id, d.resourceId), eq(s.bookableResources.businessId, ctx.businessId)));
      if (!r) return { fieldErrors: { resourceId: "Kaynak bulunamadı." } };
      buffer = r.bufferHours;
    }
    if (d.customerId) {
      const [c] = await db.select({ id: s.customers.id }).from(s.customers).where(and(eq(s.customers.id, d.customerId), eq(s.customers.businessId, ctx.businessId)));
      if (!c) return { fieldErrors: { customerId: "Müşteri bulunamadı." } };
    }
    try {
      const err = await db.transaction(async (tx) => {
        const values = {
          businessId: ctx.businessId,
          resourceId: d.resourceId || null,
          customerId: d.customerId || null,
          title: d.title,
          startsAt,
          // Temizlik/bakım tamponu kaynak meşguliyetine dahil edilir
          endsAt: new Date(endsAt.getTime() + buffer * 3600_000),
          guestCount: d.guestCount || null,
          totalAmount: d.totalAmount,
          status: d.status,
          confirmedByBusinessAt: d.status === "confirmed" ? new Date() : null,
          createdBy: ctx.viewer.id,
        };
        // Kaynak seçilmeden doğrudan kesin rezervasyon açılıyorsa firma bazında çifte rezervasyon kontrolü
        if (d.status === "confirmed" && !values.resourceId) {
          const msg = await assertBusinessCapacity(tx, { businessId: ctx.businessId, startsAt: values.startsAt, endsAt: values.endsAt });
          if (msg) return msg;
        }
        const [res] = await tx.insert(s.reservations).values(values).returning();
        await logReservationEvent(tx, { reservationId: res.id, actorUserId: ctx.viewer.id, side: "business", kind: "created", to: res.status });
        await audit({ actorUserId: ctx.viewer.id, action: "reservation.create", entityType: "reservation", entityId: res.id, metadata: { businessId: ctx.businessId } }, tx);
        return null;
      });
      if (err) return { error: err };
    } catch (e) {
      const code = (e as { code?: string; cause?: { code?: string } }).cause?.code ?? (e as { code?: string }).code;
      if (code === "23P01") return { error: "Bu kaynak seçilen saatlerde başka bir rezervasyonla çakışıyor. Lütfen farklı bir zaman veya kaynak seçin." };
      throw e;
    }
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Rezervasyon oluşturuldu." };
  } catch (e) {
    return fail(e);
  }
}

/** Takvimdeki hızlı durum düğmeleri ve rezervasyon detayındaki form. Geçişler iş akışı kurallarıyla denetlenir. */
export async function setReservationStatus(fd: FormData) {
  await changeReservationStatus(undefined, fd);
}

export async function changeReservationStatus(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = z
      .object({
        id: z.string().uuid(),
        status: z.enum(RESERVATION_STATUSES),
        note: z.string().trim().max(1000).optional(),
        resourceId: z.string().uuid().or(z.literal("")).optional(),
        depositAmount: optMoney.optional(),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { error: "Geçersiz istek." };
    const d = parsed.data;
    const r = await transitionReservation({
      reservationId: d.id,
      actor: "business",
      actorUserId: ctx.viewer.id,
      to: d.status,
      note: d.note,
      resourceId: d.resourceId || null,
      depositAmount: d.depositAmount ?? null,
      scope: { businessId: ctx.businessId },
    });
    if (!r.ok) return { error: r.error };
    revalidatePath("/isletme", "layout");
    revalidatePath("/panel", "layout");
    return { ok: true, message: "Rezervasyon güncellendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function changeReservationDate(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = z.object({ id: z.string().uuid(), date: isoDate, start: hhmm, note: z.string().trim().max(1000).optional() }).safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const [cur] = await db.select({ startsAt: s.reservations.startsAt, endsAt: s.reservations.endsAt }).from(s.reservations).where(and(eq(s.reservations.id, d.id), eq(s.reservations.businessId, ctx.businessId)));
    if (!cur) return { error: "Rezervasyon bulunamadı." };
    const startsAt = at(d.date, d.start);
    const endsAt = new Date(startsAt.getTime() + (cur.endsAt.getTime() - cur.startsAt.getTime()));
    const r = await rescheduleReservation({ reservationId: d.id, businessId: ctx.businessId, actorUserId: ctx.viewer.id, startsAt, endsAt, note: d.note });
    if (!r.ok) return { error: r.error };
    revalidatePath("/isletme", "layout");
    revalidatePath("/panel", "layout");
    return { ok: true, message: "Tarih güncellendi; çift bilgilendirildi." };
  } catch (e) {
    return fail(e);
  }
}

/** Kaynak seçilmemiş rezervasyonlar için firmanın aynı anda verebileceği hizmet sayısı. */
export async function saveParallelBookings(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const v = z.coerce.number().int().min(1).max(50).safeParse(fd.get("parallelBookings"));
    if (!v.success) return { fieldErrors: { parallelBookings: "1 ile 50 arasında bir sayı girin." } };
    await db
      .update(s.businesses)
      .set({ settings: sql`${s.businesses.settings} || ${JSON.stringify({ parallelBookings: v.data })}::jsonb` })
      .where(eq(s.businesses.id, ctx.businessId));
    revalidatePath("/isletme/takvim");
    return { ok: true, message: "Kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}


export async function addAppointment(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const parsed = z
      .object({
        title: z.string().trim().min(2, "Başlık girin.").max(200),
        kind: z.enum(["meeting", "fitting", "tasting", "signing", "shoot"]),
        date: isoDate,
        start: hhmm,
        customerId: z.string().uuid().or(z.literal("")),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (d.customerId) {
      const [c] = await db.select({ id: s.customers.id }).from(s.customers).where(and(eq(s.customers.id, d.customerId), eq(s.customers.businessId, ctx.businessId)));
      if (!c) return { fieldErrors: { customerId: "Müşteri bulunamadı." } };
    }
    await db.insert(s.appointments).values({ businessId: ctx.businessId, title: d.title, kind: d.kind, startsAt: at(d.date, d.start), customerId: d.customerId || null, assignedUserId: ctx.viewer.id });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Randevu eklendi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Görevler ─────────────

export async function addBusinessTask(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness();
    const parsed = z
      .object({
        title: z.string().trim().min(2, "Görev girin.").max(200),
        date: isoDate.or(z.literal("")),
        time: hhmm.or(z.literal("")),
        assignee: z.string().uuid().or(z.literal("")).default(""),
        reservationId: z.string().uuid().or(z.literal("")).default(""),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (d.assignee) {
      const [m] = await db.select({ id: s.businessMembers.id }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, ctx.businessId), eq(s.businessMembers.userId, d.assignee)));
      if (!m) return { fieldErrors: { assignee: "Bu kişi ekibinizde değil." } };
    }
    if (d.reservationId) {
      const [r] = await db.select({ id: s.reservations.id }).from(s.reservations).where(and(eq(s.reservations.id, d.reservationId), eq(s.reservations.businessId, ctx.businessId)));
      if (!r) return { fieldErrors: { reservationId: "Rezervasyon bulunamadı." } };
    }
    await db.insert(s.businessTasks).values({ businessId: ctx.businessId, title: d.title, dueAt: d.date ? at(d.date, d.time || "09:00") : null, createdBy: ctx.viewer.id, assigneeUserId: d.assignee || null, reservationId: d.reservationId || null });
    if (d.assignee && d.assignee !== ctx.viewer.id) await notify(d.assignee, { type: "task_assigned", title: `Size yeni görev atandı: ${d.title}`, link: "/isletme/operasyon" }).catch(() => undefined);
    revalidatePath("/isletme", "layout");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function toggleBusinessTask(fd: FormData) {
  const ctx = await assertBusiness();
  const id = z.string().uuid().parse(fd.get("id"));
  const [t] = await db.select().from(s.businessTasks).where(and(eq(s.businessTasks.id, id), eq(s.businessTasks.businessId, ctx.businessId)));
  if (!t) throw new AuthzError("Görev bulunamadı.");
  const done = t.status !== "done";
  await db.update(s.businessTasks).set({ status: done ? "done" : "todo", completedAt: done ? new Date() : null }).where(eq(s.businessTasks.id, t.id));
  revalidatePath("/isletme", "layout");
}

// ───────────── Tahsilat kaydı ─────────────

export async function recordBusinessPayment(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "accountant"]);
    const parsed = z
      .object({
        reservationId: z.string().uuid().or(z.literal("")),
        amount: optMoney.refine((v) => v !== null && v > 0, "Tutar girin."),
        kind: z.enum(["deposit", "installment", "full", "refund"]),
        method: z.enum(["cash", "transfer", "card", "other"]),
        paidAt: isoDate,
        payerLabel: z.string().trim().max(80).optional(),
        note: z.string().trim().max(500).optional(),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (d.reservationId) {
      const [r] = await db.select({ id: s.reservations.id }).from(s.reservations).where(and(eq(s.reservations.id, d.reservationId), eq(s.reservations.businessId, ctx.businessId)));
      if (!r) return { fieldErrors: { reservationId: "Rezervasyon bulunamadı." } };
    }
    await db.insert(s.payments).values({
      businessId: ctx.businessId,
      reservationId: d.reservationId || null,
      kind: d.kind,
      amount: d.amount!,
      method: d.method,
      paidAt: at(d.paidAt, "12:00"),
      payerLabel: d.payerLabel || null,
      note: d.note || null,
      recordedBy: ctx.viewer.id,
    });
    await audit({ actorUserId: ctx.viewer.id, action: "payment.record", entityType: "business", entityId: ctx.businessId, metadata: { amount: d.amount, kind: d.kind } });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Tahsilat kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Belgeler ve profil ─────────────

export async function uploadBusinessDocument(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const { files: [file], cleanup } = await collectFormFiles(fd, "file");
    const docType = z.enum(["faaliyet_belgesi", "vergi_levhasi", "turizm_belgesi", "diger"]).parse(fd.get("docType"));
    if (!file) return { fieldErrors: { file: "Dosya seçin." } };
    const asset = await storeUpload(file, { purpose: "license", ownerUserId: ctx.viewer.id, businessId: ctx.businessId, accessLevel: "private", allow: ["image", "pdf"] });
    await db.insert(s.documents).values({ businessId: ctx.businessId, assetId: asset.id, docType, title: file.name.slice(0, 200) });
    await cleanup();
    revalidatePath("/isletme/belgeler");
    return { ok: true, message: "Belge yüklendi; doğrulama ekibi inceleyecek." };
  } catch (e) {
    return fail(e);
  }
}

export async function updateBusinessProfile(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = z
      .object({
        displayName: z.string().trim().min(2).max(160),
        description: z.string().trim().max(3000).optional(),
        phone: z.string().trim().min(7, "Telefon girin.").max(32),
        email: z.string().trim().toLowerCase().email("Geçerli e-posta girin."),
        website: z.preprocess(withHttps, z.string().url("Geçerli bir web adresi girin (ör. ornek.com)").or(z.literal(""))).optional(),
        address: z.string().trim().min(10, "Adres girin.").max(500),
        priceFrom: z.string().trim().max(30).optional(),
        priceUnit: z.enum(["kisi", "paket", "saat", "gun", "adet"]).or(z.literal("")).optional(),
        capacity: z.coerce.number().int().min(1).max(20000).optional().or(z.literal("").transform(() => undefined)),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const { priceFrom: priceRaw, priceUnit, capacity, ...d } = parsed.data;
    const priceFrom = priceRaw ? parseTRYToKurus(priceRaw) : null;
    if (priceRaw && priceFrom === null) return { fieldErrors: { priceFrom: "Rakamla yazın (ör. 850)." } };
    await db
      .update(s.businesses)
      .set({ ...d, description: d.description || null, website: d.website || null, ...(fd.has("priceFrom") ? { priceFrom, priceUnit: priceFrom ? priceUnit || "paket" : null, capacity: capacity ?? null } : {}) })
      .where(eq(s.businesses.id, ctx.businessId));
    const { files: [logo], cleanup } = await collectFormFiles(fd, "logo");
    if (logo) {
      const asset = await storeUpload(logo, { purpose: "logo", ownerUserId: ctx.viewer.id, businessId: ctx.businessId, accessLevel: "public", allow: ["image"] });
      await db.update(s.businesses).set({ logoAssetId: asset.id }).where(eq(s.businesses.id, ctx.businessId));
      await cleanup();
    }
    await audit({ actorUserId: ctx.viewer.id, action: "business.profile_update", entityType: "business", entityId: ctx.businessId });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Firma bilgileri güncellendi." };
  } catch (e) {
    return fail(e);
  }
}
