/**
 * Gelinlik, damatlık, nişanlık ve abiye model kataloğu: mağazalar her modeli fotoğraf, fiyat, beden,
 * satış/kiralama ve stil etiketiyle yükler; çiftler filtreleyip favorilere ekler. Stil etiketleri /stil
 * rehberlerindeki model adresleriyle aynıdır (src/content/modeller). Saf modül (sunucu ve istemci ortak).
 *
 * Sanal deneme (yapay zekâ ile giydirme) ücretli olduğundan yapılmadı; fotoğraf etiketleri ("Mankende ön"
 * gibi) ileride bu özelliğin kaynak görseli olarak kullanılabilecek şekilde tutulur.
 */

export const CATALOG_CATEGORIES = {
  gelinlik: { label: "Gelinlik", plural: "Gelinlik modelleri", icon: "Shirt" },
  damatlik: { label: "Damatlık", plural: "Damatlık modelleri", icon: "Shirt" },
  nisanlik: { label: "Nişanlık & Kınalık", plural: "Nişanlık ve kınalık modelleri", icon: "Sparkles" },
  abiye: { label: "Abiye", plural: "Abiye modelleri", icon: "Sparkles" },
} as const;
export type CatalogCategory = keyof typeof CATALOG_CATEGORIES;
export const isCatalogCategory = (v: string | null | undefined): v is CatalogCategory => !!v && v in CATALOG_CATEGORIES;

export const SIZES = ["32", "34", "36", "38", "40", "42", "44", "46", "48", "50", "52", "54", "56"] as const;
export const CUSTOM_SIZE = "Kişiye özel ölçü";
export const ALL_SIZES: string[] = [...SIZES, CUSTOM_SIZE];

export const FABRICS = ["Dantel", "Tül", "Saten", "Krep", "Şifon", "Organze", "Mikado", "Kadife", "Yün", "Keten", "Pamuk", "Payet / boncuk işleme"];
export const MODEL_PHOTO_LABELS = ["Mankende ön", "Mankende arka", "Yan", "Detay", "Kumaş", "Askıda", "Diğer"];
export const MAX_MODEL_PHOTOS = 10;
export const MAX_MODELS = 300;

export type ModelPhoto = { id: string; label: string };
export type ModelAttributes = {
  catalog: CatalogCategory;
  styles: string[];
  sizes: string[];
  fabrics: string[];
  color?: string;
  collection?: string;
  leadTimeDays?: number;
  rentalDays?: number;
  photos: ModelPhoto[];
};

export function readAttributes(raw: unknown, fallback: CatalogCategory = "gelinlik"): ModelAttributes {
  const a = (raw && typeof raw === "object" ? raw : {}) as Partial<ModelAttributes>;
  const arr = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
  return {
    catalog: isCatalogCategory(a.catalog) ? a.catalog : fallback,
    styles: arr(a.styles),
    sizes: arr(a.sizes),
    fabrics: arr(a.fabrics),
    color: typeof a.color === "string" ? a.color : undefined,
    collection: typeof a.collection === "string" ? a.collection : undefined,
    leadTimeDays: typeof a.leadTimeDays === "number" ? a.leadTimeDays : undefined,
    rentalDays: typeof a.rentalDays === "number" ? a.rentalDays : undefined,
    photos: Array.isArray(a.photos) ? a.photos.filter((p): p is ModelPhoto => !!p && typeof p.id === "string" && typeof p.label === "string") : [],
  };
}

/** Beden aralığı metni: ["36","38","40"] → "36–40" (+ kişiye özel ölçü) */
export function sizeRange(sizes: string[]): string | null {
  const nums = sizes.filter((s) => /^\d+$/.test(s)).map(Number).sort((a, b) => a - b);
  const custom = sizes.includes(CUSTOM_SIZE);
  const range = nums.length ? (nums.length === 1 ? String(nums[0]) : `${nums[0]}–${nums[nums.length - 1]}`) : "";
  if (!range && !custom) return null;
  return [range, custom ? "kişiye özel ölçü" : ""].filter(Boolean).join(" · ");
}

/** "Satış" / "Kiralama" / "Satış ve kiralama" */
export function offerLabel(p: { isForSale: boolean; isForRent: boolean }) {
  return p.isForSale && p.isForRent ? "Satış ve kiralama" : p.isForRent ? "Kiralama" : "Satış";
}

export const slugifyTr = (s: string) =>
  s
    .toLocaleLowerCase("tr")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "model";

