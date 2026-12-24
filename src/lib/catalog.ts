/** Paket & hizmet kataloğu: sabitler ve saf yardımcılar (sunucu ve istemci ortak). */

export const PRICING_MODELS = {
  fixed: "Sabit fiyat",
  per_person: "Kişi başı",
  per_hour: "Saatlik",
  quote: "Teklifle fiyatlandırılır",
} as const;
export type PricingModel = keyof typeof PRICING_MODELS;

export const PRICE_SUFFIX: Record<string, string> = { fixed: "", per_person: " / kişi", per_hour: " / saat", quote: "" };

export const PACKAGE_TIERS = {
  ekonomik: "Ekonomik",
  standart: "Standart",
  premium: "Premium",
  luks: "Lüks",
} as const;
export type PackageTier = keyof typeof PACKAGE_TIERS;

export const LISTING_STATUS: Record<string, { label: string; tone: "success" | "neutral" | "warning" | "brand" }> = {
  draft: { label: "Taslak", tone: "neutral" },
  active: { label: "Yayında", tone: "success" },
  paused: { label: "Durduruldu", tone: "warning" },
  archived: { label: "Arşivde", tone: "neutral" },
};

export const MAX_SERVICES = 60;
export const MAX_PACKAGES = 20;
export const MAX_PACKAGE_ITEMS = 25;

export type PackageItemInput = { description: string; amount: string; serviceId?: string; responsibility?: string };

/** Paket toplamı: fiyatı girilmiş kalemlerin toplamı. Fiyatsız kalem varsa "+" ile gösterilir. */
export function packageTotal(items: { amount: number | null }[]) {
  let total = 0;
  let hasUnpriced = false;
  for (const it of items) {
    if (it.amount === null || it.amount === undefined) hasUnpriced = true;
    else total += it.amount;
  }
  return { total, hasUnpriced };
}

/** Ana hizmet dalına ek olarak seçilebilecek hizmet sayısı. */
export const MAX_EXTRA_CATEGORIES = 6;
