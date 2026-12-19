/** Firma bildirimi nedenleri. Doğrulama rozeti satılmaz; yalnızca belge incelemesiyle verilir. */
export const BUSINESS_REPORT_REASONS = {
  dolandiricilik: "Dolandırıcılık şüphesi",
  sahte_firma: "Sahte veya mükerrer firma",
  hizmet_sikayeti: "Hizmet şikâyeti",
  uygunsuz_icerik: "Uygunsuz içerik",
  diger: "Diğer",
} as const;
export type BusinessReportReason = keyof typeof BUSINESS_REPORT_REASONS;

/** Mükerrer firma kontrolü için telefonu karşılaştırılabilir hâle getirir (son 10 hane). */
export function normalizePhone(p: string | null | undefined): string {
  const digits = (p ?? "").replace(/\D/g, "");
  return digits.length >= 10 ? digits.slice(-10) : digits;
}
