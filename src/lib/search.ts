/** Arama filtrelerinin ayrıştırılması — saf fonksiyon, birim testi vardır. */
export type SearchSort = "onerilen" | "puan" | "fiyat" | "yeni";
export type SearchFilters = {
  kategori?: string;
  il?: string;
  ilce?: number;
  tarih?: string;
  misafir?: number;
  fiyat?: number; // kuruş, üst sınır
  puan?: number;
  q?: string;
  /** Stil etiketi (lib/styles STYLE_TAGS) */
  stil?: string;
  /** Gelinlik nitelikleri (lib/styles GELINLIK_ATTRIBUTES) */
  yaka?: string;
  etek?: string;
  kol?: string;
  tarz?: string;
  sirala: SearchSort;
  sayfa: number;
};

import { GELINLIK_ATTRIBUTES, isStyleTag } from "@/lib/styles";

const attr = (g: keyof typeof GELINLIK_ATTRIBUTES, v?: string) => (v && v in GELINLIK_ATTRIBUTES[g].options ? v : undefined);

const SLUG = /^[a-z0-9-]{1,96}$/;
const int = (v: unknown, min: number, max: number) => {
  const n = Number(v);
  return Number.isInteger(n) && n >= min && n <= max ? n : undefined;
};

export function parseSearchParams(sp: Record<string, string | string[] | undefined>, today = new Date()): SearchFilters {
  const one = (k: string) => {
    const v = sp[k];
    return (Array.isArray(v) ? v[0] : v)?.trim() || undefined;
  };
  const kategori = one("kategori");
  const il = one("il");
  const tarih = one("tarih");
  const todayIso = today.toISOString().slice(0, 10);
  const fiyatTl = one("fiyat") ? Number(one("fiyat")!.replace(/\./g, "").replace(",", ".")) : NaN;
  const sirala = one("sirala");
  return {
    kategori: kategori && SLUG.test(kategori) ? kategori : undefined,
    il: il && (SLUG.test(il) || /^\d{1,2}$/.test(il)) ? il : undefined,
    ilce: int(one("ilce"), 1, 10_000_000),
    tarih: tarih && /^\d{4}-\d{2}-\d{2}$/.test(tarih) && tarih >= todayIso && !Number.isNaN(Date.parse(tarih)) ? tarih : undefined,
    misafir: int(one("misafir"), 1, 20000),
    fiyat: Number.isFinite(fiyatTl) && fiyatTl > 0 ? Math.round(fiyatTl * 100) : undefined,
    puan: int(one("puan"), 1, 5),
    q: one("q")?.slice(0, 80),
    stil: one("stil") && isStyleTag(one("stil")!) ? one("stil") : undefined,
    yaka: attr("yaka", one("yaka")),
    etek: attr("etek", one("etek")),
    kol: attr("kol", one("kol")),
    tarz: attr("tarz", one("tarz")),
    sirala: (["onerilen", "puan", "fiyat", "yeni"] as const).find((x) => x === sirala) ?? "onerilen",
    sayfa: int(one("sayfa"), 1, 500) ?? 1,
  };
}

/** Filtreleri adres çubuğuna geri yazar (sayfalama ve filtre kaldırma bağlantıları için). */
export function searchHref(f: Partial<SearchFilters>, patch: Partial<Record<keyof SearchFilters, string | number | undefined>> = {}) {
  const merged: Record<string, string | number | undefined> = { ...f, ...patch };
  if (merged.fiyat !== undefined && !("fiyat" in patch)) merged.fiyat = Number(merged.fiyat) / 100;
  if (merged.sirala === "onerilen") delete merged.sirala;
  if (merged.sayfa === 1) delete merged.sayfa;
  const qs = Object.entries(merged)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]) => `${k}=${encodeURIComponent(String(v))}`)
    .join("&");
  return `/ara${qs ? `?${qs}` : ""}`;
}

export const PRICE_UNIT_LABEL: Record<string, string> = { kisi: "kişi başı", paket: "paket", saat: "saatlik", gun: "günlük", adet: "adet" };
