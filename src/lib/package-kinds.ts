/**
 * Kategoriye özel paket türleri. Her işletme türü (balayı acentesi, düğün salonu, gelinlikçi, fotoğrafçı…)
 * kendi alanları, fiyat tablosu ve fotoğraf etiketleriyle paket oluşturur. Sunucu doğrulaması, işletme formu
 * ve herkese açık gösterim aynı tanımı kullanır (sunucu ve istemci ortak; saf modül).
 */

export type FieldType = "text" | "number" | "select" | "multi" | "textarea";
export type KindField = {
  key: string;
  label: string;
  type: FieldType;
  options?: string[];
  placeholder?: string;
  unit?: string;
  hint?: string;
  required?: boolean;
  /** Formda iki sütun kaplasın */
  wide?: boolean;
};
export type KindSection = { title: string; icon: string; fields: KindField[] };
export type PriceColumn = "dates" | "days" | "session";
export type KindList = { key: string; label: string; placeholder: string; icon: string };

export type PackageKind = {
  key: string;
  label: string;
  /** İşletme panelindeki başlık, ör. "Tur ve Balayı Paketleri" */
  panelTitle: string;
  icon: string;
  intro: string;
  namePlaceholder: string;
  descriptionPlaceholder: string;
  sections: KindSection[];
  /** Kartlarda öne çıkan alanlar (en çok 4) */
  highlights: string[];
  pricing: {
    title: string;
    bases: string[];
    columns: PriceColumn[];
    rowPlaceholder: string;
    currencies: boolean;
    hint: string;
  };
  lists: KindList[];
  extras?: { label: string; options: string[] };
  hotels?: boolean;
  itinerary?: boolean;
  /** Kalemli paket (her kalemin kendi tutarı); organizasyon ve genel hizmetlerde */
  itemized?: boolean;
  photoLabels: string[];
  terms: { key: string; label: string; placeholder: string }[];
};

const INCLUDED: KindList = { key: "included", label: "Fiyata dahil olanlar", placeholder: "ör. Havalimanı transferi", icon: "CircleCheck" };
const EXCLUDED: KindList = { key: "excluded", label: "Fiyata dahil olmayanlar", placeholder: "ör. Şehir vergisi", icon: "CircleX" };
const CANCEL = { key: "cancellation", label: "İptal ve iade koşulları", placeholder: "ör. Düğünden 60 gün öncesine kadar kaporanın %50'si iade edilir." };
const PAYMENT = { key: "payment", label: "Ödeme koşulları", placeholder: "ör. Rezervasyonda %30 kapora, kalan tutar etkinlikten 7 gün önce." };
const EVENTS = ["Düğün", "Nişan", "Kına", "Söz", "Nikâh", "Dış çekim"];
const DAYS = ["Her gün", "Hafta içi", "Cuma", "Cumartesi", "Pazar", "Hafta sonu", "Resmî tatil"];
export const PRICE_DAYS = DAYS;
export const PRICE_SESSIONS = ["Gündüz", "Akşam", "Tam gün"];
export const CURRENCIES = { TRY: "₺ TL", EUR: "€ Euro", USD: "$ Dolar" } as const;
export type Currency = keyof typeof CURRENCIES;

