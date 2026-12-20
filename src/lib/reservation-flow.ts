/**
 * Rezervasyon iş akışı (saf fonksiyonlar; birim testi vardır).
 *
 * Talep → teklif aşamaları talepler ve teklifler tablosunda izlenir (talep oluşturuldu, firma aldı, teklif gönderildi,
 * görüşme, teklif kabul edildi). Teklif kabulü kesin rezervasyon DEĞİLDİR: "firma onayı bekleniyor" durumunda bir kayıt açar.
 *
 *   pending (firma onayı bekleniyor) → awaiting_deposit (kapora bekleniyor) → confirmed (kesinleşti) → completed (hizmet tamamlandı)
 *   Her etkin aşamadan: cancelled (iptal) veya disputed (anlaşmazlık; yönetici sonuçlandırır).
 */
export const RESERVATION_STATUSES = ["pending", "awaiting_deposit", "confirmed", "completed", "cancelled", "disputed"] as const;
export type ReservationStatus = (typeof RESERVATION_STATUSES)[number];
export type ReservationActor = "business" | "couple" | "admin";

/** Takvimi meşgul eden (çakışma kontrolüne giren) durumlar. */
export const ACTIVE_STATUSES: ReservationStatus[] = ["pending", "awaiting_deposit", "confirmed", "disputed"];
/** Firmanın kesin söz verdiği durumlar: kaynak seçilmemiş kayıtlarda firma bazında eşzamanlı sınır bunlara uygulanır. */
export const COMMITTED_STATUSES: ReservationStatus[] = ["awaiting_deposit", "confirmed", "disputed"];

export const STATUS_LABELS: Record<ReservationStatus, string> = {
  pending: "Firma onayı bekleniyor",
  awaiting_deposit: "Kapora bekleniyor",
  confirmed: "Rezervasyon kesinleşti",
  completed: "Hizmet tamamlandı",
  cancelled: "İptal edildi",
  disputed: "Anlaşmazlık incelemede",
};

export const STATUS_TONES: Record<ReservationStatus, "warning" | "success" | "neutral" | "brand" | "danger"> = {
  pending: "warning",
  awaiting_deposit: "warning",
  confirmed: "success",
  completed: "brand",
  cancelled: "neutral",
  disputed: "danger",
};

/** Hangi taraf hangi durumdan hangisine geçirebilir. */
const TRANSITIONS: Record<ReservationActor, Partial<Record<ReservationStatus, ReservationStatus[]>>> = {
  business: {
    pending: ["awaiting_deposit", "confirmed", "cancelled"],
    awaiting_deposit: ["confirmed", "cancelled", "disputed"],
    confirmed: ["completed", "cancelled", "disputed"],
    completed: ["disputed"],
  },
  couple: {
    pending: ["cancelled"],
    awaiting_deposit: ["cancelled", "disputed"],
    confirmed: ["cancelled", "disputed"],
    completed: ["disputed"],
  },
  admin: {
    pending: ["cancelled"],
    awaiting_deposit: ["cancelled"],
    confirmed: ["cancelled"],
    disputed: ["pending", "awaiting_deposit", "confirmed", "completed", "cancelled"],
  },
};

export function allowedTransitions(actor: ReservationActor, from: ReservationStatus): ReservationStatus[] {
  return TRANSITIONS[actor][from] ?? [];
}

export type TransitionCheck = { ok: true } | { ok: false; reason: string };

export function checkTransition(
  actor: ReservationActor,
  from: ReservationStatus,
  to: ReservationStatus,
  opts: { startsAt: Date; note?: string | null; now?: Date },
): TransitionCheck {
  if (from === to) return { ok: false, reason: "Rezervasyon zaten bu durumda." };
  if (!allowedTransitions(actor, from).includes(to)) {
    return { ok: false, reason: `"${STATUS_LABELS[from]}" durumundaki rezervasyon "${STATUS_LABELS[to]}" durumuna alınamaz.` };
  }
  const now = opts.now ?? new Date();
  if (to === "completed" && opts.startsAt.getTime() > now.getTime()) {
    return { ok: false, reason: "Hizmet tarihi gelmeden rezervasyon tamamlandı olarak işaretlenemez." };
  }
  const note = (opts.note ?? "").trim();
  if (to === "disputed" && note.length < 10) return { ok: false, reason: "Anlaşmazlığı en az 10 karakterle açıklayın." };
  if (actor === "couple" && to === "cancelled" && note.length < 3) return { ok: false, reason: "İptal nedenini yazın." };
  if (actor === "admin" && from === "disputed" && note.length < 3) return { ok: false, reason: "Karar notu yazın." };
  return { ok: true };
}

/** Tarih değişikliği yapılabilecek durumlar. */
export function canReschedule(status: ReservationStatus) {
  return status === "pending" || status === "awaiting_deposit" || status === "confirmed";
}

/** Kaynak seçilmemiş kayıtlarda firmanın aynı anda verebileceği hizmet sayısı (varsayılan 1, en fazla 50). */
export function parallelLimit(settings: Record<string, unknown> | null | undefined): number {
  const v = Number(settings?.parallelBookings);
  return Number.isInteger(v) && v >= 1 && v <= 50 ? v : 1;
}

/** Çifte gösterilen aşama: tamamlanmış ve yorumlanmamış hizmet "yorum bekleniyor" olarak görünür. */
export function displayStage(status: ReservationStatus, hasReview: boolean): string {
  if (status === "completed" && !hasReview) return "Yorum bekleniyor";
  return STATUS_LABELS[status];
}

export const ACTOR_LABELS: Record<string, string> = { business: "Firma", couple: "Çift", admin: "DüğünOS ekibi", system: "Sistem" };
