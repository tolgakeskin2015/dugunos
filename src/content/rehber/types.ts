export type Audience = "gelin" | "damat" | "cift";

export type Guide = {
  slug: string;
  /** Sayfadaki H1 başlık */
  title: string;
  /** <title> için; boşsa title kullanılır. ~60 karakter. */
  metaTitle?: string;
  /** Meta açıklama, ~150–160 karakter. */
  description: string;
  audience: Audience;
  /** Hedeflenen ana arama ifadesi ve yakın ifadeler (iç kullanım, sayfada gösterilmez). */
  keywords: string[];
  /** Kart görseli / Open Graph görseli (public altında). */
  image: string;
  /** Yayın ve son içerik güncelleme tarihi (YYYY-AA-GG). */
  published: string;
  updated: string;
  /** Liste kartında ve giriş bölümünde görünen 1–2 cümle. */
  excerpt: string;
  /** Markdown gövde. "## " başlıkları içindekiler tablosunu oluşturur. */
  body: string;
  faq: { q: string; a: string }[];
  /** Yazının sonunda gösterilen ilgili hizmet kategorileri (/kategori/... bağlantıları). */
  services: { label: string; href: string }[];
  /** İlgili rehber slugları (iç bağlantı). */
  related: string[];
  /** Resmî işlemlerde kullanıcıya doğrulama hatırlatması ve kaynaklar. */
  sources?: { label: string; href: string }[];
};

export const AUDIENCES: Record<Audience, { slug: string; label: string; title: string; description: string; intro: string }> = {
  gelin: {
    slug: "gelin",
    label: "Gelin",
    title: "Gelin Rehberi",
    description: "Gelinlik seçimi, gelin saçı ve makyajı, düğün öncesi bakım takvimi, çeyiz listesi ve kına gecesi: gelin adayları için adım adım rehberler.",
    intro: "Gelinlik provasından kına gecesine, çeyiz listesinden düğün sabahına kadar gelin adaylarının en çok merak ettiği konuları sade ve uygulanabilir rehberlerde topladık.",
  },
  damat: {
    slug: "damat",
    label: "Damat",
    title: "Damat Rehberi",
    description: "Kız isteme, evlilik teklifi, damatlık seçimi, damat bohçası ve düğün günü sorumlulukları: damat adayları için pratik rehberler.",
    intro: "Kız istemeye nasıl hazırlanılır, damatlık nasıl seçilir, düğün gününde damadın görevleri neler? Damat adaylarının listesindeki her adım için kısa ve net rehberler.",
  },
  cift: {
    slug: "cift",
    label: "Çift",
    title: "Çiftler İçin Düğün Planlama Rehberi",
    description: "Nikâh için gerekli belgeler, düğün hazırlık listesi, bütçe planlama, salon ve fotoğrafçı seçimi, davetiye ve balayı: çiftlerin birlikte okuyacağı rehberler.",
    intro: "Nikâh başvurusundan bütçeye, salon seçiminden balayına kadar gelin ve damadın birlikte karar vereceği konular. Her rehberin sonunda ücretsiz planlama araçlarımıza geçebilirsiniz.",
  },
};