export const PACKAGE_KINDS: Record<string, PackageKind> = {
  balayi: {
    key: "balayi",
    label: "Balayı & Tur",
    panelTitle: "Tur ve Balayı Paketleri",
    icon: "Plane",
    intro: "Destinasyon, oteller, gün gün program, dönem fiyatları ve dahil olan hizmetlerle eksiksiz bir balayı paketi hazırlayın.",
    namePlaceholder: "ör. 7 Gece Maldivler Balayı – Su Üstü Villa",
    descriptionPlaceholder: "Paketin öne çıkanları: kime uygun, otelin konumu, balayı çiftlerine özel ayrıcalıklar…",
    sections: [
      {
        title: "Destinasyon ve süre",
        icon: "MapPin",
        fields: [
          { key: "destination", label: "Destinasyon", type: "text", placeholder: "ör. Maldivler / Bodrum / Kapadokya", required: true },
          { key: "region", label: "Bölge", type: "select", options: ["Yurt içi", "Yurt dışı"], required: true },
          { key: "tourType", label: "Paket tipi", type: "select", options: ["Otel konaklamalı", "Rotalı tur", "Villa", "Gemi turu (cruise)", "Uçaklı paket tur", "Kişiye özel rota"] },
          { key: "nights", label: "Gece", type: "number", unit: "gece", required: true },
          { key: "days", label: "Gün", type: "number", unit: "gün" },
          { key: "departure", label: "Kalkış noktası", type: "text", placeholder: "ör. İstanbul (IST)" },
          { key: "transport", label: "Ulaşım", type: "multi", options: ["Uçak", "Otobüs", "Kendi aracınız", "Gemi", "Özel transfer"] },
          { key: "board", label: "Konaklama tipi", type: "select", options: ["Sadece oda", "Oda + kahvaltı", "Yarım pansiyon", "Tam pansiyon", "Her şey dahil", "Ultra her şey dahil"] },
          { key: "visa", label: "Vize", type: "select", options: ["Vize gerekmez", "Vize gerekli", "Kapıda vize", "Vize işlemlerinde destek veriyoruz"] },
          { key: "validity", label: "Paket geçerliliği", type: "text", placeholder: "ör. Mayıs – Ekim 2027" },
        ],
      },
    ],
    highlights: ["destination", "nights", "board", "transport"],
    pricing: { title: "Tarihe göre fiyatlar", bases: ["Kişi başı (2 kişilik odada)", "Çift başı", "Oda başı"], columns: ["dates"], rowPlaceholder: "ör. Erken rezervasyon / Yüksek sezon", currencies: true, hint: "Her dönem için tarih aralığı ve fiyat girin. Çiftler seçtikleri tarihe denk gelen fiyatı görür." },
    lists: [INCLUDED, EXCLUDED],
    extras: { label: "Balayı ayrıcalıkları", options: ["Odada balayı süslemesi", "Şampanya / meyve tabağı", "Romantik akşam yemeği", "Çift masajı", "Oda yükseltmesi", "Geç çıkış", "Erken giriş", "Balayı fotoğraf çekimi", "Tekne turu"] },
    hotels: true,
    itinerary: true,
    photoLabels: ["Tesis", "Otel", "Oda", "Havuz / plaj", "Restoran", "Rota / şehir", "Diğer"],
    terms: [CANCEL, PAYMENT, { key: "notes", label: "Önemli notlar", placeholder: "ör. Pasaportun dönüş tarihinden itibaren 6 ay geçerli olması gerekir." }],
  },
  salon: {
    key: "salon",
    label: "Düğün Salonu & Mekân",
    panelTitle: "Salon ve Mekân Paketleri",
    icon: "Landmark",
    intro: "Seans, gün ve döneme göre kişi başı fiyatlarınızı, menünüzü ve salonda sunulan hizmetleri tek pakette gösterin.",
    namePlaceholder: "ör. Cumartesi Akşam Yemekli Düğün Paketi",
    descriptionPlaceholder: "Paketin kapsamı, salonun öne çıkan özellikleri, kime uygun olduğu…",
    sections: [
      {
        title: "Etkinlik ve kapasite",
        icon: "Users",
        fields: [
          { key: "events", label: "Etkinlik türleri", type: "multi", options: ["Düğün", "Nişan", "Kına", "Söz", "Nikâh", "Kokteyl"], required: true, wide: true },
          { key: "venueType", label: "Mekân alanı", type: "select", options: ["Kapalı", "Açık", "Kapalı + açık"] },
          { key: "minGuests", label: "En az kişi", type: "number", unit: "kişi" },
          { key: "maxGuests", label: "En çok kişi", type: "number", unit: "kişi", required: true },
          { key: "sessions", label: "Seanslar", type: "multi", options: PRICE_SESSIONS },
          { key: "duration", label: "Kullanım süresi", type: "number", unit: "saat" },
          { key: "menuType", label: "İkram tipi", type: "select", options: ["Yemekli", "Kokteyl", "Pasta + içecek", "Sadece salon (ikramsız)"] },
          { key: "alcohol", label: "Alkol", type: "select", options: ["Alkollü servis var", "Alkolsüz", "Dışarıdan getirilebilir"] },
        ],
      },
    ],
    highlights: ["maxGuests", "menuType", "venueType", "sessions"],
    pricing: { title: "Gün, seans ve döneme göre fiyatlar", bases: ["Kişi başı", "Paket fiyatı"], columns: ["days", "session", "dates"], rowPlaceholder: "ör. Hafta içi akşam", currencies: false, hint: "Gün ve seans fiyatlarını ayrı satırlara girin. Tarih aralığı boş bırakılırsa tüm yıl geçerlidir." },
    lists: [{ key: "menu", label: "Menü", placeholder: "ör. Çorba: Mercimek çorbası", icon: "UtensilsCrossed" }, INCLUDED, EXCLUDED],
    extras: { label: "Salon hizmetleri", options: ["Gelin odası", "Vale / otopark", "Nikâh masası", "Dans pisti", "Işık ve ses sistemi", "Sahne ve dekor", "Masa süsleme", "Pasta", "Karşılama ikramı", "Canlı müzik / DJ", "Fotoğraf çekimi", "Havai fişek", "Engelli erişimi"] },
    photoLabels: ["Salon", "Bahçe / teras", "Masa düzeni", "Menü / ikram", "Gelin odası", "Diğer"],
    terms: [PAYMENT, CANCEL, { key: "notes", label: "Notlar", placeholder: "ör. Fiyatlara KDV dahildir. Masa başı en az 8 kişi." }],
  },
  gelinlik: {
    key: "gelinlik",
    label: "Gelinlik & Damatlık",
    panelTitle: "Model ve Ürün Paketleri",
    icon: "Shirt",
    intro: "Modelinizi siluet, kumaş, beden ve satış/kiralama seçenekleriyle; fotoğraflarıyla birlikte yayımlayın.",
    namePlaceholder: "ör. Prenses Kesim Dantel Gelinlik – Kiralama Paketi",
    descriptionPlaceholder: "Modelin öne çıkan detayları, kumaşı, dikim süreci…",
    sections: [
      {
        title: "Model bilgisi",
        icon: "Shirt",
        fields: [
          { key: "productType", label: "Ürün", type: "select", options: ["Gelinlik", "Damatlık", "Nişanlık", "Kınalık", "Abiye", "Nikâh elbisesi"], required: true },
          { key: "offer", label: "Satış / kiralama", type: "select", options: ["Satış", "Kiralama", "Satış ve kiralama", "Kişiye özel dikim"], required: true },
          { key: "silhouette", label: "Siluet / kesim", type: "select", options: ["Prenses", "A kesim", "Balık", "Düz", "Kısa", "Takım (damatlık)", "Slim fit (damatlık)"] },
          { key: "fabric", label: "Kumaş", type: "multi", options: ["Dantel", "Saten", "Tül", "Şifon", "Krep", "Organze", "Yün", "Kadife"] },
          { key: "sizes", label: "Beden aralığı", type: "text", placeholder: "ör. 34 – 46" },
          { key: "color", label: "Renk", type: "text", placeholder: "ör. Kırık beyaz" },
          { key: "fittings", label: "Prova sayısı", type: "number", unit: "prova" },
          { key: "leadTime", label: "Hazırlık / teslim süresi", type: "number", unit: "gün" },
        ],
      },
    ],
    highlights: ["productType", "offer", "silhouette", "sizes"],
    pricing: { title: "Fiyatlar", bases: ["Adet", "Takım"], columns: [], rowPlaceholder: "ör. Satış fiyatı / Kiralama (3 gün)", currencies: false, hint: "Satış ve kiralama fiyatlarını ayrı satırlara girin." },
    lists: [INCLUDED, EXCLUDED],
    extras: { label: "Pakete dahil hizmetler", options: ["Duvak", "Taç / aksesuar", "Tadilat", "Kuru temizleme", "Jüpon / kabarık", "Ücretsiz prova", "Eve teslim", "Gelin buketi", "Kına kıyafeti"] },
    photoLabels: ["Ön", "Arka", "Detay", "Kumaş", "Mankende", "Diğer"],
    terms: [{ key: "rental", label: "Kiralama koşulları", placeholder: "ör. Teslim düğünden 2 gün önce, iade 1 gün sonra. Depozito alınır." }, PAYMENT, CANCEL],
  },
  fotograf: {
    key: "fotograf",
    label: "Fotoğraf & Video",
    panelTitle: "Çekim Paketleri",
    icon: "Camera",
    intro: "Çekim türü, süre, ekip, teslim edilen fotoğraf sayısı ve albüm detaylarıyla çekim paketinizi oluşturun.",
    namePlaceholder: "ör. Düğün + Dış Çekim + Klip Paketi",
    descriptionPlaceholder: "Çekim tarzınız, ekibiniz, teslim süreci…",
    sections: [
      {
        title: "Çekim kapsamı",
        icon: "Camera",
        fields: [
          { key: "shoots", label: "Çekimler", type: "multi", options: ["Düğün", "Nişan", "Kına", "Dış çekim", "Save the date", "Hikâye / klip", "Drone", "Stüdyo"], required: true, wide: true },
          { key: "duration", label: "Çekim süresi", type: "number", unit: "saat" },
          { key: "photographers", label: "Fotoğrafçı", type: "number", unit: "kişi" },
          { key: "videographers", label: "Kameraman", type: "number", unit: "kişi" },
          { key: "photoCount", label: "Teslim edilen fotoğraf", type: "number", unit: "adet", hint: "en az" },
          { key: "edited", label: "Rötuşlu fotoğraf", type: "number", unit: "adet" },
          { key: "video", label: "Video", type: "select", options: ["Video yok", "Klip (3–5 dk)", "Uzun film", "Klip + uzun film"] },
          { key: "album", label: "Albüm", type: "text", placeholder: "ör. 30x30 cm, 30 sayfa" },
          { key: "delivery", label: "Teslim şekli", type: "multi", options: ["Online galeri", "USB", "Albüm", "Kanvas tablo", "Sosyal medya kısa video"] },
          { key: "leadTime", label: "Teslim süresi", type: "number", unit: "gün" },
        ],
      },
    ],
    highlights: ["shoots", "duration", "photoCount", "video"],
    pricing: { title: "Fiyatlar", bases: ["Paket fiyatı", "Saatlik"], columns: ["days", "dates"], rowPlaceholder: "ör. Hafta içi / Hafta sonu", currencies: false, hint: "Hafta içi ve hafta sonu fiyatınız farklıysa ayrı satır girin." },
    lists: [INCLUDED, EXCLUDED],
    photoLabels: ["Örnek çekim", "Dış çekim", "Albüm", "Ekip", "Diğer"],
    terms: [PAYMENT, CANCEL, { key: "notes", label: "Notlar", placeholder: "ör. Şehir dışı çekimlerde yol ve konaklama çifte aittir." }],
  },
  kuafor: {
    key: "kuafor",
    label: "Kuaför & Güzellik",
    panelTitle: "Gelin Paketleri",
    icon: "Sparkles",
    intro: "Gelin saçı, makyaj, prova ve bakım hizmetlerinizi süre ve hizmet yeriyle birlikte paketleyin.",
    namePlaceholder: "ör. Gelin Saçı + Makyaj + Prova Paketi",
    descriptionPlaceholder: "Uzman ekibiniz, kullandığınız ürünler, paketin akışı…",
    sections: [
      {
        title: "Hizmetler",
        icon: "Sparkles",
        fields: [
          { key: "services", label: "Pakete dahil hizmetler", type: "multi", options: ["Gelin saçı", "Gelin makyajı", "Saç provası", "Makyaj provası", "Kına / nişan saçı", "Manikür", "Pedikür", "Cilt bakımı", "Kaş / kirpik", "Damat bakımı"], required: true, wide: true },
          { key: "place", label: "Hizmet yeri", type: "select", options: ["Salonumuzda", "Otel / evde", "Salonda veya yerinde"] },
          { key: "duration", label: "Süre", type: "number", unit: "saat" },
          { key: "companions", label: "Dahil refakatçi", type: "number", unit: "kişi", hint: "anne, nedime…" },
          { key: "brands", label: "Kullanılan ürünler", type: "text", placeholder: "ör. Profesyonel makyaj markaları" },
        ],
      },
    ],
    highlights: ["services", "place", "duration"],
    pricing: { title: "Fiyatlar", bases: ["Paket fiyatı", "Kişi başı"], columns: ["days"], rowPlaceholder: "ör. Hafta içi / Hafta sonu", currencies: false, hint: "Gün farkı varsa ayrı satır girin." },
    lists: [INCLUDED, EXCLUDED],
    photoLabels: ["Gelin saçı", "Makyaj", "Salon", "Öncesi / sonrası", "Diğer"],
    terms: [PAYMENT, CANCEL],
  },
  organizasyon: {
    key: "organizasyon",
    label: "Organizasyon",
    panelTitle: "Organizasyon Paketleri",
    icon: "Flower2",
    intro: "Konsept, süsleme ve hizmet kalemlerini tutarlarıyla birlikte gösterin; çiftler neye ne ödediğini net görsün.",
    namePlaceholder: "ör. Bohem Konsept Kına Organizasyonu",
    descriptionPlaceholder: "Konsept, renkler, kurulum süreci…",
    sections: [
      {
        title: "Organizasyon bilgisi",
        icon: "Flower2",
        fields: [
          { key: "events", label: "Etkinlik türleri", type: "multi", options: [...EVENTS, "Evlilik teklifi", "After party"], required: true, wide: true },
          { key: "concept", label: "Konsept / tema", type: "text", placeholder: "ör. Bohem, rustik, modern" },
          { key: "venue", label: "Mekân", type: "select", options: ["Sizin seçtiğiniz mekân", "Bizim mekânımız", "Her ikisi de olur"] },
          { key: "maxGuests", label: "En çok kişi", type: "number", unit: "kişi" },
          { key: "setupTime", label: "Kurulum süresi", type: "number", unit: "saat" },
        ],
      },
    ],
    highlights: ["events", "concept", "maxGuests"],
    pricing: { title: "Ek fiyat seçenekleri", bases: ["Paket fiyatı", "Kişi başı"], columns: ["days"], rowPlaceholder: "ör. Hafta sonu farkı", currencies: false, hint: "İsteğe bağlı: kalem toplamından farklı bir paket fiyatı veya gün farkı varsa girin." },
    lists: [INCLUDED, EXCLUDED],
    itemized: true,
    photoLabels: ["Süsleme", "Masa düzeni", "Giriş / karşılama", "Sahne", "Diğer"],
    terms: [PAYMENT, CANCEL],
  },
  muzik: {
    key: "muzik",
    label: "Müzik & Eğlence",
    panelTitle: "Müzik ve Eğlence Paketleri",
    icon: "Music",
    intro: "Ekip, süre, repertuvar ve ekipman bilgisiyle müzik paketinizi oluşturun.",
    namePlaceholder: "ör. 5 Kişilik Orkestra + DJ Düğün Paketi",
    descriptionPlaceholder: "Sahne düzeni, tarzınız, program akışı…",
    sections: [
      {
        title: "Ekip ve program",
        icon: "Music",
        fields: [
          { key: "team", label: "Ekip", type: "text", placeholder: "ör. 5 kişilik orkestra + solist", required: true },
          { key: "duration", label: "Süre", type: "number", unit: "saat" },
          { key: "repertoire", label: "Repertuvar", type: "multi", options: ["Türkçe pop", "Yabancı pop", "Oyun havaları", "Halay", "Türk sanat müziği", "Fasıl", "Caz", "Klasik", "Zeybek / yöresel"], wide: true },
          { key: "equipment", label: "Ses ve ışık", type: "select", options: ["Ekipman dahil", "Mekânın sistemi kullanılır", "İsteğe bağlı ek ücretle"] },
          { key: "events", label: "Etkinlik türleri", type: "multi", options: EVENTS.slice(0, 5) },
        ],
      },
    ],
    highlights: ["team", "duration", "equipment"],
    pricing: { title: "Fiyatlar", bases: ["Paket fiyatı", "Saatlik"], columns: ["days"], rowPlaceholder: "ör. Hafta içi / Hafta sonu", currencies: false, hint: "Gün farkı varsa ayrı satır girin." },
    lists: [INCLUDED, EXCLUDED],
    photoLabels: ["Sahne", "Ekip", "Ekipman", "Diğer"],
    terms: [PAYMENT, CANCEL],
  },
  ulasim: {
    key: "ulasim",
    label: "Gelin Arabası & Transfer",
    panelTitle: "Araç ve Transfer Paketleri",
    icon: "Car",
    intro: "Araç modeli, şoför, süre, km ve süsleme bilgisiyle araç paketinizi yayımlayın.",
    namePlaceholder: "ör. Klasik Cabrio Gelin Arabası – 4 Saat",
    descriptionPlaceholder: "Aracın özellikleri, güzergâh, süsleme…",
    sections: [
      {
        title: "Araç bilgisi",
        icon: "Car",
        fields: [
          { key: "vehicle", label: "Araç marka / model", type: "text", placeholder: "ör. 1965 Ford Mustang", required: true },
          { key: "vehicleType", label: "Araç tipi", type: "select", options: ["Klasik", "Lüks sedan", "Cabrio", "Limuzin", "SUV", "Minibüs / VIP", "Otobüs"] },
          { key: "seats", label: "Yolcu kapasitesi", type: "number", unit: "kişi" },
          { key: "duration", label: "Süre", type: "number", unit: "saat" },
          { key: "km", label: "Km sınırı", type: "number", unit: "km" },
          { key: "driver", label: "Şoför", type: "select", options: ["Şoförlü", "Şoförsüz"] },
          { key: "decoration", label: "Süsleme", type: "select", options: ["Süsleme dahil", "Süsleme ek ücretli", "Süslemesiz"] },
        ],
      },
    ],
    highlights: ["vehicle", "duration", "driver", "decoration"],
    pricing: { title: "Fiyatlar", bases: ["Paket fiyatı", "Saatlik"], columns: ["days"], rowPlaceholder: "ör. Hafta sonu", currencies: false, hint: "Gün farkı varsa ayrı satır girin." },
    lists: [INCLUDED, EXCLUDED],
    photoLabels: ["Araç", "İç mekân", "Süsleme", "Diğer"],
    terms: [PAYMENT, CANCEL],
  },
  ikram: {
    key: "ikram",
    label: "Davetiye, Pasta & İkram",
    panelTitle: "Ürün ve İkram Paketleri",
    icon: "Cake",
    intro: "Ürününüzü en az sipariş, adet fiyatı, teslim süresi ve kişiselleştirme seçenekleriyle sunun.",
    namePlaceholder: "ör. Kişiye Özel Lazer Kesim Davetiye – 200 Adet",
    descriptionPlaceholder: "Malzeme, tasarım süreci, numune…",
    sections: [
      {
        title: "Ürün bilgisi",
        icon: "Package",
        fields: [
          { key: "productType", label: "Ürün", type: "select", options: ["Davetiye", "Nikâh şekeri", "Düğün pastası", "Catering / yemek", "Kokteyl ikramı", "Hediyelik"], required: true },
          { key: "minOrder", label: "En az sipariş", type: "number", unit: "adet / kişi" },
          { key: "leadTime", label: "Hazırlık süresi", type: "number", unit: "gün" },
          { key: "custom", label: "Kişiselleştirme", type: "select", options: ["İsim ve tarih baskısı", "Tamamen kişiye özel tasarım", "Hazır tasarım"] },
          { key: "sample", label: "Numune", type: "select", options: ["Numune gönderilir", "Tadım yapılır", "Numune yok"] },
          { key: "delivery", label: "Teslimat", type: "select", options: ["Kargo ile", "Adrese teslim", "Mağazadan teslim", "Etkinlik yerine kurulum"] },
        ],
      },
    ],
    highlights: ["productType", "minOrder", "leadTime"],
    pricing: { title: "Fiyatlar", bases: ["Adet başı", "Kişi başı", "Paket fiyatı"], columns: [], rowPlaceholder: "ör. 100–199 adet / 200 adet ve üzeri", currencies: false, hint: "Adet kademelerine göre farklı fiyatınız varsa ayrı satır girin." },
    lists: [INCLUDED, EXCLUDED],
    photoLabels: ["Ürün", "Detay", "Ambalaj", "Uygulama", "Diğer"],
    terms: [PAYMENT, CANCEL],
  },
  kuyumcu: {
    key: "kuyumcu",
    label: "Kuyumcu & Takı",
    panelTitle: "Takı ve Alyans Paketleri",
    icon: "Gem",
    intro: "Alyans, tektaş ve takı setlerinizi ayar, gram, taş ve gravür bilgisiyle yayımlayın.",
    namePlaceholder: "ör. 14 Ayar Alyans Çifti + Tektaş Seti",
    descriptionPlaceholder: "Modelin detayları, işçilik, sertifika…",
    sections: [
      {
        title: "Ürün bilgisi",
        icon: "Gem",
        fields: [
          { key: "productType", label: "Ürün", type: "select", options: ["Alyans", "Tektaş", "Beştaş", "Söz / nişan yüzüğü", "Takı seti", "Bilezik", "Set (alyans + tektaş)"], required: true },
          { key: "karat", label: "Ayar", type: "select", options: ["8 ayar", "14 ayar", "18 ayar", "22 ayar", "Platin", "Gümüş"] },
          { key: "weight", label: "Gram", type: "text", placeholder: "ör. 4,5 gr (çift)" },
          { key: "stone", label: "Taş", type: "text", placeholder: "ör. 0,30 ct pırlanta, G renk" },
          { key: "engraving", label: "Gravür", type: "select", options: ["Ücretsiz gravür", "Ek ücretli gravür", "Gravür yok"] },
          { key: "certificate", label: "Sertifika", type: "select", options: ["Sertifikalı", "Sertifikasız"] },
        ],
      },
    ],
    highlights: ["productType", "karat", "stone"],
    pricing: { title: "Fiyatlar", bases: ["Adet", "Çift", "Set"], columns: [], rowPlaceholder: "ör. Çift fiyatı", currencies: false, hint: "Altın fiyatına göre değişiyorsa notta belirtin." },
    lists: [INCLUDED, EXCLUDED],
    photoLabels: ["Ürün", "Detay", "Kutu / sertifika", "Diğer"],
    terms: [PAYMENT, { key: "notes", label: "Notlar", placeholder: "ör. Fiyat günlük altın kuruna göre güncellenir." }],
  },
  ev: {
    key: "ev",
    label: "Çeyiz, Mobilya & Ev",
    panelTitle: "Ev Kurma Paketleri",
    icon: "Sofa",
    intro: "Parça listesi, teslimat, kurulum ve garanti bilgisiyle ev kurma paketinizi hazırlayın.",
    namePlaceholder: "ör. Yatak Odası + Yemek Odası Takımı",
    descriptionPlaceholder: "Malzeme, renk seçenekleri, üretim süreci…",
    sections: [
      {
        title: "Ürün bilgisi",
        icon: "Sofa",
        fields: [
          { key: "productGroup", label: "Ürün grubu", type: "text", placeholder: "ör. Yatak odası takımı", required: true },
          { key: "material", label: "Malzeme", type: "text", placeholder: "ör. Masif ceviz" },
          { key: "delivery", label: "Teslimat", type: "select", options: ["Ücretsiz teslimat", "Ek ücretli teslimat", "Mağazadan teslim"] },
          { key: "install", label: "Kurulum", type: "select", options: ["Kurulum dahil", "Kurulum ek ücretli", "Kurulum gerekmez"] },
          { key: "warranty", label: "Garanti", type: "text", placeholder: "ör. 2 yıl" },
          { key: "leadTime", label: "Teslim süresi", type: "number", unit: "gün" },
        ],
      },
    ],
    highlights: ["productGroup", "delivery", "warranty"],
    pricing: { title: "Ek fiyat seçenekleri", bases: ["Paket fiyatı", "Adet"], columns: [], rowPlaceholder: "ör. Renk seçeneği farkı", currencies: false, hint: "İsteğe bağlı." },
    lists: [INCLUDED, EXCLUDED],
    itemized: true,
    photoLabels: ["Ürün", "Detay", "Uygulama", "Diğer"],
    terms: [PAYMENT, CANCEL],
  },
  genel: {
    key: "genel",
    label: "Hizmet paketi",
    panelTitle: "Hizmet Paketleri",
    icon: "Gift",
    intro: "Hizmetlerinizi kalemleri ve tutarlarıyla bir araya getirip hazır paket oluşturun.",
    namePlaceholder: "ör. Hafta içi hizmet paketi",
    descriptionPlaceholder: "Paketin kime uygun olduğu, geçerli olduğu günler, koşullar…",
    sections: [
      {
        title: "Hizmet bilgisi",
        icon: "ListChecks",
        fields: [
          { key: "duration", label: "Süre", type: "text", placeholder: "ör. 3 saat / 2 seans" },
          { key: "place", label: "Hizmet yeri", type: "text", placeholder: "ör. Sizin mekânınızda" },
          { key: "events", label: "Etkinlik türleri", type: "multi", options: EVENTS.slice(0, 5) },
        ],
      },
    ],
    highlights: ["duration", "place", "events"],
    pricing: { title: "Ek fiyat seçenekleri", bases: ["Paket fiyatı", "Kişi başı", "Saatlik"], columns: ["days"], rowPlaceholder: "ör. Hafta sonu farkı", currencies: false, hint: "İsteğe bağlı." },
    lists: [INCLUDED, EXCLUDED],
    itemized: true,
    photoLabels: ["Hizmet", "Detay", "Diğer"],
    terms: [PAYMENT, CANCEL],
  },
};

