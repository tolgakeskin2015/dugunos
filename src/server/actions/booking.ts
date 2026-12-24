"use server";
import { revalidatePath } from "next/cache";
import { and, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { type ActionState, zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { BOOKING, bookingFromSettings } from "@/lib/booking";
import { formatDate, todayISO } from "@/lib/dates";
import { cleanSheet, getJobSheet, sheetRows } from "@/lib/job-sheets";
import { parseTRYToKurus } from "@/lib/money";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { END_ERROR, eventEnd, waPhone } from "@/lib/venue";
import { AuthzError, assertBusiness, type BusinessContext } from "@/server/authz";
import { notify } from "@/server/notify";
import { professionOf } from "@/server/queries/profession";
import { insertBusinessReservation } from "@/server/reservations";

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const EDIT = ["owner", "manager", "staff"] as const;
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin.").refine((v) => !Number.isNaN(Date.parse(v)), "Tarih seçin.");
const hhmm = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Saat seçin.");
const phone = z.string().trim().max(32).refine((v) => !!waPhone(v), "Telefonu 05XX XXX XX XX biçiminde yazın.");
const at = (d: string, t: string) => new Date(`${d}T${t}:00+03:00`);

export async function saveBooking(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const prof = await professionOf(ctx.business);
    if (!BOOKING[prof.key]) return { error: "Randevu bağlantısı bu meslek görünümünde yok." };
    const services = [...new Set(String(fd.get("services") ?? "").split("\n").map((x) => x.trim()).filter(Boolean))];
    if (!services.length) return { fieldErrors: { services: "En az bir hizmet yazın." } };
    if (services.length > 20 || services.some((x) => x.length > 120)) return { fieldErrors: { services: "En fazla 20 hizmet, her biri en fazla 120 karakter olabilir." } };
    const note = String(fd.get("note") ?? "").trim().slice(0, 500);
    const booking = { enabled: fd.get("enabled") === "1", services, note };
    await db.update(s.businesses).set({ settings: sql`${s.businesses.settings} || ${JSON.stringify({ booking })}::jsonb` }).where(eq(s.businesses.id, ctx.businessId));
    await audit({ actorUserId: ctx.viewer.id, action: "booking.save", entityType: "business", entityId: ctx.businessId, metadata: { enabled: booking.enabled } });
    revalidatePath("/isletme/randevular");
    revalidatePath(`/randevu/${ctx.business.slug}`);
    return { ok: true, message: booking.enabled ? "Kaydedildi. Bağlantınız randevu almaya açık." : "Kaydedildi. Bağlantınız kapalı." };
  } catch (e) {
    return fail(e);
  }
}

/** Randevu linkinden gelen talep. Oturum gerekmez; takvime kendiliğinden yazılmaz, firma onaylar. */
export async function requestAppointment(_: ActionState, fd: FormData): Promise<ActionState> {
  const done = { ok: true, message: "Talebiniz iletildi. İşletme uygun saati onaylamak için sizi arayacak." };
  // Botların doldurduğu gizli alan
  if (fd.get("website")) return done;
  const p = z
    .object({
      slug: z.string().max(180),
      fullName: z.string().trim().min(3, "Adınızı ve soyadınızı yazın.").max(160),
      phone,
      service: z.string().max(120),
      date: isoDate,
      time: hhmm.or(z.literal("")),
      people: z.coerce.number({ message: "Kişi sayısı yazın." }).int().min(1, "En az 1 kişi yazın.").max(60, "En fazla 60 kişi yazabilirsiniz."),
      note: z.string().trim().max(500),
      consent: z.literal("1", { message: "Devam etmek için onay kutusunu işaretleyin." }),
    })
    .safeParse({ slug: fd.get("slug"), fullName: fd.get("fullName"), phone: fd.get("phone"), service: fd.get("service"), date: fd.get("date"), time: fd.get("time") ?? "", people: fd.get("people") || "1", note: fd.get("note") ?? "", consent: fd.get("consent") });
  if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
  const d = p.data;
  const last = new Date(Date.now() + 730 * 864e5).toISOString().slice(0, 10);
  if (d.date < todayISO()) return { fieldErrors: { date: "Geçmiş bir tarih seçilemez." } };
  if (d.date > last) return { fieldErrors: { date: "En fazla iki yıl sonrası seçilebilir." } };
  const [b] = await db.select().from(s.businesses).where(and(eq(s.businesses.slug, d.slug), eq(s.businesses.status, "approved")));
  const booking = b ? bookingFromSettings(b.settings, (await professionOf(b)).key) : null;
  if (!b || !booking?.enabled) return { error: "Bu işletme şu an bağlantıdan randevu almıyor." };
  if (!booking.services.includes(d.service)) return { fieldErrors: { service: "Listeden bir hizmet seçin." } };
  const { ip } = await requestMeta();
  if (!(await rateLimit(`booking:${ip}`, 6, 3600)) || !(await rateLimit(`booking-b:${b.id}`, 150, 86_400))) return { error: "Kısa sürede çok fazla talep gönderildi. Biraz sonra yeniden deneyin." };
  await db.insert(s.appointmentRequests).values({ businessId: b.id, fullName: d.fullName, phone: d.phone, service: d.service, preferredDate: d.date, preferredTime: d.time || null, people: d.people, note: d.note || null });
  const ms = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, b.id), inArray(s.businessMembers.role, ["owner", "manager"])));
  for (const m of ms) await notify(m.userId, { type: "appointment_request", title: `Yeni randevu talebi: ${d.fullName}`, body: `${formatDate(d.date)}${d.time ? ` ${d.time}` : ""} · ${d.service} · ${d.people} kişi`, link: "/isletme/randevular" }).catch(() => undefined);
  return done;
}

