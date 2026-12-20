/**
 * İl / ilçe sayfalarının arama motoru (index) kuralları. Saf fonksiyon; birim testi vardır.
 *
 * - İl sayfası: il SEO'su açıksa indekslenir (her il sayfası ilçe listesi, kategori özeti ve nikâh bilgisi taşır).
 * - İlçe sayfası: il ve ilçe SEO'su açıksa indekslenir.
 * - İl/ilçe + kategori sayfası: bölge açık VE en az `minFirms` (en az 3) onaylı, aktif işletme varsa.
 *   Yerel metin tek başına yetmez. Aksi halde sayfa ziyaretçiye açıktır ama noindex kalır ve site haritasına girmez.
 */
export type GeoPageKind = "city" | "district" | "city-category" | "district-category";

export type GeoIndexInput = {
  kind: GeoPageKind;
  citySeo: boolean;
  districtSeo?: boolean;
  firmCount?: number;
  /** Bilgi amaçlı; indeksleme kararını etkilemez. */
  hasLocalText?: boolean;
  minFirms: number;
};

/** Listeleme sayfalarının indekslenmesi için alt sınır (yönetici ayarı bunun altına inemez). */
export const MIN_INDEXABLE_FIRMS = 3;

export function isGeoIndexable(i: GeoIndexInput): boolean {
  if (!i.citySeo) return false;
  const needsDistrict = i.kind === "district" || i.kind === "district-category";
  if (needsDistrict && !i.districtSeo) return false;
  if (i.kind === "city" || i.kind === "district") return true;
  return (i.firmCount ?? 0) >= Math.max(MIN_INDEXABLE_FIRMS, i.minFirms);
}

/** Yerel metin anahtarı: "il", "il/ilce", "il/kategori", "il/ilce/kategori". */
export function seoPath(city: string, district?: string | null, category?: string | null): string {
  return [city, district, category].filter(Boolean).join("/");
}

export function geoRobots(indexable: boolean) {
  return indexable ? undefined : { index: false, follow: true };
}