export type KindKey = keyof typeof PACKAGE_KINDS;
export const KIND_KEYS = Object.keys(PACKAGE_KINDS);

const BY_SLUG: Record<string, string> = {
  balayi: "balayi",
  "villa-ve-otel": "balayi",
  davetiye: "ikram",
  "nikah-sekeri": "ikram",
  "dugun-pastasi": "ikram",
  catering: "ikram",
  "muzik-ve-orkestra": "muzik",
  dj: "muzik",
  "gelin-arabasi": "ulasim",
  "vip-transfer": "ulasim",
};
const BY_MODULE: Record<string, string> = { salon: "salon", gelinlik: "gelinlik", fotograf: "fotograf", balayi: "balayi", kuafor: "kuafor", organizasyon: "organizasyon", kuyumcu: "kuyumcu", ceyiz: "ev", mobilya: "ev" };

/** Kategori (slug + modül anahtarı) için paket türü. */
export function kindForCategory(c: { slug: string; moduleKey?: string | null }): string {
  return BY_SLUG[c.slug] ?? BY_MODULE[c.moduleKey ?? ""] ?? "genel";
}
export const getKind = (k: string | null | undefined): PackageKind => PACKAGE_KINDS[k ?? ""] ?? PACKAGE_KINDS.genel;

// ───────────── Paket ayrıntıları (packages.details) ─────────────

