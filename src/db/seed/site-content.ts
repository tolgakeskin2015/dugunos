/** Ana sayfa varsayılan içerikleri. Yönetici panelinden düzenlenir; kod değişikliği gerekmez. */
export const DEFAULT_SITE_CONTENT: Record<string, unknown> = {
  /** İl/ilçe + kategori sayfalarının arama motorlarına açılması için gereken en az doğrulanmış işletme sayısı. */
  "seo.geo": { minFirms: 3 },
  "home.hero": {
    eyebrow: "Yapay zekâ destekli evlilik platformu",
    titleLine1: "Hayalinizdeki Düğün,",
    titleLine2: "Tek Platformda",
    subtitle: "Planlamadan alışverişe, organizasyondan ev kurmaya kadar evliliğe dair her şey DüğünOS'ta.",
    imageUrl: "/images/hero-cift.webp",
    badge: "Evliliğin akıllı hali.",
  },
  "home.categoryTiles": [
    { label: "Gelinlik & Damatlık", slug: "gelinlik-ve-damatlik", image: "/images/kategori/gelinlik.webp", icon: "Shirt" },
    { label: "Kuyumcu", slug: "kuyumcu-ve-taki", image: "/images/kategori/kuyumcu.webp", icon: "Gem" },
    { label: "Çeyiz & Ev Kurma", slug: "ceyiz-ve-ev-tekstili", image: "/images/kategori/ceyiz.webp", icon: "Sofa" },
    { label: "Düğün Salonu", slug: "dugun-mekanlari", image: "/images/kategori/salon.webp", icon: "Landmark" },
    { label: "Organizasyon", slug: "organizasyon-hizmetleri", image: "/images/kategori/organizasyon.webp", icon: "Flower2" },
    { label: "Fotoğraf & Video", slug: "fotograf-ve-video", image: "/images/kategori/fotograf.webp", icon: "Camera" },
    { label: "Balayı", slug: "balayi-ve-seyahat", image: "/images/kategori/balayi.webp", icon: "Plane" },
    { label: "Mobilya", slug: "mobilya-ve-dekorasyon", image: "/images/kategori/mobilya.webp", icon: "Armchair" },
    { label: "Beyaz Eşya", slug: "beyaz-esya-ve-elektronik", image: "/images/kategori/beyaz-esya.webp", icon: "Refrigerator" },
  ],
  "home.features": [
    { icon: "BrainCircuit", title: "Yapay Zekâ Asistanı", text: "Kişisel evlilik planınızı oluşturur.", href: "/cozumler#yapay-zeka", status: "planned" },
    { icon: "Box", title: "3D Düğün Tasarımı", text: "Salonunuzu ve dekorasyonu sanal ortamda tasarlayın.", href: "/cozumler#salon-tasarimi", status: "planned" },
    { icon: "Gavel", title: "Evlilik İhale Merkezi", text: "Tüm ihtiyaçlarınız için en iyi teklifleri alın.", href: "/cozumler#ihale", status: "planned" },
    { icon: "Network", title: "İşletmeler Arası Ticaret", text: "Ortak paketler, avantajlı fiyatlar ve iş birlikleri.", href: "/isletmeler-icin#b2b", status: "planned" },
    { icon: "MonitorSmartphone", title: "İşletme Yönetim OS", text: "Gelinlikten salona, tüm işletmeler için profesyonel yönetim sistemi.", href: "/isletmeler-icin", status: "live" },
  ],
  /** Gerçek sayılar veritabanından hesaplanır; eşik altındaki metrikler gösterilmez. */
  "home.stats": { minBusinesses: 50, minCouples: 100, show: true },
};
