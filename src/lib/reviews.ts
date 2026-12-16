/** Doğrulanmış değerlendirme kuralları — saf fonksiyonlar, birim testi vardır. */
export const REVIEW_WINDOW_DAYS = 365;
export const REVIEW_MIN_BODY = 30;

export const REVIEW_CRITERIA_LABELS = {
  kalite: "Hizmet kalitesi",
  iletisim: "İletişim",
  zamanlama: "Zamanında hizmet / teslim",
  fiyat: "Fiyat / performans",
  sozlesme: "Sözleşmeye ve sözlere uyum",
} as const;
export type CriteriaKey = keyof typeof REVIEW_CRITERIA_LABELS;
export const CRITERIA_KEYS = Object.keys(REVIEW_CRITERIA_LABELS) as CriteriaKey[];

export const REPORT_REASONS = {
  not_customer: "Yazan kişi müşterimiz değil / hizmet almadı",
  false_info: "Gerçeğe aykırı bilgi içeriyor",
  personal_data: "Kişisel veri içeriyor",
  offensive: "Hakaret veya uygunsuz dil",
  other: "Diğer",
} as const;

export type Eligibility = { ok: true } | { ok: false; reason: string };

/** Çift bu rezervasyonu değerlendirebilir mi? */
export function reservationReviewEligibility(
  r: { status: string; coupleId: string | null; confirmedByCoupleAt: Date | null; endsAt: Date; businessStatus: string },
  viewer: { coupleId: string; role: string },
  now = new Date(),
): Eligibility {
  if (viewer.role !== "partner") return { ok: false, reason: "Değerlendirmeyi yalnızca çiftin kendisi yazabilir." };
  if (!r.coupleId || r.coupleId !== viewer.coupleId) return { ok: false, reason: "Bu rezervasyon hesabınıza bağlı değil." };
  if (!r.confirmedByCoupleAt) return { ok: false, reason: "Rezervasyonu önce hesabınızdan onaylamalısınız." };
  if (r.status !== "completed") return { ok: false, reason: "Hizmet tamamlandıktan sonra değerlendirme yazabilirsiniz." };
  if (r.businessStatus !== "approved") return { ok: false, reason: "Bu işletme şu an yayında değil." };
  const ageDays = (now.getTime() - r.endsAt.getTime()) / 86_400_000;
  if (ageDays > REVIEW_WINDOW_DAYS) return { ok: false, reason: `Değerlendirme süresi (${REVIEW_WINDOW_DAYS} gün) doldu.` };
  return { ok: true };
}

/** Yöneticiye gösterilecek otomatik uyarılar. Yorum yine de yönetici onayından geçer. */
export function reviewFlags(text: string): string[] {
  const f: string[] = [];
  if (/(\+?90[\s-]?)?0?5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}/.test(text)) f.push("telefon numarası");
  if (/[^\s@]+@[^\s@]+\.[a-z]{2,}/i.test(text)) f.push("e-posta adresi");
  if (/(https?:\/\/|www\.)\S+/i.test(text)) f.push("bağlantı");
  if (/\b[1-9]\d{10}\b/.test(text)) f.push("kimlik numarası olabilir");
  if (/(.)\1{6,}/.test(text)) f.push("tekrarlayan karakter");
  return f;
}

/** "Elif Yılmaz" → "Elif Y." */
export function maskAuthor(first?: string | null, last?: string | null) {
  const f = (first ?? "").trim() || "DüğünOS";
  const l = (last ?? "").trim();
  return l ? `${f} ${l.charAt(0).toLocaleUpperCase("tr")}.` : f;
}

type R = { rating: number; criteria: Partial<Record<CriteriaKey, number>> | null; recommend: boolean | null };

/** Yayınlanmış yorumların özeti (yalnızca gerçek veriden). */
export function summarizeReviews(rows: R[]) {
  const n = rows.length;
  if (!n) return null;
  const avg = (xs: number[]) => (xs.length ? Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 10) / 10 : null);
  const criteria = Object.fromEntries(CRITERIA_KEYS.map((k) => [k, avg(rows.map((r) => r.criteria?.[k]).filter((x): x is number => typeof x === "number"))])) as Record<CriteriaKey, number | null>;
  const rec = rows.filter((r) => r.recommend !== null);
  const distribution = [5, 4, 3, 2, 1].map((star) => ({ star, count: rows.filter((r) => r.rating === star).length }));
  return { count: n, average: avg(rows.map((r) => r.rating))!, criteria, recommendPct: rec.length ? Math.round((rec.filter((r) => r.recommend).length / rec.length) * 100) : null, distribution };
}