export type PriceRow = { label: string; start?: string; end?: string; days?: string; session?: string; price: number | null; note?: string };
export type Hotel = { name: string; location?: string; stars?: string; nights?: string; room?: string; board?: string };
export type DayPlan = { title: string; text?: string };
export type PackagePhoto = { id: string; label: string };
export type PackageDetails = {
  fields: Record<string, string | string[]>;
  lists: Record<string, string[]>;
  extras: string[];
  hotels: Hotel[];
  itinerary: DayPlan[];
  currency: Currency;
  basis: string;
  prices: PriceRow[];
  terms: Record<string, string>;
  photos: PackagePhoto[];
};

export const EMPTY_DETAILS: PackageDetails = { fields: {}, lists: {}, extras: [], hotels: [], itinerary: [], currency: "TRY", basis: "", prices: [], terms: {}, photos: [] };

export function readDetails(raw: unknown): PackageDetails {
  const d = (raw && typeof raw === "object" ? raw : {}) as Partial<PackageDetails>;
  return { ...EMPTY_DETAILS, ...d, currency: d.currency && d.currency in CURRENCIES ? d.currency : "TRY" };
}

export const MAX_PHOTOS = 12;
export const LIMITS = { listItems: 30, hotels: 8, days: 30, prices: 24, text: 200, longText: 2000 };