export async function declineRequest(fd: FormData) {
  const ctx = await assertBusiness([...EDIT]);
  const id = z.string().uuid().safeParse(fd.get("id"));
  if (!id.success) return;
  await db.update(s.appointmentRequests).set({ status: "declined", handledBy: ctx.viewer.id, handledAt: new Date() }).where(and(eq(s.appointmentRequests.id, id.data), eq(s.appointmentRequests.businessId, ctx.businessId), eq(s.appointmentRequests.status, "new")));
  revalidatePath("/isletme", "layout");
}

/** Aynı telefonla kayıtlı müşteri varsa onu kullanır, yoksa müşteri kartı açar. */
async function customerFor(tx: Tx, ctx: BusinessContext, v: { fullName: string; phone: string; date: string; source: string }) {
  const digits = waPhone(v.phone)!.slice(2);
  const [old] = await tx.select({ id: s.customers.id }).from(s.customers).where(and(eq(s.customers.businessId, ctx.businessId), sql`right(regexp_replace(coalesce(${s.customers.phone}, ''), '\\D', '', 'g'), 10) = ${digits}`)).limit(1);
  if (old) return old.id;
  const [c] = await tx.insert(s.customers).values({ businessId: ctx.businessId, fullName: v.fullName, phone: v.phone, stage: "won", source: v.source, eventDate: at(v.date, "12:00"), createdBy: ctx.viewer.id }).returning({ id: s.customers.id });
  return c.id;
}

/** Talebi kilitler; başkası sonuçlandırdıysa false (çift tıklama ikinci kayıt açmasın). */
async function lockRequest(tx: Tx, ctx: BusinessContext, id: string) {
  const [q] = await tx.select({ status: s.appointmentRequests.status }).from(s.appointmentRequests).where(and(eq(s.appointmentRequests.id, id), eq(s.appointmentRequests.businessId, ctx.businessId))).for("update");
  return q?.status === "new";
}
const acceptRequest = (tx: Tx, ctx: BusinessContext, id: string, reservationId?: string) =>
  tx.update(s.appointmentRequests).set({ status: "accepted", handledBy: ctx.viewer.id, handledAt: new Date(), reservationId }).where(eq(s.appointmentRequests.id, id));
const TAKEN = "Bu talep zaten sonuçlandırılmış.";
const requestId = z.string().uuid().or(z.literal(""));

