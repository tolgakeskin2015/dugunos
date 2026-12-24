import "server-only";
import { and, eq, inArray, ne, sql } from "drizzle-orm";
import { db, type Tx } from "@/db";
import * as s from "@/db/schema";
import { audit } from "@/lib/audit";
import { formatDate, formatTime } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import {
  COMMITTED_STATUSES,
  STATUS_LABELS,
  canReschedule,
  checkTransition,
  parallelLimit,
  type ReservationActor,
  type ReservationStatus,
} from "@/lib/reservation-flow";
import { notifyAdminsLater } from "@/server/admins";
import { notify } from "@/server/notify";
import { syncReservationExpense } from "@/server/reservation-budget";

type Result = { ok: true } | { ok: false; error: string };
type Row = typeof s.reservations.$inferSelect;

/** Geçmiş kaydı ekler. Her durum ve tarih değişikliği buradan geçer. */
export async function logReservationEvent(
  tx: Tx | typeof db,
  e: { reservationId: string; actorUserId: string | null; side: ReservationActor | "system"; kind: "created" | "status" | "reschedule" | "note"; from?: string | null; to?: string | null; note?: string | null; metadata?: Record<string, unknown> },
) {
  await tx.insert(s.reservationEvents).values({
    reservationId: e.reservationId,
    actorUserId: e.actorUserId,
    actorSide: e.side,
    kind: e.kind,
    fromStatus: e.from ?? null,
    toStatus: e.to ?? null,
    note: e.note?.trim() ? e.note.trim().slice(0, 1000) : null,
    metadata: e.metadata ?? {},
  });
}

function pgCode(e: unknown) {
  return (e as { cause?: { code?: string } }).cause?.code ?? (e as { code?: string }).code;
}

/**
 * Kaynak (salon, araç vb.) seçilmemiş rezervasyonlarda çifte rezervasyonu engeller: firmanın aynı zaman aralığındaki
 * kesinleşmiş (veya kapora bekleyen, anlaşmazlıktaki) kayıt sayısı, firma ayarındaki eşzamanlı hizmet sınırını aşamaz.
 * Aynı firmaya aynı anda gelen iki onay isteği işlem kilidiyle sıraya alınır.
 */