/** Bir alanın okunur değeri (birimiyle). Boşsa null. */
export function fieldText(f: KindField, v: string | string[] | undefined): string | null {
  if (v === undefined || v === "" || (Array.isArray(v) && v.length === 0)) return null;
  if (Array.isArray(v)) return v.join(", ");
  return f.unit ? `${v} ${f.unit}` : v;
}

/** En düşük fiyat satırı (başlayan fiyat). */
export function lowestPrice(rows: PriceRow[]): number | null {
  const ps = rows.map((r) => r.price).filter((p): p is number => typeof p === "number" && p > 0);
  return ps.length ? Math.min(...ps) : null;
}

/** Tarih aralığı metni: 2027-05-01 → 1 May 2027 */
export function formatRange(start?: string, end?: string): string | null {
  const f = (x?: string) => (x && /^\d{4}-\d{2}-\d{2}$/.test(x) ? new Date(`${x}T12:00:00Z`).toLocaleDateString("tr-TR", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }) : null);
  const a = f(start);
  const b = f(end);
  if (a && b) return `${a} – ${b}`;
  if (a) return `${a} itibarıyla`;
  if (b) return `${b} tarihine kadar`;
  return null;
}

/** Kuruş/sent cinsinden tutarı para birimiyle yazar. */
export function formatMoney(minor: number, currency: Currency = "TRY") {
  return new Intl.NumberFormat("tr-TR", { style: "currency", currency, maximumFractionDigits: minor % 100 === 0 ? 0 : 2 }).format(minor / 100);
}