/** Kuaför: gelin ve yakınları için tek seferde grup randevusu (rezervasyon + kişi, hizmet ve personel listesi). */
export async function createGroupBooking(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness([...EDIT]);
    const sheet = getJobSheet((await professionOf(ctx.business)).key);
    if (!sheet?.sections.some((x) => x.fields.some((f) => f.key === "kisiler"))) return { error: "Grup randevusu bu meslek görünümünde yok." };
    const p = z
      .object({ requestId, fullName: z.string().trim().min(2, "Ad soyad yazın.").max(160), phone, date: isoDate, start: hhmm, end: hhmm, resourceId: z.string().uuid().or(z.literal("")) })
      .safeParse({ requestId: fd.get("requestId") ?? "", fullName: fd.get("fullName"), phone: fd.get("phone"), date: fd.get("date"), start: fd.get("start"), end: fd.get("end"), resourceId: fd.get("resourceId") ?? "" });
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const d = p.data;
    const endsAt = eventEnd(d.date, d.start, d.end);
    if (!endsAt) return { fieldErrors: { end: END_ERROR } };
    const c = cleanSheet(sheet, (k) => (k === "kisiler" ? String(fd.get("kisiler") ?? "[]") : ""));
    if ("field" in c) return { fieldErrors: { [c.field]: c.message } };
    const rows = sheetRows(c.data, "kisiler");
    if (!rows.length) return { fieldErrors: { kisiler: "En az bir kişi yazın." } };
    let buffer = 0;
    if (d.resourceId) {
      const [r] = await db.select({ b: s.bookableResources.bufferHours }).from(s.bookableResources).where(and(eq(s.bookableResources.id, d.resourceId), eq(s.bookableResources.businessId, ctx.businessId)));
      if (!r) return { fieldErrors: { resourceId: "Kayıt bulunamadı." } };
      buffer = r.b;
    }
    const total = rows.reduce((a, r) => a + (parseTRYToKurus(r.tutar) ?? 0), 0);
    const title = `${d.fullName} · ${rows[0].hizmet || "Gelin hazırlığı"}`.slice(0, 200);
    const res = await insertBusinessReservation(
      { businessId: ctx.businessId, resourceId: d.resourceId || null, title, startsAt: at(d.date, d.start), endsAt: new Date(endsAt.getTime() + buffer * 3600_000), guestCount: rows.length, totalAmount: total || null, status: "confirmed" },
      ctx.viewer.id,
      {
        before: async (tx) => (!d.requestId || (await lockRequest(tx, ctx, d.requestId)) ? null : TAKEN),
        after: async (tx, id) => {
          const customerId = await customerFor(tx, ctx, { ...d, source: d.requestId ? "link" : "manual" });
          await tx.update(s.reservations).set({ customerId }).where(eq(s.reservations.id, id));
          await tx.insert(s.jobSheets).values({ reservationId: id, businessId: ctx.businessId, data: { kisiler: rows }, updatedBy: ctx.viewer.id });
          if (d.requestId) await acceptRequest(tx, ctx, d.requestId, id);
        },
      },
    );
    if ("error" in res) return { error: res.error };
    revalidatePath("/isletme", "layout");
    return { ok: true, message: `Randevu açıldı: ${formatDate(d.date)} ${d.start}, ${rows.length} kişi.` };
  } catch (e) {
    return fail(e);
  }
}

/** Gelinlik: prova talebi onaylanınca randevu takvimine yazılır (kıyafet rezervasyonu açılmaz). */
export async function acceptAsAppointment(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness([...EDIT]);
    const p = z.object({ requestId: z.string().uuid(), date: isoDate, start: hhmm }).safeParse({ requestId: fd.get("requestId"), date: fd.get("date"), start: fd.get("start") });
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const d = p.data;
    const [q] = await db.select().from(s.appointmentRequests).where(and(eq(s.appointmentRequests.id, d.requestId), eq(s.appointmentRequests.businessId, ctx.businessId)));
    if (!q) return { error: "Talep bulunamadı." };
    const ok = await db.transaction(async (tx) => {
      if (!(await lockRequest(tx, ctx, q.id))) return false;
      await acceptRequest(tx, ctx, q.id);
      const customerId = await customerFor(tx, ctx, { fullName: q.fullName, phone: q.phone, date: d.date, source: "link" });
      await tx.insert(s.appointments).values({ businessId: ctx.businessId, customerId, title: `${q.fullName} · ${q.service}`.slice(0, 200), kind: "fitting", startsAt: at(d.date, d.start), assignedUserId: ctx.viewer.id });
      return true;
    });
    if (!ok) return { error: TAKEN };
    revalidatePath("/isletme", "layout");
    return { ok: true, message: `Randevu takvime eklendi: ${formatDate(d.date)} ${d.start}.` };
  } catch (e) {
    return fail(e);
  }
}

/** Personelin prim oranları (yüzde). */
export async function saveCommissionRates(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const staff = await db.select({ id: s.businessStaff.id, name: s.businessStaff.fullName }).from(s.businessStaff).where(eq(s.businessStaff.businessId, ctx.businessId));
    const next: { id: string; rate: number }[] = [];
    for (const x of staff) {
      const raw = fd.get(`rate_${x.id}`);
      if (raw === null) continue;
      const rate = Number(String(raw).trim() || "0");
      if (!Number.isInteger(rate) || rate < 0 || rate > 100) return { error: `${x.name} için 0 ile 100 arasında tam sayı yazın.` };
      next.push({ id: x.id, rate });
    }
    await db.transaction(async (tx) => {
      for (const x of next) await tx.update(s.businessStaff).set({ commissionRate: x.rate }).where(eq(s.businessStaff.id, x.id));
    });
    await audit({ actorUserId: ctx.viewer.id, action: "staff.commission", entityType: "business", entityId: ctx.businessId, metadata: { staff: next.length } });
    revalidatePath("/isletme/personel");
    return { ok: true, message: "Prim oranları kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}
