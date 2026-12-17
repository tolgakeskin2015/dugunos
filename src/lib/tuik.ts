/**
 * TÜİK evlenme istatistikleri (resmî veri). Kaynak dosya ve üretim betiği: docs/veri/, scripts/tuik-evlilik.py.
 * Yalnızca TÜİK'in yayımladığı sayılar kullanılır; hesaplanan değerler (değişim, sıra, pay) bu sayılardan türetilir.
 */
import data from "@/content/yerel/tuik-evlilik.json";

type Il = { il: string; y2024: number; y2025: number; aylar: number[]; ilkYasErkek: number; ilkYasKadin: number; ilce: Record<string, [number, number]> };
const D = data as unknown as { kaynak: string; turkiye: Omit<Il, "il" | "ilce">; iller: Record<string, Il> };

export const TUIK_YIL = 2025;
export const TUIK_KAYNAK_URL = "https://veriportali.tuik.gov.tr/tr/databrowser/tuik/TR,DF_EVLENME_IL_ILCE,1.0";
export const AY_ADLARI = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

export type CityMarriage = {
  il: string;
  y2024: number;
  y2025: number;
  changePct: number | null;
  rank: number;
  rankOf: number;
  topMonths: string[];
  ageMale: number;
  ageFemale: number;
  trAgeMale: number;
  trAgeFemale: number;
  topDistricts: { slug: string; n: number }[];
};

export type DistrictMarriage = { y2024: number; y2025: number; changePct: number | null; rankInCity: number; districtsInCity: number; sharePct: number };

export function pctChange(prev: number, cur: number): number | null {
  if (!prev) return null;
  return Math.round(((cur - prev) / prev) * 1000) / 10;
}

const cityRanks = (() => {
  const sorted = Object.entries(D.iller).sort((a, b) => b[1].y2025 - a[1].y2025);
  return new Map(sorted.map(([slug], i) => [slug, i + 1]));
})();

export function cityMarriage(citySlug: string): CityMarriage | null {
  const c = D.iller[citySlug];
  if (!c) return null;
  const topDistricts = Object.entries(c.ilce)
    .map(([slug, v]) => ({ slug, n: v[1] }))
    .filter((d) => d.n > 0)
    .sort((a, b) => b.n - a.n);
  return {
    il: c.il,
    y2024: c.y2024,
    y2025: c.y2025,
    changePct: pctChange(c.y2024, c.y2025),
    rank: cityRanks.get(citySlug)!,
    rankOf: cityRanks.size,
    topMonths: c.aylar.map((m) => AY_ADLARI[m - 1]),
    ageMale: c.ilkYasErkek,
    ageFemale: c.ilkYasKadin,
    trAgeMale: D.turkiye.ilkYasErkek,
    trAgeFemale: D.turkiye.ilkYasKadin,
    topDistricts,
  };
}

export function districtMarriage(citySlug: string, districtSlug: string): DistrictMarriage | null {
  const c = D.iller[citySlug];
  const v = c?.ilce[districtSlug];
  if (!c || !v) return null;
  const all = Object.values(c.ilce).map((x) => x[1]).sort((a, b) => b - a);
  return {
    y2024: v[0],
    y2025: v[1],
    changePct: pctChange(v[0], v[1]),
    rankInCity: all.indexOf(v[1]) + 1,
    districtsInCity: all.length,
    sharePct: c.y2025 ? Math.round((v[1] / c.y2025) * 1000) / 10 : 0,
  };
}

export const fmtInt = (n: number) => new Intl.NumberFormat("tr-TR").format(n);
export const fmtDec = (n: number) => new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);