/** Bugünün tarihine denk gelen fiyat satırı (tarihli satırlar arasından). */
export function currentPriceRow(rows: PriceRow[], today = new Date().toISOString().slice(0, 10)): PriceRow | null {
  return rows.find((r) => r.price && (r.start || r.end) && (!r.start || r.start <= today) && (!r.end || r.end >= today)) ?? null;
}

/**
 * Paketin gösterilecek fiyatı. Kalemli türlerde (ve türü olmayan eski paketlerde) kalem toplamı; tarih/gün
 * fiyatlı türlerde en düşük fiyat satırı ("başlayan fiyat"). Fiyat yoksa amount null döner.
 */
export function packagePrice(kindKey: string | null, details: PackageDetails, items: { amount: number | null }[]) {
  const kind = getKind(kindKey);
  const fromRows = lowestPrice(details.prices);
  if (!kindKey || kind.itemized) {
    let total = 0;
    let hasUnpriced = false;
    for (const it of items) {
      if (it.amount === null || it.amount === undefined) hasUnpriced = true;
      else total += it.amount;
    }
    if (total > 0) return { amount: total, currency: "TRY" as Currency, basis: details.basis || "Paket fiyatı", from: hasUnpriced };
    if (fromRows) return { amount: fromRows, currency: details.currency, basis: details.basis || kind.pricing.bases[0], from: details.prices.length > 1 };
    return { amount: null, currency: "TRY" as Currency, basis: "", from: false };
  }
  return { amount: fromRows, currency: details.currency, basis: details.basis || kind.pricing.bases[0], from: details.prices.filter((r) => r.price).length > 1 };
}

/** Karttaki öne çıkan bilgiler: tür tanımındaki highlight alanlarından dolu olanlar. */
export function packageHighlights(kindKey: string | null, details: PackageDetails): { label: string; value: string }[] {
  if (!kindKey) return [];
  const kind = getKind(kindKey);
  const all = kind.sections.flatMap((s) => s.fields);
  return kind.highlights
    .map((k) => {
      const f = all.find((x) => x.key === k);
      const v = f ? fieldText(f, details.fields[k]) : null;
      return f && v ? { label: f.label, value: v } : null;
    })
    .filter((x): x is { label: string; value: string } => Boolean(x));
}