export async function assertBusinessCapacity(tx: Tx, r: { id?: string; businessId: string; startsAt: Date; endsAt: Date }): Promise<string | null> {
  await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${"res:" + r.businessId}))`);
  const [biz] = await tx.select({ settings: s.businesses.settings }).from(s.businesses).where(eq(s.businesses.id, r.businessId));
  const limit = parallelLimit(biz?.settings);
  const [{ n }] = await tx
    .select({ n: sql<number>`count(*)`.mapWith(Number) })
    .from(s.reservations)
    .where(
      and(
        eq(s.reservations.businessId, r.businessId),
        r.id ? ne(s.reservations.id, r.id) : undefined,
        sql`${s.reservations.resourceId} is null`,
        inArray(s.reservations.status, COMMITTED_STATUSES),
        sql`tstzrange(${s.reservations.startsAt}, ${s.reservations.endsAt}, '[)') && tstzrange(${r.startsAt.toISOString()}::timestamptz, ${r.endsAt.toISOString()}::timestamptz, '[)')`,
      ),
    );
  if (n >= limit) {
    return limit === 1
      ? "Bu tarih ve saatte kesinleşmiş başka bir rezervasyonunuz var. Aynı anda birden fazla etkinliğe hizmet veriyorsanız takvim ayarından eşzamanlı hizmet sayınızı artırın ya da bir kaynak (ekip, salon) seçin."
      : `Bu tarih ve saatte eşzamanlı hizmet sınırınıza (${limit}) ulaştınız.`;
  }
  return null;
}

/**
 * İşletmenin kendi eklediği rezervasyon (takvim formu, kabul edilen teklif, Excel aktarımı). Çakışma kuralları tek yerdedir.
 * Kullanıcıya gösterilecek bir engel varsa { error } döner.
 */
export async function insertBusinessReservation(
  v: { businessId: string; resourceId?: string | null; customerId?: string | null; title: string; startsAt: Date; endsAt: Date; guestCount?: number | null; totalAmount?: number | null; status: "pending" | "confirmed" | "completed" },
  actorUserId: string,
  opts: { metadata?: Record<string, unknown>; before?: (tx: Tx) => Promise<string | null>; after?: (tx: Tx, id: string) => Promise<void> } = {},
): Promise<{ id: string } | { error: string }> {
  try {
    return await db.transaction(async (tx) => {
      const stop = await opts.before?.(tx);
      if (stop) return { error: stop };
      // Kaynak seçilmeden doğrudan kesin rezervasyon açılıyorsa firma bazında çifte rezervasyon kontrolü
      if (v.status === "confirmed" && !v.resourceId) {
        const msg = await assertBusinessCapacity(tx, v);
        if (msg) return { error: msg };
      }
      const [res] = await tx
        .insert(s.reservations)
        .values({ ...v, confirmedByBusinessAt: v.status === "pending" ? null : new Date(), createdBy: actorUserId })
        .returning({ id: s.reservations.id });
      await logReservationEvent(tx, { reservationId: res.id, actorUserId, side: "business", kind: "created", to: v.status, metadata: opts.metadata });
      await audit({ actorUserId, action: "reservation.create", entityType: "reservation", entityId: res.id, metadata: { businessId: v.businessId, ...opts.metadata } }, tx);
      await opts.after?.(tx, res.id);
      return { id: res.id };
    });
  } catch (e) {
    if (pgCode(e) === "23P01") return { error: "Bu kaynak seçilen saatlerde başka bir rezervasyonla çakışıyor. Lütfen farklı bir zaman veya kaynak seçin." };
    throw e;
  }
}

async function partnerIds(coupleId: string) {
  const ms = await db.select({ userId: s.coupleMembers.userId }).from(s.coupleMembers).where(and(eq(s.coupleMembers.coupleId, coupleId), eq(s.coupleMembers.role, "partner")));
  return ms.map((m) => m.userId);
}
async function managerIds(businessId: string) {
  const ms = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, businessId), inArray(s.businessMembers.role, ["owner", "manager"])));
  return ms.map((m) => m.userId);
}

/** Karşı tarafa (ve anlaşmazlıkta iki tarafa) uygulama içi + tercihe bağlı e-posta bildirimi. Çift firmanın adını, firma çiftin kaydını görür. */
async function notifyParties(r: Row, actor: ReservationActor, text: string, detail?: string | null) {
  const targets: { userId: string; link: string; title: string }[] = [];
  if (actor !== "couple" && r.coupleId) {
    const [biz] = await db.select({ name: s.businesses.displayName }).from(s.businesses).where(eq(s.businesses.id, r.businessId));
    for (const u of await partnerIds(r.coupleId)) targets.push({ userId: u, link: "/panel/rezervasyonlar", title: `${biz?.name ?? r.code}: ${text}` });
  }
  if (actor !== "business") for (const u of await managerIds(r.businessId)) targets.push({ userId: u, link: `/isletme/rezervasyonlar/${r.id}`, title: `${r.title}: ${text}` });
  const body = [detail, `Rezervasyon no: ${r.code}`].filter(Boolean).join(" · ");
  for (const t of targets) await notify(t.userId, { type: "reservation_confirmed", title: t.title.slice(0, 200), body, link: t.link }).catch(() => undefined);
}

export type TransitionInput = {
  reservationId: string;
  actor: ReservationActor;
  actorUserId: string;
  to: ReservationStatus;
  note?: string | null;
  /** Yalnızca firma: onay sırasında kaynak atama */
  resourceId?: string | null;
  /** Yalnızca firma: kapora bekleniyor aşamasında anlaşılan kapora (kuruş) */
  depositAmount?: number | null;
  /** Yetki kapsamı: firma kendi kayıtlarını, çift kendi kayıtlarını görür. Yönetici için boş. */
  scope: { businessId?: string; coupleId?: string };
};

export async function transitionReservation(input: TransitionInput): Promise<Result> {
  const where = [eq(s.reservations.id, input.reservationId)];
  if (input.scope.businessId) where.push(eq(s.reservations.businessId, input.scope.businessId));
  if (input.scope.coupleId) where.push(eq(s.reservations.coupleId, input.scope.coupleId));
  if (input.actor !== "admin" && !input.scope.businessId && !input.scope.coupleId) return { ok: false, error: "Rezervasyon bulunamadı." };
  const [r] = await db.select().from(s.reservations).where(and(...where));
  if (!r) return { ok: false, error: "Rezervasyon bulunamadı." };
  const from = r.status as ReservationStatus;
  const check = checkTransition(input.actor, from, input.to, { startsAt: r.startsAt, note: input.note });
  if (!check.ok) return { ok: false, error: check.reason };

  let resourceId = r.resourceId;
  if (input.actor === "business" && input.resourceId && !r.resourceId && (input.to === "awaiting_deposit" || input.to === "confirmed")) {
    const [res] = await db.select({ id: s.bookableResources.id }).from(s.bookableResources).where(and(eq(s.bookableResources.id, input.resourceId), eq(s.bookableResources.businessId, r.businessId)));
    if (!res) return { ok: false, error: "Kaynak bulunamadı." };
    resourceId = res.id;
  }

  const now = new Date();
  const patch: Partial<typeof s.reservations.$inferInsert> = { status: input.to, resourceId };
  if (from === "pending" && (input.to === "awaiting_deposit" || input.to === "confirmed") && input.actor === "business") patch.confirmedByBusinessAt = now;
  if (input.to === "awaiting_deposit" && input.depositAmount != null) patch.depositAmount = input.depositAmount;
  if (from === "awaiting_deposit" && input.to === "confirmed") patch.depositReceivedAt = now;
  if (input.to === "cancelled") {
    patch.cancelledAt = now;
    patch.cancellationReason = input.note?.trim() || null;
  }

  try {
    const err = await db.transaction(async (tx) => {
      const entersCommitted = COMMITTED_STATUSES.includes(input.to) && !COMMITTED_STATUSES.includes(from);
      if (entersCommitted && !resourceId) {
        const msg = await assertBusinessCapacity(tx, r);
        if (msg) return msg;
      }
      // Eşzamanlı iki işlemde durum değişmişse güncelleme yapılmaz
      const upd = await tx.update(s.reservations).set(patch).where(and(eq(s.reservations.id, r.id), eq(s.reservations.status, from))).returning({ id: s.reservations.id });
      if (upd.length === 0) return "Rezervasyon bu sırada güncellendi; sayfayı yenileyip tekrar deneyin.";
      await logReservationEvent(tx, {
        reservationId: r.id,
        actorUserId: input.actorUserId,
        side: input.actor,
        kind: "status",
        from,
        to: input.to,
        note: input.note,
        metadata: { ...(resourceId !== r.resourceId ? { resourceId } : {}), ...(patch.depositAmount != null ? { depositAmount: patch.depositAmount } : {}) },
      });
      // Çiftin bütçesindeki otomatik harcama rezervasyonla birlikte güncellenir
      if (r.coupleId) await syncReservationExpense(tx, r.id, input.to, r.totalAmount);
      return null;
    });
    if (err) return { ok: false, error: err };
  } catch (e) {
    if (pgCode(e) === "23P01") return { ok: false, error: "Seçilen kaynak bu saatlerde başka bir rezervasyonla çakışıyor." };
    throw e;
  }

  await audit({ actorUserId: input.actorUserId, action: `reservation.${input.to}`, entityType: "reservation", entityId: r.id, metadata: { from, actor: input.actor } });
  const detail =
    input.to === "awaiting_deposit" && patch.depositAmount ? `İstenen kapora: ${formatTRY(patch.depositAmount)}` : input.to === "completed" && input.actor === "business" ? "Artık bu hizmeti değerlendirebilirsiniz." : input.note?.trim() ? `Not: ${input.note.trim()}` : null;
  await notifyParties(r, input.actor, STATUS_LABELS[input.to].toLocaleLowerCase("tr-TR"), detail);
  if (input.to === "disputed")
    await notifyAdminsLater("admin.support.manage", { type: "admin_case", title: `Anlaşmazlık bildirildi: ${r.code}`, body: `${input.actor === "couple" ? "Çift" : "Firma"}: ${input.note?.trim().slice(0, 500) ?? ""}`, link: `/yonetim/rezervasyonlar?no=${r.code}` });
  return { ok: true };
}

/** Firma tarih/saat değişikliği yapar. Süre korunur; çakışma kontrolleri yeniden uygulanır; çift bilgilendirilir. */
export async function rescheduleReservation(input: { reservationId: string; businessId: string; actorUserId: string; startsAt: Date; endsAt: Date; note?: string | null }): Promise<Result> {
  const [r] = await db.select().from(s.reservations).where(and(eq(s.reservations.id, input.reservationId), eq(s.reservations.businessId, input.businessId)));
  if (!r) return { ok: false, error: "Rezervasyon bulunamadı." };
  if (!canReschedule(r.status as ReservationStatus)) return { ok: false, error: "Bu durumdaki rezervasyonun tarihi değiştirilemez." };
  if (input.endsAt <= input.startsAt) return { ok: false, error: "Bitiş, başlangıçtan sonra olmalı." };
  try {
    const err = await db.transaction(async (tx) => {
      if (!r.resourceId && COMMITTED_STATUSES.includes(r.status as ReservationStatus)) {
        const msg = await assertBusinessCapacity(tx, { ...r, startsAt: input.startsAt, endsAt: input.endsAt });
        if (msg) return msg;
      }
      await tx.update(s.reservations).set({ startsAt: input.startsAt, endsAt: input.endsAt }).where(eq(s.reservations.id, r.id));
      await logReservationEvent(tx, {
        reservationId: r.id,
        actorUserId: input.actorUserId,
        side: "business",
        kind: "reschedule",
        note: input.note,
        metadata: { fromStart: r.startsAt.toISOString(), fromEnd: r.endsAt.toISOString(), toStart: input.startsAt.toISOString(), toEnd: input.endsAt.toISOString() },
      });
      return null;
    });
    if (err) return { ok: false, error: err };
  } catch (e) {
    if (pgCode(e) === "23P01") return { ok: false, error: "Yeni tarih, aynı kaynaktaki başka bir rezervasyonla çakışıyor." };
    throw e;
  }
  await audit({ actorUserId: input.actorUserId, action: "reservation.reschedule", entityType: "reservation", entityId: r.id });
  await notifyParties(r, "business", `tarih ${formatDate(input.startsAt)} ${formatTime(input.startsAt)} olarak değiştirildi`, input.note?.trim() ? `Not: ${input.note.trim()}` : null);
  return { ok: true };
}

/** Firma rezervasyon bilgisini düzeltir (başlık, kişi, tutar, müşteri, kaynak). Tutar değişirse çift bilgilendirilir ve bütçesi eşitlenir. */
export async function updateReservationDetails(input: {
  reservationId: string;
  businessId: string;
  actorUserId: string;
  title: string;
  guestCount: number | null;
  totalAmount: number | null;
  customerId: string | null;
  resourceId: string | null;
}): Promise<Result> {
  const [r] = await db.select().from(s.reservations).where(and(eq(s.reservations.id, input.reservationId), eq(s.reservations.businessId, input.businessId)));
  if (!r) return { ok: false, error: "Rezervasyon bulunamadı." };
  if (r.status === "cancelled") return { ok: false, error: "İptal edilmiş rezervasyon değiştirilemez." };
  const amountChanged = (r.totalAmount ?? 0) !== (input.totalAmount ?? 0);
  const changes = [
    amountChanged && `Tutar: ${formatTRY(r.totalAmount ?? 0)} yerine ${formatTRY(input.totalAmount ?? 0)}`,
    r.title !== input.title && `Başlık: ${input.title}`,
    r.guestCount !== input.guestCount && `Kişi sayısı: ${input.guestCount ?? "belirtilmedi"}`,
    r.customerId !== input.customerId && "Müşteri değiştirildi",
    r.resourceId !== input.resourceId && "Kaynak değiştirildi",
  ].filter(Boolean) as string[];
  if (!changes.length) return { ok: true };
  try {
    const err = await db.transaction(async (tx) => {
      if (!input.resourceId && r.resourceId && COMMITTED_STATUSES.includes(r.status as ReservationStatus)) {
        const msg = await assertBusinessCapacity(tx, r);
        if (msg) return msg;
      }
      await tx
        .update(s.reservations)
        .set({ title: input.title, guestCount: input.guestCount, totalAmount: input.totalAmount, customerId: input.customerId, resourceId: input.resourceId })
        .where(eq(s.reservations.id, r.id));
      await logReservationEvent(tx, { reservationId: r.id, actorUserId: input.actorUserId, side: "business", kind: "note", note: changes.join(". ") });
      if (r.coupleId && amountChanged) {
        const amount = input.totalAmount ?? 0;
        await tx
          .update(s.expenses)
          .set(r.status === "pending" ? { plannedAmount: amount } : { contractAmount: amount })
          .where(and(eq(s.expenses.sourceType, "reservation"), eq(s.expenses.sourceId, r.id)));
      }
      return null;
    });
    if (err) return { ok: false, error: err };
  } catch (e) {
    if (pgCode(e) === "23P01") return { ok: false, error: "Seçilen kaynak bu saatlerde başka bir rezervasyonla çakışıyor." };
    throw e;
  }
  await audit({ actorUserId: input.actorUserId, action: "reservation.update", entityType: "reservation", entityId: r.id, metadata: { amountChanged } });
  if (amountChanged) await notifyParties(r, "business", `tutar ${formatTRY(input.totalAmount ?? 0)} olarak güncellendi`);
  return { ok: true };
}

export async function getReservationEvents(reservationId: string) {
  return db
    .select({ e: s.reservationEvents, firstName: s.userProfiles.firstName })
    .from(s.reservationEvents)
    .leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.reservationEvents.actorUserId))
    .where(eq(s.reservationEvents.reservationId, reservationId))
    .orderBy(s.reservationEvents.createdAt);
}
