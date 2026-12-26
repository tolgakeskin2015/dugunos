/**
 * TÜİK evlenme istatistikleri (resmî veri). Kaynak dosya ve üretim betiği: docs/veri/, scripts/tuik-evlilik.py.
 * Yalnızca TÜİK'in yayımladığı sayılar kullanılır; hesaplanan değerler (değişim, sıra, pay) bu sayılardan türetilir.
 */
import data from "@/content/yerel/tuik-evlilik.json";

type Il = { il: string; y2024: number; y2025: number; aylar: number[]; ilkYasErkek: number; ilkYasKadin: number; ilce: Record<string, [number, number, number, number]> };
const D = data as unknown as { kaynak: string; turkiye: Omit<Il, "il" | "ilce">; iller: Record<string, Il> };

export const TUIK_YIL = 2025;
export const TUIK_KAYNAK_URL = "https://veriportali.tuik.gov.tr/tr/databrowser/tuik/TR,DF_EVLENME_IL_ILCE,1.0";
export const ADNKS_KAYNAK_URL = "https://veriportali.tuik.gov.tr/tr/databrowser/tuik/TR,DF_ADNKS_T22,1.0";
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
  nufus: number;
  beldeKoyPct: number;
  /** Bin kişi başına evlenme (evlenme sayısı ÷ yıl sonu nüfusu × 1000), hesaplanmış. */
  rate: number;
  trRate: number;
};

export type DistrictMarriage = { y2024: number; y2025: number; changePct: number | null; rankInCity: number; districtsInCity: number; sharePct: number; nufus: number; nufusSira: number; beldeKoyPct: number; rate: number; cityRate: number };

const per1000 = (n: number, pop: number) => (pop ? Math.round((n / pop) * 10000) / 10 : 0);
const pct1 = (a: number, b: number) => (b ? Math.round((a / b) * 1000) / 10 : 0);
const popOf = (c: Il) => Object.values(c.ilce).reduce((a, v) => [a[0] + v[2], a[1] + v[3]], [0, 0]);
const trPop = Object.values(D.iller).reduce((a, c) => a + popOf(c)[0], 0);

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
  const [nufus, bk] = popOf(c);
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
    nufus,
    beldeKoyPct: pct1(bk, nufus),
    rate: per1000(c.y2025, nufus),
    trRate: per1000(D.turkiye.y2025, trPop),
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
    sharePct: pct1(v[1], c.y2025),
    nufus: v[2],
    nufusSira: Object.values(c.ilce).filter((x) => x[2] > v[2]).length + 1,
    beldeKoyPct: pct1(v[3], v[2]),
    rate: per1000(v[1], v[2]),
    cityRate: per1000(c.y2025, popOf(c)[0]),
  };
}

export const fmtInt = (n: number) => new Intl.NumberFormat("tr-TR").format(n);
export const fmtDec = (n: number) => new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(n);

export type IlSatir = { slug: string; il: string; y2024: number; y2025: number; degisim: number | null; oran: number; aylar: string[]; yasKadin: number; yasErkek: number };
export type IlceSatir = { slug: string; ilSlug: string; il: string; y2024: number; y2025: number; oran: number; nufus: number };

/** Düğün istatistikleri sayfası: bütün iller ve ilçeler, evlenme sayısına göre çoktan aza. */
export function evlenmeTablosu() {
  const iller: IlSatir[] = Object.entries(D.iller)
    .map(([slug, c]) => ({ slug, il: c.il, y2024: c.y2024, y2025: c.y2025, degisim: pctChange(c.y2024, c.y2025), oran: per1000(c.y2025, popOf(c)[0]), aylar: c.aylar.map((m) => AY_ADLARI[m - 1]), yasKadin: c.ilkYasKadin, yasErkek: c.ilkYasErkek }))
    .sort((a, b) => b.y2025 - a.y2025);
  const ilceler: IlceSatir[] = Object.entries(D.iller)
    .flatMap(([ilSlug, c]) => Object.entries(c.ilce).map(([slug, v]) => ({ slug, ilSlug, il: c.il, y2024: v[0], y2025: v[1], oran: per1000(v[1], v[2]), nufus: v[2] })))
    .sort((a, b) => b.y2025 - a.y2025);
  const t = D.turkiye;
  return { iller, ilceler, turkiye: { y2024: t.y2024, y2025: t.y2025, degisim: pctChange(t.y2024, t.y2025), oran: per1000(t.y2025, trPop), aylar: t.aylar.map((m) => AY_ADLARI[m - 1]), yasKadin: t.ilkYasKadin, yasErkek: t.ilkYasErkek } };
}
