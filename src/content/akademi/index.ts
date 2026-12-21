/**
 * DüğünOS Akademi: düğün sektörü işletmeleri için eğitim yazıları.
 * Yazılar kodda tutulur (sürüm kontrolü, statik sayfa, site haritası); yöneticinin panelden eklediği
 * "akademi" bölümündeki yazılar da /akademi altında bunlarla birlikte listelenir.
 *
 * İçerik kuralları: uydurma istatistik, fiyat veya oran yok. Panelde henüz olmayan bir özellikten söz
 * edilirse "henüz yok" / "Faz 2" diye açıkça belirtilir. Hukuki konular genel bilgidir ve resmî kaynağa bağlanır.
 */
import { MUSTERI } from "./musteri";
import { VITRIN } from "./vitrin";
import { YONETIM } from "./yonetim";

export type AcademyCategory = "musteri" | "vitrin" | "yonetim";

export type AcademyArticle = {
  slug: string;
  /** Sayfadaki H1 başlık */
  title: string;
  /** <title> için, ~60 karakter. */
  metaTitle: string;
  /** Meta açıklama, ~150–160 karakter. */
  description: string;
  category: AcademyCategory;
  /** Hedef arama ifadeleri (sayfada gösterilmez, JSON-LD keywords). */
  keywords: string[];
  image: string;
  published: string;
  updated: string;
  excerpt: string;
  /** Markdown gövde; "## " başlıkları içindekiler tablosunu oluşturur. */
  body: string;
  faq: { q: string; a: string }[];
  /** Yazıyla ilgili DüğünOS işletme paneli bölümleri. */
  panel: { label: string; href: string }[];
  /** İlgili akademi yazıları (slug). */
  related: string[];
  sources?: { label: string; href: string }[];
};

export const ACADEMY_CATEGORIES: Record<AcademyCategory, { label: string; description: string }> = {
  musteri: { label: "Müşteri ve teklif", description: "Teklif hazırlama, hızlı yanıt, yorumlar ve çiftlerle iletişim." },
  vitrin: { label: "Profil ve vitrin", description: "Firma profili, fotoğraflar, kampanyalar ve fiyat sunumu." },
  yonetim: { label: "İşletme yönetimi", description: "Takvim, kapora ve sözleşme, KVKK ve düğün günü operasyonu." },
};

export const ACADEMY: AcademyArticle[] = [...MUSTERI, ...VITRIN, ...YONETIM].sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : 0));

export function getAcademyArticle(slug: string) {
  return ACADEMY.find((a) => a.slug === slug) ?? null;
}

export function relatedAcademy(a: AcademyArticle, n = 3) {
  const picked = a.related.map(getAcademyArticle).filter((x): x is AcademyArticle => !!x && x.slug !== a.slug);
  const fill = ACADEMY.filter((x) => x.slug !== a.slug && x.category === a.category && !picked.includes(x));
  return [...picked, ...fill].slice(0, n);
}

export function academyReadingMinutes(a: AcademyArticle) {
  const words = `${a.body} ${a.faq.map((f) => `${f.q} ${f.a}`).join(" ")}`.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
