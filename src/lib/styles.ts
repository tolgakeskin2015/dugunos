/** Stil etiketleri, gelinlik nitelikleri ve stil testi eşleştirmesi — saf yardımcılar (birim testi vardır). */

export const STYLE_TAGS = {
  klasik: "Klasik ve zarif",
  modern: "Modern",
  minimalist: "Minimalist",
  bohem: "Bohem",
  rustik: "Rustik / kır düğünü",
  sahil: "Sahil / deniz kenarı",
  luks: "Lüks ve görkemli",
  vintage: "Vintage",
  geleneksel: "Geleneksel",
  samimi: "Küçük ve samimi",
} as const;
export type StyleTag = keyof typeof STYLE_TAGS;

/** Stil testinde her tarzın kısa tarifi ve renk tonu */
export const STYLE_HINTS: Record<StyleTag, { text: string; swatch: [string, string] }> = {
  klasik: { text: "Beyaz çiçekler, kristal avizeler, zamansız bir şıklık.", swatch: ["#F7F1EA", "#C9B79C"] },
  modern: { text: "Net çizgiler, cesur ışık, şehir manzarası.", swatch: ["#E9E9EC", "#30202B"] },
  minimalist: { text: "Az ama öz: sade masa, yeşillik, bol boşluk.", swatch: ["#FFFFFF", "#D9D4CC"] },
  bohem: { text: "Kuru otlar, makrome, rahat ve özgür bir hava.", swatch: ["#F1E3D3", "#B7835A"] },
  rustik: { text: "Ahşap masalar, bağ evi, açık havada akşam.", swatch: ["#EADBC8", "#7A5A3A"] },
  sahil: { text: "Gün batımı, deniz esintisi, yalın ayak dans.", swatch: ["#E3F0F4", "#3E7C8C"] },
  luks: { text: "Büyük salon, canlı orkestra, göz alıcı detaylar.", swatch: ["#F4DCE5", "#A82D60"] },
  vintage: { text: "Dantel, eski fotoğraflar, nostaljik dokunuşlar.", swatch: ["#F2E6E0", "#9C6B6B"] },
  geleneksel: { text: "Kına, davul zurna, aile büyükleriyle bir arada.", swatch: ["#FBE7D3", "#B5432F"] },
  samimi: { text: "Az davetli, uzun sofra, herkesle tek tek sohbet.", swatch: ["#FCF9F7", "#16834B"] },
};
export const isStyleTag = (v: string): v is StyleTag => v in STYLE_TAGS;
export const cleanStyleTags = (vals: unknown[]): StyleTag[] => [...new Set(vals.map(String).filter(isStyleTag))].slice(0, 5);

/** Gelinlik kategorisine özgü filtreler (dugun.com'daki yaka / etek / kol filtrelerinin karşılığı) */
export const GELINLIK_ATTRIBUTES = {
  yaka: { label: "Yaka", options: { straplez: "Straplez", v: "V yaka", kalp: "Kalp yaka", kayik: "Kayık yaka", halter: "Halter", dik: "Dik yaka", carmen: "Carmen (omuz açık)" } },
  etek: { label: "Etek kesimi", options: { prenses: "Prenses / kabarık", balik: "Balık", a: "A kesim", duz: "Düz / kalem", empire: "Empire" } },
  kol: { label: "Kol", options: { kolsuz: "Kolsuz", askili: "Askılı", kisa: "Kısa kol", uzun: "Uzun kol", tul: "Tül / transparan kol" } },
  tarz: { label: "Tarz", options: { tesettur: "Tesettür", buyuk_beden: "Büyük beden", kiralik: "Kiralık", tasarim: "Özel tasarım" } },
} as const;
export type AttrGroup = keyof typeof GELINLIK_ATTRIBUTES;
export const GELINLIK_SLUGS = ["gelinlik", "gelinlik-modelleri", "gelinlikciler"];

/** Formdan gelen nitelikleri yalnızca tanımlı seçeneklerle sınırlar. */
export function cleanAttributes(input: Record<string, unknown[]>): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const [g, def] of Object.entries(GELINLIK_ATTRIBUTES)) {
    const vals = [...new Set((input[g] ?? []).map(String).filter((v) => v in def.options))];
    if (vals.length) out[g] = vals;
  }
  return out;
}

export type QuizAnswers = { styles: StyleTag[]; cityId?: number | null; guestCount?: number | null; budgetPerGuest?: number | null };
export type QuizVendor = { id: string; styleTags: string[]; cityId: number; servesCity: boolean; capacity: number | null; priceFrom: number | null; priceUnit: string | null; rating: number | null; reviewCount: number };

/**
 * Stil testi puanı (0–100). Stil uyumu en ağır basar; ardından bölge, kapasite, bütçe ve doğrulanmış puan.
 * Reklam/ücretli öne çıkarma yoktur. Puan, kartta "neden önerildi" açıklamasıyla birlikte gösterilir.
 */
export function matchScore(a: QuizAnswers, v: QuizVendor): { score: number; reasons: string[] } {
  const reasons: string[] = [];
  let score = 0;
  const overlap = a.styles.filter((s) => v.styleTags.includes(s));
  if (a.styles.length) {
    score += Math.round((overlap.length / a.styles.length) * 50);
    if (overlap.length) reasons.push(`Tarzınıza uygun: ${overlap.map((s) => STYLE_TAGS[s]).join(", ")}`);
  }
  if (a.cityId && (v.cityId === a.cityId || v.servesCity)) {
    score += 20;
    reasons.push("Bölgenizde hizmet veriyor");
  }
  if (a.guestCount && v.capacity) {
    if (v.capacity >= a.guestCount) {
      score += 10;
      reasons.push(`${v.capacity.toLocaleString("tr-TR")} kişiye kadar kapasite`);
    } else score -= 30;
  }
  if (a.budgetPerGuest && v.priceFrom && v.priceUnit === "kisi") {
    if (v.priceFrom <= a.budgetPerGuest) {
      score += 10;
      reasons.push("Kişi başı bütçenize uygun başlangıç fiyatı");
    } else score -= 10;
  }
  if (v.rating && v.reviewCount >= 3) {
    score += Math.round(((v.rating - 3) / 2) * 10);
    if (v.rating >= 4.5) reasons.push(`${v.rating.toFixed(1)} doğrulanmış puan`);
  }
  return { score: Math.max(0, Math.min(100, score)), reasons };
}
