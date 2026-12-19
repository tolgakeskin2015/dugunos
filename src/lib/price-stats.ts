/**
 * İl/ilçe sayfalarındaki "fiyat aralığı" bloğu için saf hesap.
 * Yalnızca işletmelerin DüğünOS'a kendi girdiği başlangıç fiyatları kullanılır; tahmin veya dış kaynak yoktur.
 * Her işletme bir birimde en düşük fiyatıyla bir kez sayılır. Tek bir işletmenin fiyatı ifşa olmasın ve
 * aralık anlamlı olsun diye, bir birimde en az `minFirms` farklı işletme yoksa o birim gösterilmez.
 */
export type PriceRow = { businessId: string; amount: number; unit: string };
export type PriceStat = { unit: string; firms: number; min: number; median: number; max: number };

export const PRICE_STATS_MIN_FIRMS = 3;
const UNIT_ORDER = ["kisi", "paket", "saat", "gun", "adet"];

export function priceStats(rows: PriceRow[], minFirms = PRICE_STATS_MIN_FIRMS): PriceStat[] {
  const byUnit = new Map<string, Map<string, number>>();
  for (const r of rows) {
    if (!UNIT_ORDER.includes(r.unit) || !Number.isFinite(r.amount) || r.amount <= 0) continue;
    const m = byUnit.get(r.unit) ?? new Map<string, number>();
    const prev = m.get(r.businessId);
    m.set(r.businessId, prev === undefined ? r.amount : Math.min(prev, r.amount));
    byUnit.set(r.unit, m);
  }
  const out: PriceStat[] = [];
  for (const [unit, m] of byUnit) {
    const v = [...m.values()].sort((a, b) => a - b);
    if (v.length < Math.max(1, minFirms)) continue;
    const mid = Math.floor(v.length / 2);
    const median = v.length % 2 ? v[mid] : Math.round((v[mid - 1] + v[mid]) / 2);
    out.push({ unit, firms: v.length, min: v[0], median, max: v[v.length - 1] });
  }
  return out.sort((a, b) => b.firms - a.firms || UNIT_ORDER.indexOf(a.unit) - UNIT_ORDER.indexOf(b.unit));
}

/** Hizmet fiyat modelini arama birimine çevirir; "teklif usulü" fiyat bloğuna girmez. */
export function unitFromPricingModel(model: string): string | null {
  return ({ per_person: "kisi", fixed: "paket", per_hour: "saat" } as Record<string, string>)[model] ?? null;
}
