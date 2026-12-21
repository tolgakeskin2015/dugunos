export const MAX_PARTNERS = 40;

export const REFERRAL_KINDS = {
  none: "Yalnızca birbirimizi öneriyoruz",
  mutual: "Karşılıklı müşteri yönlendirme (ücretsiz)",
  commission: "Yönlendirme komisyonu (yüzde)",
} as const;

export function referralLabel(t: Record<string, unknown> | null | undefined) {
  const kind = (t?.kind as keyof typeof REFERRAL_KINDS) ?? "none";
  if (kind === "commission" && typeof t?.percent === "number") return `Yönlendirme komisyonu %${String(t.percent).replace(".", ",")}`;
  return REFERRAL_KINDS[kind] ?? REFERRAL_KINDS.none;
}
