import { kindForCategory } from "@/lib/package-kinds";

/**
 * İş koluna özel teklif formları. Çiftin talep formu, firmanın gördüğü talep, firmanın teklif formu, çiftin
 * karşılaştırma ekranı, bildirimler ve firmanın kendi müşterisine hazırladığı teklif aynı tanımı kullanır.
 * Yeni iş kolu eklemek için QUOTE_FORMS'a tanım, BY_SLUG'a kategori yazmak yeterlidir; tablo değişmez.
 * Yayındaki bir alanın `key` değeri değiştirilmez: kayıtlı talep ve teklifler o anahtarla okunur. Saf modül.
 */
export type QuoteField = {
  key: string;
  label: string;
  type: "text" | "number" | "select" | "multi" | "date" | "time" | "list";
  options?: string[];
  placeholder?: string;
  unit?: string;
  hint?: string;
  wide?: boolean;
  /** Talep listesinde ve bildirimde tek satırda gösterilir */
  brief?: boolean;
};

export type People = {
  label: string;
  unit: string;
  placeholder: string;
  /** true: düğünün davetli sayısıdır (plandan dolar). false: bu hizmete özgü sayıdır, davetli sayısıyla ilgisi yoktur. */
  guests: boolean;
  initial?: number;
  hint?: string;
};

export type QuoteForm = {
  key: string;
  /** event: düğün/etkinlik günü (plandan dolar). own: seyahat, teslim gibi kendi tarihi. */
  date: { label: string; role: "event" | "own"; noDate: string; hint?: string; /** Özet satırında tarihin önüne yazılır: "Gidiş 10 Haziran 2027" */ short?: string };
  cityLabel: string;
  /** null: bu hizmette kişi sayısı sorulmaz ve gösterilmez */
  people: People | null;
  fields: QuoteField[];
  notesHint: string;
  /** Kabul edilen tekliften açılan rezervasyonun saati */
  slot: { start: string; hours: number };
  bid: {
    fields: QuoteField[];
    included: string;
    excluded: string;
    /** Kalem örnekleri: açıklama, miktar, birim fiyat (yalnızca kutu içi örnek) */
    lines: [string, string, string][];
    quantityLabel: string;
    message: string;
    terms: string;
    /** Müşteri kartındaki teklifte başlık örneği */
    title: string;
  };
};

const t = (key: string, label: string, placeholder?: string, x: Partial<QuoteField> = {}): QuoteField => ({ key, label, type: "text", placeholder, ...x });
const n = (key: string, label: string, unit?: string, x: Partial<QuoteField> = {}): QuoteField => ({ key, label, type: "number", unit, ...x });
const sel = (key: string, label: string, options: string[], x: Partial<QuoteField> = {}): QuoteField => ({ key, label, type: "select", options, ...x });
const multi = (key: string, label: string, options: string[], x: Partial<QuoteField> = {}): QuoteField => ({ key, label, type: "multi", options, wide: true, ...x });

const B = { brief: true };
const GUESTS: People = { label: "Davetli sayısı", unit: "davetli", placeholder: "ör. 250", guests: true };
const EVENT = { label: "Düğün / etkinlik tarihi", role: "event", noDate: "Tarih belirsiz" } as const;
const DELIVERY = { label: "Ne zaman elinizde olsun?", role: "own", noDate: "Teslim tarihi belirsiz", short: "Teslim" } as const;
const EVENTS = ["Düğün", "Nişan", "Kına", "Söz", "Nikâh"];
const EVENING = { start: "18:00", hours: 6 };
const DAYTIME = { start: "10:00", hours: 8 };
const VENUE_CITY = "Düğünün yapılacağı il";
const HOME_CITY = "Teslimat ili";
const TERMS = "ör. Onayda %30 kapora, kalan tutar etkinlikten 7 gün önce.";
const ORDER_TERMS = "ör. Siparişte %50 ön ödeme, kalanı teslimde.";

export const QUOTE_FORMS: Record<string, QuoteForm> = {
  salon: {
    key: "salon",
    date: EVENT,
    cityLabel: VENUE_CITY,
    people: GUESTS,
    fields: [
      sel("etkinlik", "Etkinlik", [...EVENTS, "Kokteyl / davet"], B),
      sel("seans", "Saat", ["Gündüz", "Akşam", "Fark etmez"], B),
      sel("ikram", "İkram", ["Yemekli", "Kokteyl", "Pasta ve içecek", "Sadece salon", "Kararsızız"], B),
      sel("alan", "Mekân tercihi", ["Kapalı", "Açık", "Kapalı ve açık", "Fark etmez"]),
      multi("istek", "Salondan beklediğiniz hizmetler", ["Masa süsleme", "Pasta", "Müzik / DJ", "Fotoğraf çekimi", "Gelin odası", "Otopark / vale", "Nikâh masası", "Alkollü servis"]),
    ],
    notesHint: "Menü, süsleme, akış ve özel istekleriniz…",
    slot: EVENING,
    bid: {
      fields: [
        t("alan", "Salon / alan", "ör. Kristal Salon", B),
        sel("seans", "Seans", ["Gündüz", "Akşam", "Tam gün"], B),
        n("sure", "Kullanım süresi", "saat"),
        sel("ikram", "İkram", ["Yemekli", "Kokteyl", "Pasta ve içecek", "Sadece salon"], B),
        n("enAz", "En az davetli", "kişi", { hint: "garanti sayı" }),
        sel("alkol", "Alkol", ["Alkollü servis dahil", "Ek ücretle", "Alkolsüz"]),
        { key: "menu", label: "Menü", type: "list", placeholder: "Mercimek çorbası\nEt sote ve pilav\nBaklava", hint: "her satıra bir kalem", wide: true },
      ],
      included: "Masa süsleme\nGelin odası\nNikâh masası",
      excluded: "Canlı müzik\nPasta",
      lines: [["Kişi başı yemek menüsü", "250", "900"], ["Salon süsleme", "1", "25.000"]],
      quantityLabel: "Kişi / adet",
      message: "ör. Tarihiniz akşam seansında müsait. Sizi menü tadımına bekleriz.",
      terms: TERMS,
      title: "ör. Akşam düğünü, yemekli paket",
    },
  },
  balayi: {
    key: "balayi",
    date: { label: "Gidiş tarihi", role: "own", noDate: "Gidiş tarihi belirsiz", short: "Gidiş" },
    cityLabel: "Yaşadığınız il",
    people: { label: "Yolcu sayısı", unit: "yolcu", placeholder: "2", guests: false, initial: 2 },
    fields: [
      t("destinasyon", "Nereye gitmek istiyorsunuz?", "ör. Maldivler, Bodrum, kararsızız", B),
      n("gece", "Kaç gece?", "gece", { ...B, placeholder: "ör. 7" }),
      sel("bolge", "Yurt içi / yurt dışı", ["Yurt içi", "Yurt dışı", "Fark etmez"]),
      t("kalkis", "Nereden yola çıkacaksınız?", "ör. İstanbul"),
      sel("ulasim", "Ulaşım", ["Uçak dahil olsun", "Kendi aracımızla", "Yalnızca konaklama", "Fark etmez"]),
      sel("otel", "Otel tercihi", ["3 yıldız", "4 yıldız", "5 yıldız", "Butik otel", "Villa", "Fark etmez"]),
      sel("pansiyon", "Yeme içme", ["Sadece oda", "Oda + kahvaltı", "Yarım pansiyon", "Tam pansiyon", "Her şey dahil", "Fark etmez"]),
      sel("pasaport", "Pasaport / vize durumu", ["Pasaportumuz hazır", "Pasaport çıkaracağız", "Vizemiz var", "Yurt içi, gerekmiyor"]),
    ],
    notesHint: "Deniz, kültür veya macera; oda tercihi, görmek istediğiniz yerler…",
    slot: { start: "09:00", hours: 9 },
    bid: {
      fields: [
        t("destinasyon", "Destinasyon", "ör. Maldivler, Güney Male", B),
        t("otel", "Otel", "ör. 5 yıldızlı, su üstü villa oda", { ...B, hint: "ad, yıldız ve oda tipi" }),
        { key: "gidis", label: "Gidiş", type: "date" },
        { key: "donus", label: "Dönüş", type: "date" },
        n("gece", "Konaklama", "gece", B),
        sel("pansiyon", "Yeme içme", ["Sadece oda", "Oda + kahvaltı", "Yarım pansiyon", "Tam pansiyon", "Her şey dahil", "Ultra her şey dahil"], B),
        sel("ulasim", "Uçuş / ulaşım", ["Gidiş dönüş uçak dahil", "Uçak hariç", "Otobüs dahil", "Kendi aracınızla"]),
        t("ucus", "Uçuş ve bagaj bilgisi", "ör. İstanbul çıkışlı aktarmasız, 20 kg bagaj"),
        sel("transfer", "Havalimanı transferi", ["Dahil", "Ek ücretle", "Yok"]),
        sel("vize", "Vize", ["Vize gerekmiyor", "Vize ücreti dahil", "Vize ücreti hariç", "Kapıda vize"]),
        sel("sigorta", "Seyahat sigortası", ["Dahil", "Hariç"]),
        t("doviz", "Döviz karşılığı", "ör. 2.400 €, ödeme günü kuruyla", { hint: "fiyat dövize bağlıysa" }),
      ],
      included: "Havalimanı transferi\nOdada balayı süslemesi\nBir akşam romantik yemek",
      excluded: "Şehir vergisi\nKişisel harcamalar",
      lines: [["Kişi başı balayı paketi", "2", "45.000"], ["Seyahat sigortası", "2", "750"]],
      quantityLabel: "Yolcu / adet",
      message: "ör. Tarihleriniz için otelde yer var. İki farklı oda seçeneğini de sunabiliriz.",
      terms: "ör. Rezervasyonda %30 ön ödeme, kalanı gidişten 30 gün önce. 30 güne kadar ücretsiz iptal.",
      title: "ör. Maldivler 7 gece, su üstü villa",
    },
  },
  villa: {
    key: "villa",
    date: { label: "Giriş tarihi", role: "own", noDate: "Giriş tarihi belirsiz", short: "Giriş" },
    cityLabel: "Konaklama ili",
    people: { label: "Konaklayacak kişi", unit: "kişi", placeholder: "2", guests: false, initial: 2 },
    fields: [
      n("gece", "Kaç gece?", "gece", { ...B, placeholder: "ör. 5" }),
      sel("tur", "Konaklama türü", ["Villa", "Otel", "Butik otel", "Bungalov", "Fark etmez"], B),
      n("oda", "Oda sayısı", "oda"),
      sel("pansiyon", "Yeme içme", ["Sadece oda", "Oda + kahvaltı", "Yarım pansiyon", "Her şey dahil", "Fark etmez"]),
      multi("istek", "Aradığınız özellikler", ["Özel havuz", "Korunaklı bahçe", "Deniz manzarası", "Denize yakın", "Jakuzi", "Balayı süslemesi", "Evcil hayvan kabulü"]),
    ],
    notesHint: "Bölge, manzara ve özel istekleriniz…",
    slot: { start: "14:00", hours: 8 },
    bid: {
      fields: [
        t("tesis", "Tesis", "ör. Kalkan'da özel havuzlu villa", B),
        { key: "gidis", label: "Giriş", type: "date" },
        { key: "donus", label: "Çıkış", type: "date" },
        n("gece", "Konaklama", "gece", B),
        n("oda", "Oda sayısı", "oda"),
        sel("pansiyon", "Yeme içme", ["Sadece oda", "Oda + kahvaltı", "Yarım pansiyon", "Tam pansiyon", "Her şey dahil"], B),
        t("depozito", "Hasar depozitosu", "ör. 5.000 ₺, çıkışta iade"),
      ],
      included: "Elektrik ve su\nHavuz bakımı\nGiriş temizliği",
      excluded: "Ara temizlik\nTransfer",
      lines: [["Gecelik konaklama", "5", "12.000"], ["Temizlik ücreti", "1", "2.000"]],
      quantityLabel: "Gece / adet",
      message: "ör. İstediğiniz tarihlerde müsaitiz. Giriş 16.00, çıkış 10.00.",
      terms: "ör. Rezervasyonda %30 ön ödeme, kalanı girişte.",
      title: "ör. Kalkan villa, 5 gece",
    },
  },
  gelinlik: {
    key: "gelinlik",
    date: { label: "Kıyafeti giyeceğiniz tarih", role: "event", noDate: "Giyim tarihi belirsiz" },
    cityLabel: "Prova yapabileceğiniz il",
    people: null,
    fields: [
      sel("urun", "Ne arıyorsunuz?", ["Gelinlik", "Nişanlık", "Kınalık", "Nikâh elbisesi", "Abiye"], B),
      sel("islem", "Kiralık mı, satılık mı?", ["Kiralama", "Satın alma", "Kişiye özel dikim", "Kararsızız"], B),
      sel("beden", "Beden", ["32", "34", "36", "38", "40", "42", "44", "46", "48", "50+"], B),
      t("boy", "Boy", "ör. 168 cm, 8 cm topuk"),
      sel("kesim", "Kesim", ["Prenses", "A kesim", "Balık", "Düz", "Kısa", "Helen", "Kararsızız"]),
      t("renk", "Renk", "ör. Kırık beyaz"),
      multi("istek", "Birlikte istedikleriniz", ["Duvak", "Taç / aksesuar", "Ayakkabı", "Tesettür model", "Dantel", "Uzun kol", "Kuyruklu"]),
    ],
    notesHint: "Beğendiğiniz modeller, kumaş, yaka ve kol tercihi…",
    slot: DAYTIME,
    bid: {
      fields: [
        t("model", "Model", "ör. Prenses kesim, Fransız dantel", B),
        sel("islem", "İşlem", ["Kiralama", "Satış", "Kişiye özel dikim"], B),
        t("beden", "Beden", "ör. 38, kişiye göre tadilat"),
        n("prova", "Prova sayısı", "prova", B),
        { key: "teslim", label: "Teslim tarihi", type: "date" },
        t("iade", "Kiralama süresi ve iade", "ör. 3 gün, düğünden 1 gün sonra iade"),
        t("depozito", "Depozito", "ör. 5.000 ₺, iadede geri ödenir"),
      ],
      included: "Duvak ve taç\nTadilat\nKuru temizleme",
      excluded: "Ayakkabı\nGelin buketi",
      lines: [["Gelinlik kiralama", "1", "35.000"], ["Duvak ve taç", "1", "4.000"]],
      quantityLabel: "Adet",
      message: "ör. Tarif ettiğiniz kesimde üç modelimiz var, ücretsiz provaya bekleriz.",
      terms: "ör. Siparişte %40 kapora, kalanı teslimde.",
      title: "ör. Prenses model kiralama",
    },
  },
  damatlik: {
    key: "damatlik",
    date: { label: "Kıyafeti giyeceğiniz tarih", role: "event", noDate: "Giyim tarihi belirsiz" },
    cityLabel: "Prova yapabileceğiniz il",
    people: null,
    fields: [
      sel("urun", "Ne arıyorsunuz?", ["Damatlık takım", "Smokin", "Yelekli takım", "Kına / nişan takımı"], B),
      sel("islem", "Kiralık mı, satılık mı?", ["Kiralama", "Satın alma", "Kişiye özel dikim", "Kararsızız"], B),
      t("beden", "Beden", "ör. 50", B),
      t("boy", "Boy ve kilo", "ör. 180 cm, 78 kg"),
      sel("kesim", "Kesim", ["Slim fit", "Klasik", "Kruvaze", "Kararsızız"]),
      t("renk", "Renk", "ör. Lacivert"),
      multi("istek", "Birlikte istedikleriniz", ["Gömlek", "Kravat / papyon", "Ayakkabı", "Kemer", "Kol düğmesi", "Yaka çiçeği"]),
    ],
    notesHint: "Beğendiğiniz modeller ve varsa gelinliğin tonu…",
    slot: DAYTIME,
    bid: {
      fields: [
        t("model", "Model", "ör. Slim fit yelekli smokin", B),
        sel("islem", "İşlem", ["Kiralama", "Satış", "Kişiye özel dikim"], B),
        t("beden", "Beden", "ör. 50, 6 drop"),
        n("prova", "Prova sayısı", "prova", B),
        { key: "teslim", label: "Teslim tarihi", type: "date" },
        t("iade", "Kiralama süresi ve iade", "ör. 3 gün"),
        t("depozito", "Depozito", "ör. 3.000 ₺, iadede geri ödenir"),
      ],
      included: "Gömlek ve papyon\nTadilat",
      excluded: "Ayakkabı",
      lines: [["Damatlık takım", "1", "18.000"], ["Gömlek ve papyon", "1", "2.500"]],
      quantityLabel: "Adet",
      message: "ör. İstediğiniz renkte iki modelimiz hazır, provaya bekleriz.",
      terms: "ör. Siparişte %40 kapora, kalanı teslimde.",
      title: "ör. Yelekli damatlık takım",
    },
  },
  fotograf: {
    key: "fotograf",
    date: { ...EVENT, label: "Çekim tarihi", noDate: "Çekim tarihi belirsiz" },
    cityLabel: "Çekimin yapılacağı il",
    people: null,
    fields: [
      multi("cekim", "Hangi çekimler?", ["Düğün", "Nişan", "Kına", "Nikâh", "Dış çekim", "Save the date", "Stüdyo"], B),
      sel("hizmet", "Fotoğraf / video", ["Yalnızca fotoğraf", "Yalnızca video", "Fotoğraf ve video"], B),
      n("sure", "Çekim süresi", "saat", { placeholder: "ör. 6" }),
      t("yer", "Çekim yeri", "ör. Düğün salonu ve sahil"),
      sel("album", "Albüm", ["Albüm istiyoruz", "Yalnızca dijital teslim", "Kararsızız"]),
      multi("istek", "Ek istekler", ["Drone", "Klip", "Aile albümü", "Kanvas tablo", "Aynı gün paylaşım videosu"]),
    ],
    notesHint: "Sevdiğiniz çekim tarzı, mutlaka çekilmesini istediğiniz anlar…",
    slot: { start: "14:00", hours: 8 },
    bid: {
      fields: [
        t("ekip", "Ekip", "ör. 2 fotoğrafçı, 1 kameraman", B),
        n("sure", "Çekim süresi", "saat", B),
        n("fotograf", "Teslim edilen fotoğraf", "adet", B),
        n("rotus", "Rötuşlu fotoğraf", "adet"),
        t("album", "Albüm", "ör. 30×80 cm panoramik, 20 sayfa"),
        t("video", "Video", "ör. 5 dakikalık klip ve tam kayıt"),
        sel("drone", "Drone çekimi", ["Dahil", "Ek ücretle", "Yok"]),
        n("teslim", "Teslim süresi", "gün"),
      ],
      included: "Dış çekim\nOnline galeri\n2 aile albümü",
      excluded: "Şehir dışı yol ve konaklama",
      lines: [["Düğün hikâyesi ve dış çekim", "1", "35.000"], ["Panoramik albüm", "1", "6.000"]],
      quantityLabel: "Adet",
      message: "ör. Tarihiniz ekibimiz için uygun. Benzer çekimlerimizi profilimizde görebilirsiniz.",
      terms: "ör. %30 kapora, kalanı çekim günü.",
      title: "ör. Düğün, dış çekim ve klip",
    },
  },
  kuafor: {
    key: "kuafor",
    date: { ...EVENT, label: "Hizmet tarihi" },
    cityLabel: "Hizmeti alacağınız il",
    people: { label: "Hizmet alacak kişi", unit: "kişi", placeholder: "1", guests: false, initial: 1, hint: "gelin ve yakınları" },
    fields: [
      multi("hizmet", "Hangi hizmetler?", ["Gelin saçı", "Gelin makyajı", "Nişan / kına saçı", "Damat bakımı", "Manikür / pedikür", "Cilt bakımı", "Yakınların saç ve makyajı"], B),
      { key: "saat", label: "Hazır olmanız gereken saat", type: "time", brief: true },
      sel("yer", "Nerede?", ["Salonda", "Evde / otelde", "Fark etmez"]),
      sel("prova", "Prova", ["Prova istiyoruz", "Gerekmiyor"]),
      t("sac", "Saç uzunluğu ve rengi", "ör. Omuz hizası, kumral"),
      t("alerji", "Alerji / hassasiyet", "varsa yazın"),
    ],
    notesHint: "İstediğiniz saç ve makyaj tarzı, duvak veya taç…",
    slot: { start: "09:00", hours: 5 },
    bid: {
      fields: [
        multi("hizmet", "Teklife dahil hizmetler", ["Gelin saçı", "Gelin makyajı", "Saç provası", "Makyaj provası", "Manikür", "Pedikür", "Cilt bakımı", "Kirpik", "Damat bakımı"], B),
        sel("yer", "Hizmet yeri", ["Salonumuzda", "Ev / otelde"], B),
        { key: "saat", label: "Başlangıç saati", type: "time" },
        n("yakin", "Dahil yakın sayısı", "kişi"),
        n("prova", "Prova sayısı", "prova", B),
        t("uzman", "Hizmeti verecek kişi", "ör. Kurucu makyözümüz"),
      ],
      included: "Kirpik\nTaç ve duvak takma",
      excluded: "Saç kaynağı",
      lines: [["Gelin saçı ve makyajı", "1", "12.000"], ["Yakınlar için saç ve makyaj", "3", "2.500"]],
      quantityLabel: "Kişi / adet",
      message: "ör. O sabah için yerimiz var. Provayı düğünden iki hafta önce yapabiliriz.",
      terms: "ör. Randevu için 2.000 ₺ kapora, kalanı hizmet günü.",
      title: "ör. Gelin saçı, makyaj ve prova",
    },
  },
  bakim: {
    key: "bakim",
    date: { ...EVENT, hint: "bakım planı buna göre yapılır" },
    cityLabel: "Hizmeti alacağınız il",
    people: { label: "Hizmet alacak kişi", unit: "kişi", placeholder: "1", guests: false, initial: 1 },
    fields: [
      multi("hizmet", "Hangi hizmetler?", ["Cilt bakımı", "Lazer epilasyon", "Bölgesel incelme", "Kaş / kirpik", "Tırnak", "Masaj", "Damat bakımı"], B),
      t("bolge", "Bölge / ihtiyaç", "ör. Yüz ve boyun"),
      t("alerji", "Alerji / hassasiyet", "varsa yazın"),
    ],
    notesHint: "Beklentiniz ve size uygun günler…",
    slot: DAYTIME,
    bid: {
      fields: [t("program", "Program", "ör. Gelin cilt bakım programı", B), n("seans", "Seans sayısı", "seans", B), n("dakika", "Seans süresi", "dakika"), t("aralik", "Seans aralığı", "ör. 15 günde bir")],
      included: "Ücretsiz ön görüşme",
      excluded: "Evde kullanım ürünleri",
      lines: [["Cilt bakımı seansı", "4", "1.500"]],
      quantityLabel: "Seans / adet",
      message: "ör. Düğün tarihinize kadar dört seanslık bir program öneriyoruz.",
      terms: "ör. İlk seansta %50, kalanı ikinci seansta.",
      title: "ör. Gelin bakım programı, 4 seans",
    },
  },
  organizasyon: {
    key: "organizasyon",
    date: EVENT,
    cityLabel: VENUE_CITY,
    people: GUESTS,
    fields: [
      sel("etkinlik", "Etkinlik", [...EVENTS, "Evlilik teklifi"], B),
      t("konsept", "Konsept / renkler", "ör. Bohem, pudra ve krem", B),
      t("yer", "Etkinlik yeri", "ör. Ev, bahçe veya salon adı"),
      sel("alan", "Alan", ["Kapalı", "Açık", "Belli değil"]),
      n("masa", "Masa sayısı", "masa"),
      { key: "saat", label: "Başlama saati", type: "time" },
      multi("istek", "İstediğiniz hizmetler", ["Masa süsleme", "Nikâh masası", "Gelin yolu", "Fotoğraf köşesi", "Taht / kına köşesi", "Çiçek", "Ses ve ışık", "Müzik / DJ", "İkram", "Karşılama ekibi"]),
    ],
    notesHint: "Hayalinizdeki süsleme, kapı ölçüsü veya merdiven gibi kurulum koşulları…",
    slot: EVENING,
    bid: {
      fields: [
        t("konsept", "Konsept", "ör. Bohem kına köşesi", B),
        t("ekip", "Kurulum ekibi", "ör. 4 kişi"),
        { key: "kurulum", label: "Kurulum başlangıcı", type: "time" },
        sel("cicek", "Çiçek", ["Canlı çiçek", "Yapay çiçek", "Canlı ve yapay", "Çiçek yok"], B),
        sel("nakliye", "Nakliye ve söküm", ["Dahil", "Ek ücretle"], B),
      ],
      included: "Kurulum ve söküm\n20 masa süsleme\nKarşılama panosu",
      excluded: "Sandalye kirası",
      lines: [["Sahne ve nikâh masası süsleme", "1", "20.000"], ["Masa süsleme", "20", "750"]],
      quantityLabel: "Adet",
      message: "ör. Tarihiniz ekibimiz için uygun. Mekânı görüp konsept çizimini paylaşabiliriz.",
      terms: TERMS,
      title: "ör. Bohem kına organizasyonu",
    },
  },
  cicek: {
    key: "cicek",
    date: EVENT,
    cityLabel: "Teslim ili",
    people: null,
    fields: [
      multi("urun", "Ne istiyorsunuz?", ["Gelin buketi", "Yaka çiçeği", "Nedime buketi", "Masa çiçeği", "Araba süslemesi", "Nikâh masası", "Söz / isteme çiçeği", "Mekân süsleme"], B),
      sel("tur", "Çiçek türü", ["Canlı", "Yapay", "Fark etmez"], B),
      t("renk", "Renk ve çiçek", "ör. Beyaz şakayık ve gül"),
      n("masa", "Masa sayısı", "masa"),
      t("yer", "Teslim yeri", "ör. Gelin evi veya salon"),
      { key: "saat", label: "Teslim saati", type: "time" },
    ],
    notesHint: "Beğendiğiniz modeller ve özel istekleriniz…",
    slot: DAYTIME,
    bid: {
      fields: [t("cicek", "Kullanılacak çiçekler", "ör. Şakayık, gül, okaliptüs", B), sel("tur", "Tür", ["Canlı", "Yapay", "Canlı ve yapay"], B), sel("teslimat", "Teslimat", ["Adrese teslim dahil", "Ek ücretle", "Mağazadan teslim"], B)],
      included: "Adrese teslim\nDamat yaka çiçeği",
      excluded: "Vazo",
      lines: [["Gelin buketi", "1", "3.500"], ["Masa çiçeği", "20", "450"]],
      quantityLabel: "Adet",
      message: "ör. İstediğiniz çiçekler düğün mevsiminizde bulunuyor.",
      terms: ORDER_TERMS,
      title: "ör. Buket ve masa çiçekleri",
    },
  },
  sesisik: {
    key: "sesisik",
    date: EVENT,
    cityLabel: VENUE_CITY,
    people: GUESTS,
    fields: [
      sel("etkinlik", "Etkinlik", EVENTS, B),
      t("yer", "Mekân", "ör. Kır bahçesi, 600 m²", B),
      sel("alan", "Alan", ["Kapalı", "Açık"]),
      multi("istek", "İstediğiniz ekipman", ["Ses sistemi", "Işık sistemi", "Sahne", "LED ekran", "Truss", "Sis / kar makinesi", "Jeneratör", "Mikrofon"]),
      { key: "saat", label: "Başlama saati", type: "time" },
    ],
    notesHint: "Canlı müzik veya DJ olup olmadığı, elektrik durumu…",
    slot: EVENING,
    bid: {
      fields: [t("sistem", "Kurulacak sistem", "ör. 4 kW ses, 8 robot ışık", B), n("sure", "Süre", "saat", B), sel("teknisyen", "Teknisyen", ["Etkinlik boyunca dahil", "Yalnızca kurulum"], B), sel("nakliye", "Nakliye ve söküm", ["Dahil", "Ek ücretle"])],
      included: "Kurulum ve söküm\n2 kablosuz mikrofon",
      excluded: "Jeneratör",
      lines: [["Ses sistemi", "1", "12.000"], ["Işık sistemi", "1", "8.000"]],
      quantityLabel: "Adet",
      message: "ör. Mekânınıza uygun sistemi keşiften sonra kesinleştiririz.",
      terms: TERMS,
      title: "ör. Ses ve ışık paketi",
    },
  },
  muzik: {
    key: "muzik",
    date: EVENT,
    cityLabel: VENUE_CITY,
    people: { ...GUESTS, hint: "ses sistemi için" },
    fields: [
      sel("etkinlik", "Etkinlik", EVENTS, B),
      multi("ekip", "Ne arıyorsunuz?", ["DJ", "Canlı orkestra", "Solist", "Fasıl", "Davul zurna", "Bando", "Akustik grup", "Sunucu"], B),
      n("sure", "Program süresi", "saat", { placeholder: "ör. 4" }),
      { key: "saat", label: "Başlama saati", type: "time" },
      multi("tarz", "Müzik tarzı", ["Türkçe pop", "Yabancı pop", "Oyun havaları", "Halay", "Türk sanat müziği", "Zeybek / yöresel", "Caz"]),
      sel("ses", "Ses ve ışık sistemi", ["Mekânda var", "Sizden bekliyoruz", "Bilmiyoruz"]),
    ],
    notesHint: "İlk dans şarkısı, yöresel istekler, programın akışı…",
    slot: EVENING,
    bid: {
      fields: [t("ekip", "Ekip", "ör. 5 kişilik orkestra ve solist", B), n("sure", "Program süresi", "saat", B), sel("ses", "Ses ve ışık", ["Dahil", "Mekânın sistemi kullanılır", "Ek ücretle"], B), t("ekSure", "Ek saat ücreti", "ör. 3.000 ₺"), sel("yol", "Yol ve konaklama", ["Dahil", "Ek ücretle", "Gerekmiyor"])],
      included: "Ses ve ışık sistemi\nİlk dans provası",
      excluded: "Şehir dışı yol",
      lines: [["4 saatlik canlı müzik programı", "1", "30.000"], ["Ses ve ışık sistemi", "1", "8.000"]],
      quantityLabel: "Adet",
      message: "ör. O akşam boşuz. Şarkı listesini birlikte hazırlarız.",
      terms: TERMS,
      title: "ör. Orkestra ve DJ, 4 saat",
    },
  },
  ulasim: {
    key: "ulasim",
    date: EVENT,
    cityLabel: "Aracın kullanılacağı il",
    people: null,
    fields: [
      sel("arac", "Araç tipi", ["Klasik", "Lüks sedan", "Cabrio", "Limuzin", "SUV", "Fark etmez"], B),
      { key: "saat", label: "Alınış saati", type: "time", brief: true },
      n("sure", "Kaç saat lazım?", "saat", { ...B, placeholder: "ör. 5" }),
      t("nereden", "Nereden", "ör. Kadıköy, gelin evi"),
      t("nereye", "Nereye", "ör. Beykoz, düğün salonu"),
      sel("sofor", "Şoför", ["Şoförlü", "Şoförsüz", "Fark etmez"]),
      sel("susleme", "Süsleme", ["Süslemeli", "Süslemesiz", "Kararsızız"]),
    ],
    notesHint: "Kuaför, çekim yeri gibi ara duraklar…",
    slot: { start: "13:00", hours: 6 },
    bid: {
      fields: [t("arac", "Araç", "ör. 1965 Ford Mustang, beyaz", B), n("sure", "Süre", "saat", B), n("km", "Km sınırı", "km"), sel("sofor", "Şoför", ["Dahil", "Şoförsüz"], B), sel("susleme", "Süsleme", ["Dahil", "Ek ücretle", "Yok"], B), t("ekSaat", "Ek saat ücreti", "ör. 1.500 ₺")],
      included: "Şoför\nYakıt\nÇiçek süsleme",
      excluded: "Köprü ve otoyol ücretleri",
      lines: [["Gelin arabası, 5 saat", "1", "10.000"], ["Süsleme", "1", "1.500"]],
      quantityLabel: "Adet",
      message: "ör. Aracımız o gün müsait. Gelin evinden 14.00'te alabiliriz.",
      terms: "ör. 2.000 ₺ kapora, kalanı düğün günü.",
      title: "ör. Klasik gelin arabası, 5 saat",
    },
  },
  transfer: {
    key: "transfer",
    date: { label: "Transfer tarihi", role: "event", noDate: "Transfer tarihi belirsiz" },
    cityLabel: "Transferin yapılacağı il",
    people: { label: "Yolcu sayısı", unit: "yolcu", placeholder: "ör. 12", guests: false },
    fields: [
      { key: "saat", label: "Alınış saati", type: "time", brief: true },
      t("nereden", "Nereden", "ör. İstanbul Havalimanı", B),
      t("nereye", "Nereye", "ör. Beykoz, düğün salonu", B),
      sel("yon", "Yön", ["Tek yön", "Gidiş dönüş", "Tüm gün kullanım"]),
      sel("arac", "Araç", ["VIP minibüs", "Sedan", "Midibüs", "Otobüs", "Fark etmez"]),
    ],
    notesHint: "Bagaj, ara durak, çocuk koltuğu…",
    slot: { start: "13:00", hours: 6 },
    bid: {
      fields: [t("arac", "Araç", "ör. Mercedes Vito VIP", B), n("kapasite", "Yolcu kapasitesi", "kişi", B), n("adet", "Araç sayısı", "araç"), sel("yon", "Yön", ["Tek yön", "Gidiş dönüş", "Tüm gün"], B), t("bekleme", "Bekleme", "ör. 1 saat ücretsiz")],
      included: "Şoför\nYakıt\nOtoyol ücretleri",
      excluded: "Ek bekleme",
      lines: [["VIP transfer, gidiş dönüş", "1", "6.000"]],
      quantityLabel: "Araç / sefer",
      message: "ör. Belirttiğiniz saatte aracımız hazır olur.",
      terms: "ör. %30 kapora, kalanı transfer günü.",
      title: "ör. Misafir transferi, gidiş dönüş",
    },
  },
  davetiye: {
    key: "davetiye",
    date: DELIVERY,
    cityLabel: HOME_CITY,
    people: null,
    fields: [
      n("adet", "Kaç adet?", "adet", { ...B, placeholder: "ör. 200", hint: "aile başına bir davetiye" }),
      sel("tur", "Davetiye türü", ["Klasik zarflı", "Lazer kesim", "Kutulu", "Dijital", "Kararsızız"], B),
      sel("tasarim", "Tasarım", ["Hazır modellerden", "Kişiye özel tasarım", "Kendi tasarımımız var"]),
      t("renk", "Renk / konsept", "ör. Krem ve altın yaldız"),
      multi("istek", "Ek istekler", ["Zarf üzerine isim yazımı", "Mühür", "Teşekkür kartı", "Menü kartı", "Masa isimlikleri", "Kaydet kartı", "Numune görmek istiyoruz"]),
    ],
    notesHint: "Beğendiğiniz modeller, davetiye metni, kâğıt tercihi…",
    slot: DAYTIME,
    bid: {
      fields: [t("model", "Model", "ör. Lazer kesim krem", B), n("adet", "Adet", "adet", B), t("baski", "Kâğıt ve baskı", "ör. 300 gr mat, altın yaldız"), n("taslak", "Tasarım değişiklik hakkı", "kez"), n("teslim", "Üretim süresi", "gün", B), sel("teslimat", "Teslimat", ["Kargo dahil", "Kargo hariç", "Mağazadan teslim"])],
      included: "Zarf\nTasarım\nKargo",
      excluded: "Zarf üzerine isim yazımı",
      lines: [["Lazer kesim davetiye ve zarf", "200", "45"], ["Tasarım", "1", "1.500"]],
      quantityLabel: "Adet",
      message: "ör. Baskıdan önce tasarımı onayınıza göndeririz. Dilerseniz numune yollayalım.",
      terms: ORDER_TERMS,
      title: "ör. Lazer kesim davetiye, 200 adet",
    },
  },
  nikahsekeri: {
    key: "nikahsekeri",
    date: DELIVERY,
    cityLabel: HOME_CITY,
    people: null,
    fields: [
      n("adet", "Kaç adet?", "adet", { ...B, placeholder: "ör. 250" }),
      t("urun", "Nasıl bir ürün?", "ör. Mini sabun, lokum kutusu, magnet", B),
      sel("baski", "Kişiselleştirme", ["İsim ve tarih baskılı", "Kişiye özel tasarım", "Baskısız"]),
      t("renk", "Renk / konsept", "ör. Pudra ve beyaz"),
      sel("numune", "Numune", ["Numune görmek istiyoruz", "Gerekmiyor"]),
    ],
    notesHint: "Beğendiğiniz modeller ve ambalaj tercihi…",
    slot: DAYTIME,
    bid: {
      fields: [t("urun", "Ürün", "ör. Mini zeytinyağlı sabun", B), n("adet", "Adet", "adet", B), sel("baski", "Kişiselleştirme", ["Dahil", "Ek ücretle", "Yok"], B), n("teslim", "Hazırlık süresi", "gün", B), sel("teslimat", "Teslimat", ["Kargo dahil", "Kargo hariç", "Mağazadan teslim"])],
      included: "İsim etiketi\nKargo",
      excluded: "Sunum sepeti",
      lines: [["Nikâh şekeri", "250", "28"]],
      quantityLabel: "Adet",
      message: "ör. İstediğiniz renklerde hazırlayabiliriz, numune gönderelim.",
      terms: ORDER_TERMS,
      title: "ör. Mini sabun nikâh şekeri, 250 adet",
    },
  },
  pasta: {
    key: "pasta",
    date: EVENT,
    cityLabel: "Teslim ili",
    people: { ...GUESTS, label: "Kaç kişilik?", unit: "kişilik", hint: "servis edilecek kişi" },
    fields: [
      sel("etkinlik", "Etkinlik", EVENTS, B),
      sel("kat", "Kat sayısı", ["2 kat", "3 kat", "4 kat", "5 kat ve üzeri", "Öneri bekliyoruz"], B),
      t("lezzet", "İç lezzet", "ör. Çikolata ve frambuaz"),
      t("tasarim", "Tasarım", "ör. Canlı çiçekli, sade beyaz"),
      t("yer", "Teslim yeri", "ör. Düğün salonu"),
      { key: "saat", label: "Teslim saati", type: "time" },
      multi("istek", "Ek istekler", ["Tadım yapmak istiyoruz", "Maket kat olabilir", "Glutensiz seçenek", "Şekersiz seçenek", "Tatlı büfesi", "Kurabiye / cupcake"]),
    ],
    notesHint: "Alerji, konsept rengi, beğendiğiniz modeller…",
    slot: DAYTIME,
    bid: {
      fields: [t("tasarim", "Pasta", "ör. 4 katlı, şeker hamuru, canlı çiçek", B), n("porsiyon", "Porsiyon", "kişilik", B), t("lezzet", "İç lezzet", "ör. Belçika çikolatası"), sel("tadim", "Tadım", ["Ücretsiz tadım", "Ücretli tadım", "Yok"], B), sel("teslimat", "Teslimat ve kurulum", ["Dahil", "Ek ücretle", "Mağazadan teslim"], B)],
      included: "Salona teslim ve kurulum\nTadım",
      excluded: "Pasta standı depozitosu",
      lines: [["4 katlı düğün pastası", "1", "18.000"], ["Salona teslim ve kurulum", "1", "1.500"]],
      quantityLabel: "Adet",
      message: "ör. Bu tarih için sipariş alabiliyoruz. Tadıma bekleriz.",
      terms: ORDER_TERMS,
      title: "ör. 4 katlı düğün pastası",
    },
  },
  catering: {
    key: "catering",
    date: EVENT,
    cityLabel: VENUE_CITY,
    people: GUESTS,
    fields: [
      sel("etkinlik", "Etkinlik", EVENTS, B),
      sel("servis", "Servis şekli", ["Masaya servis", "Açık büfe", "Kokteyl", "Paket / kutu ikram", "Kararsızız"], B),
      t("yer", "Etkinlik yeri", "ör. Kır bahçesi, mutfak var"),
      { key: "saat", label: "Servis saati", type: "time" },
      n("cocuk", "Çocuk sayısı", "çocuk"),
      multi("istek", "İhtiyaçlar", ["Garson", "Masa ve sandalye", "Tabak ve çatal bıçak", "İçecek", "Vejetaryen menü", "Glutensiz menü", "Tadım"]),
    ],
    notesHint: "Menü fikriniz, alerjiler, mekânın mutfak durumu…",
    slot: EVENING,
    bid: {
      fields: [sel("servis", "Servis şekli", ["Masaya servis", "Açık büfe", "Kokteyl", "Paket / kutu ikram"], B), { key: "menu", label: "Menü", type: "list", placeholder: "Mercimek çorbası\nKuzu tandır ve pilav\nBaklava", hint: "her satıra bir kalem", wide: true }, n("enAz", "En az kişi", "kişi", { ...B, hint: "garanti sayı" }), n("garson", "Garson", "kişi"), sel("ekipman", "Tabak, masa ve ekipman", ["Dahil", "Ek ücretle", "Mekândan"], B), sel("tadim", "Tadım", ["Ücretsiz tadım", "Yok"])],
      included: "Garson hizmeti\nMeşrubat\nTabak ve çatal bıçak",
      excluded: "Masa ve sandalye kirası",
      lines: [["Kişi başı menü", "250", "650"], ["Servis ekibi", "1", "15.000"]],
      quantityLabel: "Kişi / adet",
      message: "ör. Menüyü isteğinize göre değiştirebiliriz. Tadıma bekleriz.",
      terms: TERMS,
      title: "ör. Masaya servis menü, 250 kişi",
    },
  },
  ikram: {
    key: "ikram",
    date: EVENT,
    cityLabel: "Teslim ili",
    people: GUESTS,
    fields: [
      multi("urun", "Ne istiyorsunuz?", ["Davetiye", "Nikâh şekeri", "Düğün pastası", "Catering / yemek", "Kokteyl ikramı", "Hediyelik"], B),
      n("adet", "Kaç adet?", "adet", { hint: "davetiye, nikâh şekeri için" }),
      t("renk", "Renk / konsept", "ör. Krem ve altın"),
      sel("numune", "Numune / tadım", ["İstiyoruz", "Gerekmiyor"]),
    ],
    notesHint: "Ürün, tasarım ve teslim tercihiniz…",
    slot: DAYTIME,
    bid: {
      fields: [t("urun", "Ürün", "ör. Lazer kesim davetiye", B), n("adet", "Adet / porsiyon", "adet", B), n("teslim", "Hazırlık süresi", "gün", B), sel("teslimat", "Teslimat", ["Dahil", "Ek ücretle", "Mağazadan teslim"], B)],
      included: "Kişiye özel tasarım\nTeslimat",
      excluded: "Ek baskı",
      lines: [["Ürün", "200", "45"], ["Teslimat", "1", "750"]],
      quantityLabel: "Adet",
      message: "ör. İstediğiniz tarihe yetiştiririz, onayınız için örnek göndeririz.",
      terms: ORDER_TERMS,
      title: "ör. Davetiye ve nikâh şekeri",
    },
  },
  kuyumcu: {
    key: "kuyumcu",
    date: DELIVERY,
    cityLabel: "Mağazaya gidebileceğiniz il",
    people: null,
    fields: [
      multi("urun", "Ne arıyorsunuz?", ["Alyans", "Tektaş", "Beştaş", "Söz / nişan yüzüğü", "Takı seti", "Bilezik", "Kolye / küpe", "Saat"], B),
      sel("ayar", "Ayar / malzeme", ["8 ayar", "14 ayar", "18 ayar", "22 ayar", "24 ayar", "Platin", "Gümüş", "Kararsızız"], B),
      sel("renk", "Renk", ["Sarı", "Beyaz", "Rose", "Kararsızız"]),
      t("olcu", "Yüzük ölçüsü", "ör. Gelin 12, damat 20"),
      t("tas", "Taş tercihi", "ör. 0,30 karat pırlanta"),
      t("yazi", "İçine yazılacak yazı", "ör. Elif & Ahmet 12.06.2027"),
    ],
    notesHint: "Beğendiğiniz modeller, kalınlık, set içeriği…",
    slot: DAYTIME,
    bid: {
      fields: [t("urun", "Ürün / model", "ör. 4 mm bombeli alyans çifti", B), sel("ayar", "Ayar / malzeme", ["8 ayar", "14 ayar", "18 ayar", "22 ayar", "24 ayar", "Platin", "Gümüş"], B), t("gram", "Gram", "ör. Çift 7,5 gr", B), t("tas", "Taş ve sertifika", "ör. 0,30 ct G renk VS, sertifikalı"), sel("yazi", "İç yazı", ["Dahil", "Ek ücretle", "Yok"]), t("fiyatGecerli", "Altın fiyatı", "ör. Bugünkü kurla, sipariş günü sabitlenir"), n("teslim", "Hazırlık süresi", "gün")],
      included: "Ölçü ayarı\nKutu ve sertifika",
      excluded: "Sonradan taş değişimi",
      lines: [["14 ayar alyans çifti", "1", "32.000"], ["İç yazı", "2", "250"]],
      quantityLabel: "Adet",
      message: "ör. Tarif ettiğiniz modelin üç kalınlığı mağazamızda, denemeye bekleriz.",
      terms: "ör. Siparişte %50, kalanı teslimde. Kişiye özel yazılan ürün iade alınmaz.",
      title: "ör. 14 ayar alyans çifti",
    },
  },
  ceyiz: {
    key: "ceyiz",
    date: DELIVERY,
    cityLabel: HOME_CITY,
    people: null,
    fields: [
      multi("urun", "Ne arıyorsunuz?", ["Nevresim takımı", "Yatak örtüsü", "Yorgan / yastık", "Havlu / bornoz", "Perde", "Halı", "Tencere / tava", "Yemek takımı", "Çatal bıçak", "Küçük ev aletleri", "Hazır çeyiz seti"], B),
      t("adet", "Adet / parça", "ör. 3 nevresim, 12 kişilik yemek takımı", B),
      t("renk", "Renk / marka", "ör. Krem tonları"),
      t("olcu", "Ölçü", "ör. 160×200 yatak"),
    ],
    notesHint: "Hazır listeniz varsa ürünleri buraya yazabilirsiniz…",
    slot: DAYTIME,
    bid: {
      fields: [t("urun", "Set / ürün grubu", "ör. 24 parça hazır çeyiz seti", B), t("marka", "Marka ve malzeme", "ör. %100 pamuk saten", B), t("garanti", "Garanti / değişim", "ör. 14 gün değişim"), sel("teslimat", "Teslimat", ["Ücretsiz teslimat", "Ek ücretle", "Mağazadan teslim"], B), n("teslim", "Teslim süresi", "gün", B)],
      included: "Teslimat\nÇeyiz paketleme",
      excluded: "İsim işleme",
      lines: [["Çift kişilik nevresim takımı", "3", "2.200"], ["Yemek takımı", "1", "9.500"]],
      quantityLabel: "Adet",
      message: "ör. Listenizdeki ürünlerin hepsi stokta, renkleri mağazada görebilirsiniz.",
      terms: "ör. Peşin veya kredi kartına 6 taksit.",
      title: "ör. Hazır çeyiz seti",
    },
  },
  beyazesya: {
    key: "beyazesya",
    date: { label: "Teslimat tarihi", role: "own", noDate: "Teslimat tarihi belirsiz", short: "Teslimat" },
    cityLabel: HOME_CITY,
    people: null,
    fields: [
      multi("urun", "Hangi ürünler?", ["Buzdolabı", "Çamaşır makinesi", "Bulaşık makinesi", "Kurutma makinesi", "Fırın", "Ocak", "Davlumbaz", "Televizyon", "Klima", "Süpürge", "Mikrodalga"], B),
      t("marka", "Marka tercihi", "ör. Fark etmez", B),
      sel("tip", "Kurulum tipi", ["Solo", "Ankastre", "Karışık"]),
      t("olcu", "Ölçü / kapasite", "ör. Buzdolabı 70 cm, makine 9 kg"),
      sel("kat", "Teslimat adresi", ["Asansörlü", "Asansörsüz", "Giriş kat"]),
    ],
    notesHint: "Model kodları, enerji sınıfı, montaj koşulları…",
    slot: DAYTIME,
    bid: {
      fields: [t("urun", "Ürünler ve modeller", "ör. 5 parça ankastre set", B), t("marka", "Marka", "ör. marka adı", B), t("enerji", "Enerji sınıfı", "ör. A"), t("garanti", "Garanti", "ör. 3 yıl", B), sel("montaj", "Teslimat ve montaj", ["Dahil", "Montaj yetkili servisten", "Ek ücretle"], B), n("teslim", "Teslim süresi", "gün")],
      included: "Teslimat\nEski ürünün alınması",
      excluded: "Su ve gaz tesisatı",
      lines: [["Buzdolabı", "1", "38.000"], ["Çamaşır makinesi", "1", "24.000"]],
      quantityLabel: "Adet",
      message: "ör. Ürünleri düğün paketi fiyatıyla sunuyoruz, istediğiniz tarihe kadar depomuzda bekletiriz.",
      terms: "ör. Kredi kartına 9 taksit, teslimattan önce iptal ücretsiz.",
      title: "ör. 5 parça beyaz eşya paketi",
    },
  },
  mobilya: {
    key: "mobilya",
    date: { label: "Teslimat tarihi", role: "own", noDate: "Teslimat tarihi belirsiz", short: "Teslimat" },
    cityLabel: HOME_CITY,
    people: null,
    fields: [
      multi("urun", "Hangi ürünler?", ["Yatak odası takımı", "Yemek odası takımı", "Koltuk takımı", "Köşe koltuk", "TV ünitesi", "Genç / çalışma odası", "Yatak ve baza", "Dekorasyon ürünleri", "Mutfak masası"], B),
      t("tarz", "Tarz ve renk", "ör. Modern, ceviz ve krem", B),
      t("olcu", "Oda ölçüleri", "ör. Salon 4×6 m, yatak odası 3×4 m"),
      sel("kat", "Teslimat adresi", ["Asansörlü", "Asansörsüz", "Giriş kat"]),
      n("katNo", "Kaçıncı kat?", "kat"),
    ],
    notesHint: "Beğendiğiniz modeller, malzeme ve kumaş tercihi…",
    slot: DAYTIME,
    bid: {
      fields: [t("urun", "Takım / model", "ör. Yatak odası takımı, 6 parça", B), t("malzeme", "Malzeme ve renk", "ör. Masif ceviz ayak, krem lake", B), n("teslim", "Teslim süresi", "gün", B), sel("montaj", "Teslimat ve montaj", ["Dahil", "Ek ücretle", "Mağazadan teslim"], B), t("garanti", "Garanti", "ör. 2 yıl")],
      included: "Teslimat ve montaj\nBaza başlığı",
      excluded: "Yatak\nAsansörlü taşıma",
      lines: [["Yatak odası takımı", "1", "55.000"], ["Koltuk takımı", "1", "48.000"]],
      quantityLabel: "Adet",
      message: "ör. Ürünleri mağazamızda görebilirsiniz. Eviniz hazır olana kadar depoda bekletiriz.",
      terms: "ör. Siparişte %40, kalanı teslimatta.",
      title: "ör. Yatak odası ve koltuk takımı",
    },
  },
  icmimari: {
    key: "icmimari",
    date: { label: "Ne zaman bitsin?", role: "own", noDate: "Bitiş tarihi belirsiz", short: "Bitiş" },
    cityLabel: "Evin bulunduğu il",
    people: null,
    fields: [
      multi("oda", "Hangi alanlar?", ["Salon", "Mutfak", "Banyo", "Yatak odası", "Antre", "Tüm ev"], B),
      n("m2", "Evin büyüklüğü", "m²", { ...B, placeholder: "ör. 110" }),
      sel("hizmet", "Beklentiniz", ["Yalnızca proje", "Proje ve uygulama", "Yalnızca danışmanlık"], B),
      t("tarz", "Tarz", "ör. Modern, sıcak tonlar"),
      sel("durum", "Evin durumu", ["Yeni, boş", "Tadilat gerekiyor", "Eşyalı"]),
    ],
    notesHint: "Değişmesini istediğiniz yerler ve öncelikleriniz…",
    slot: DAYTIME,
    bid: {
      fields: [t("kapsam", "Kapsam", "ör. Salon ve mutfak, proje ve uygulama", B), t("cizim", "Çizim ve görsel", "ör. 2 alternatif, 3 boyutlu görsel", B), n("degisiklik", "Değişiklik hakkı", "kez"), n("sure", "Süre", "gün", B), sel("malzeme", "Malzeme", ["Dahil", "Hariç", "Sizin seçiminize göre"], B)],
      included: "Yerinde ölçü\n3 boyutlu görseller",
      excluded: "Mobilya\nBelediye harçları",
      lines: [["Proje ve 3 boyutlu görseller", "1", "25.000"], ["Uygulama takibi", "1", "15.000"]],
      quantityLabel: "Adet / m²",
      message: "ör. Evinizi görüp ölçü aldıktan sonra iki alternatif hazırlarız.",
      terms: "ör. Başlangıçta %40, proje onayında %30, teslimde %30.",
      title: "ör. Salon ve mutfak projesi",
    },
  },
  kiralama: {
    key: "kiralama",
    date: { ...EVENT, label: "Kullanım tarihi" },
    cityLabel: HOME_CITY,
    people: null,
    fields: [
      t("urun", "Ne arıyorsunuz?", "ör. Masa ve sandalye", B),
      n("adet", "Kaç adet?", "adet", B),
      n("gun", "Kaç gün?", "gün"),
      sel("teslimat", "Teslimat", ["Adrese teslim", "Kendimiz alırız"]),
    ],
    notesHint: "Renk, model ve teslim yeriyle ilgili ayrıntılar…",
    slot: DAYTIME,
    bid: {
      fields: [t("urun", "Ürün", "ör. Ahşap sandalye", B), n("adet", "Adet", "adet", B), n("gun", "Kiralama süresi", "gün", B), t("depozito", "Depozito", "ör. 2.000 ₺, iadede geri ödenir"), sel("teslimat", "Teslimat ve toplama", ["Dahil", "Ek ücretle", "Müşteri alır"], B)],
      included: "Teslimat ve toplama",
      excluded: "Kurulum",
      lines: [["Ahşap sandalye", "100", "60"], ["Teslimat ve toplama", "1", "2.000"]],
      quantityLabel: "Adet",
      message: "ör. İstediğiniz adet o tarihte depomuzda hazır.",
      terms: "ör. %30 kapora, kalanı teslimde.",
      title: "ör. Sandalye kiralama, 100 adet",
    },
  },
  ikinciel: {
    key: "ikinciel",
    date: DELIVERY,
    cityLabel: HOME_CITY,
    people: null,
    fields: [
      t("urun", "Ne arıyorsunuz?", "ör. İkinci el gelinlik", B),
      t("beden", "Beden / ölçü", "ör. 38 beden", B),
      sel("durum", "Ürün durumu", ["Yeni gibi", "Az kullanılmış", "Fark etmez"]),
      sel("teslimat", "Teslimat", ["Kargo olabilir", "Elden görmek isteriz"]),
    ],
    notesHint: "Model, renk ve marka tercihiniz…",
    slot: DAYTIME,
    bid: {
      fields: [t("urun", "Ürün", "ör. Prenses kesim gelinlik", B), t("beden", "Beden / ölçü", "ör. 38"), sel("durum", "Durumu", ["Yeni gibi", "Az kullanılmış", "Kullanılmış"], B), t("iade", "İade koşulu", "ör. 3 gün içinde iade"), sel("teslimat", "Teslimat", ["Kargo dahil", "Kargo hariç", "Elden teslim"], B)],
      included: "Kuru temizleme",
      excluded: "Tadilat",
      lines: [["Gelinlik", "1", "12.000"]],
      quantityLabel: "Adet",
      message: "ör. Ürün mağazamızda, gelip deneyebilirsiniz.",
      terms: "ör. Ödeme teslimde.",
      title: "ör. İkinci el gelinlik",
    },
  },
  danismanlik: {
    key: "danismanlik",
    date: { label: "Ne zaman başlamak istersiniz?", role: "own", noDate: "Başlangıç tarihi belirsiz", short: "Başlangıç" },
    cityLabel: "Bulunduğunuz il",
    people: null,
    fields: [
      t("konu", "Konu", "ör. Evlilik öncesi iletişim", B),
      sel("sekil", "Görüşme şekli", ["Yüz yüze", "Çevrim içi", "Fark etmez"], B),
      sel("kim", "Kimler katılacak?", ["Birlikte", "Tek kişi", "Aileyle"]),
      t("gunler", "Uygun gün ve saatler", "ör. Hafta içi 19.00 sonrası"),
    ],
    notesHint: "Beklentinizi kısaca yazın. Özel ayrıntıları burada paylaşmanız gerekmez.",
    slot: { start: "10:00", hours: 1 },
    bid: {
      fields: [n("seans", "Seans sayısı", "seans", B), n("dakika", "Seans süresi", "dakika", B), sel("sekil", "Görüşme şekli", ["Yüz yüze", "Çevrim içi", "İkisi de olur"], B), t("uzman", "Uzman", "ör. Unvan ve deneyim")],
      included: "Ön görüşme",
      excluded: "Ek seans",
      lines: [["Çift görüşmesi seansı", "4", "2.000"]],
      quantityLabel: "Seans",
      message: "ör. Önce kısa bir tanışma görüşmesi yapmayı öneririz.",
      terms: "ör. Seans başına ödeme, 24 saat öncesine kadar ücretsiz iptal.",
      title: "ör. Evlilik öncesi 4 seans",
    },
  },
  genel: {
    key: "genel",
    date: { ...EVENT, label: "Hizmet tarihi" },
    cityLabel: "Hizmeti alacağınız il",
    people: null,
    fields: [t("hizmet", "Ne arıyorsunuz?", "Hizmeti veya ürünü yazın", B), t("yer", "Hizmet yeri", "ör. Ev, salon veya mağaza"), t("miktar", "Miktar / süre", "ör. 3 saat veya 50 adet", B)],
    notesHint: "Beklentinizi ve özel isteklerinizi yazın…",
    slot: DAYTIME,
    bid: {
      fields: [t("kapsam", "Hizmetin kapsamı", "ör. 3 saatlik hizmet, 2 kişilik ekip", B), t("yer", "Hizmet yeri", "ör. Sizin adresinizde"), t("sure", "Süre / teslim", "ör. 3 saat veya 10 gün", B)],
      included: "Kurulum\nUlaşım",
      excluded: "Ek süre",
      lines: [["Hizmet bedeli", "1", "10.000"]],
      quantityLabel: "Adet",
      message: "ör. İstediğiniz tarihte hizmet verebiliriz.",
      terms: "ör. %30 kapora, kalanı hizmet günü.",
      title: "ör. Hizmet paketi",
    },
  },
};

const BY_SLUG: Record<string, string> = {
  damatlik: "damatlik",
  cicekci: "cicek",
  "ses-ve-isik-sistemleri": "sesisik",
  "villa-ve-otel": "villa",
  "ic-mimarlik": "icmimari",
  "beyaz-esya-ve-elektronik": "beyazesya",
  "beyaz-esya": "beyazesya",
  "guzellik-merkezi": "bakim",
  davetiye: "davetiye",
  "nikah-sekeri": "nikahsekeri",
  "dugun-pastasi": "pasta",
  catering: "catering",
  "davetiye-ve-ikram": "ikram",
  "muzik-ve-eglence": "muzik",
  "ulasim-ve-transfer": "ulasim",
  "vip-transfer": "transfer",
  "ikinci-el-urunler": "ikinciel",
  "kiralama-hizmetleri": "kiralama",
  "kiralama-ve-ikinci-el": "kiralama",
  danismanlik: "danismanlik",
  "evlilik-oncesi-danismanlik": "danismanlik",
};
/** "ev" tek meslektir ama çeyiz ile mobilyanın soruları farklıdır. */
const EV_MODULE: Record<string, string> = { ceyiz: "ceyiz", mobilya: "mobilya" };

type Cat = { slug: string; moduleKey?: string | null };

/** Kategorinin teklif formu. Yönetimden sonradan eklenen kategoriler modülüne göre, o da yoksa genel formla açılır. */
export function quoteFormFor(c: Cat): QuoteForm {
  const kind = kindForCategory(c);
  return QUOTE_FORMS[BY_SLUG[c.slug] ?? (kind === "ev" ? EV_MODULE[c.moduleKey ?? ""] : kind)] ?? QUOTE_FORMS.genel;
}

/** Firmanın kendi müşterisine hazırladığı teklif: ana kategorisi mesleğiyle aynıysa kategorinin, değilse mesleğin formu. */
export function quoteFormForBusiness(professionKey: string, category: Cat | null | undefined): QuoteForm {
  if (category && (kindForCategory(category) === professionKey || professionKey === "genel")) return quoteFormFor(category);
  return QUOTE_FORMS[professionKey === "ev" ? "mobilya" : professionKey] ?? QUOTE_FORMS.genel;
}

// ───────────── Kayıt ve okuma ─────────────

export type QuoteValues = Record<string, string | string[]>;
/** requestItems.details, bids.details ve customerQuotes.details içeriği. `form` yoksa kayıt bu düzenden öncesine aittir. */
export type QuoteDetails = { form?: string; values?: QuoteValues };

export const INCLUDED_KEY = "dahil";
export const EXCLUDED_KEY = "haric";
/** Teklifte her iş kolunda bulunan alanlar dahil bütün alanlar */
export const bidFields = (f: QuoteForm): QuoteField[] => [
  ...f.bid.fields,
  { key: INCLUDED_KEY, label: "Fiyata dahil olanlar", type: "list", placeholder: f.bid.included, hint: "her satıra bir tane" },
  { key: EXCLUDED_KEY, label: "Fiyata dahil olmayanlar", type: "list", placeholder: f.bid.excluded, hint: "her satıra bir tane" },
];

const MAX_TEXT = 200;
const MAX_LIST = 30;
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;

/** Formdan gelen alanları tanıma göre süzer; tanımda olmayan alan ve seçenekler atılır. `clean`: iletişim bilgisi gizleme. */
export function readQuoteValues(fields: QuoteField[], fd: FormData, prefix: string, clean: (x: string) => string = (x) => x): { values: QuoteValues; errors: Record<string, string> } {
  const values: QuoteValues = {};
  const errors: Record<string, string> = {};
  for (const f of fields) {
    const name = `${prefix}${f.key}`;
    if (f.type === "multi") {
      const picked = [...new Set(fd.getAll(name).map(String))].filter((x) => f.options?.includes(x));
      if (picked.length) values[f.key] = picked;
      continue;
    }
    const raw = String(fd.get(name) ?? "").trim();
    if (!raw) continue;
    if (f.type === "list") {
      const rows = raw.split("\n").map((x) => clean(x.trim()).slice(0, MAX_TEXT)).filter(Boolean);
      if (rows.length > MAX_LIST) errors[name] = `${f.label}: en fazla ${MAX_LIST} satır yazın.`;
      else values[f.key] = rows;
    } else if (f.type === "number") {
      if (/^\d{1,6}$/.test(raw) && Number(raw) > 0) values[f.key] = String(Number(raw));
      else errors[name] = `${f.label}: rakamla yazın.`;
    } else if (f.type === "select") {
      if (f.options?.includes(raw)) values[f.key] = raw;
      else errors[name] = `${f.label}: listeden seçin.`;
    } else if (f.type === "date") {
      if (ISO.test(raw) && !Number.isNaN(Date.parse(raw))) values[f.key] = raw;
      else errors[name] = `${f.label}: tarih seçin.`;
    } else if (f.type === "time") {
      if (HHMM.test(raw)) values[f.key] = raw;
      else errors[name] = `${f.label}: saat seçin.`;
    } else values[f.key] = clean(raw).slice(0, MAX_TEXT);
  }
  return { values, errors };
}

export const readDetailsOf = (raw: unknown): QuoteDetails => (raw && typeof raw === "object" ? (raw as QuoteDetails) : {});

/** Kaydın formu: talep hangi formla açıldıysa o; eski kayıtta kategorinin bugünkü formu. */
export const formOf = (details: unknown, c: Cat): QuoteForm => QUOTE_FORMS[readDetailsOf(details).form ?? ""] ?? quoteFormFor(c);

const day = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function quoteFieldText(f: QuoteField, v: string | string[] | undefined): string | null {
  if (v === undefined || v === "" || (Array.isArray(v) && !v.length)) return null;
  if (Array.isArray(v)) return v.join(", ");
  if (f.type === "date") return ISO.test(v) ? day(v) : v;
  if (f.type === "number") return `${Number(v).toLocaleString("tr-TR")}${f.unit ? ` ${f.unit}` : ""}`;
  return v;
}

export type QuoteRow = { key: string; label: string; text: string; list?: string[] };
/** Doldurulmuş alanlar, okunur metinleriyle. */
export function quoteRows(fields: QuoteField[], details: unknown): QuoteRow[] {
  const values = readDetailsOf(details).values ?? {};
  return fields.flatMap((f) => {
    const v = values[f.key];
    const text = quoteFieldText(f, v);
    return text ? [{ key: f.key, label: f.label.replace(/\?$/, ""), text, ...(f.type === "list" && Array.isArray(v) ? { list: v } : {}) }] : [];
  });
}

/** Tek satırlık özet: listelerde ve bildirimlerde. */
export function briefText(fields: QuoteField[], details: unknown): string {
  return quoteRows(fields.filter((f) => f.brief), details).map((r) => r.text).join(" · ");
}

/**
 * Bu talepte anlamlı kişi sayısı. Eski taleplerde bütün hizmetlere düğünün davetli sayısı yazılmıştı;
 * davetli sayısıyla ilgisi olmayan hizmetlerde (balayı, kuaför, davetiye…) o sayı gösterilmez.
 */
export function peopleCount(form: QuoteForm, guestCount: number | null, details: unknown): number | null {
  if (!form.people || !guestCount) return null;
  return form.people.guests || readDetailsOf(details).form ? guestCount : null;
}
export function peopleText(form: QuoteForm, guestCount: number | null, details: unknown): string | null {
  const c = peopleCount(form, guestCount, details);
  return c ? `${c.toLocaleString("tr-TR")} ${form.people!.unit}` : null;
}

/** Tarih metni. Eski kayıtta tarih düğün günüydü; "gidiş" ya da "teslim" diye gösterilmez. */
export function dateText(form: QuoteForm, r: { eventDate: string | null; dateFlex?: string | null }, details: unknown): string {
  const own = readDetailsOf(details).form ? form.date.short : undefined;
  if (!r.eventDate) return readDetailsOf(details).form ? form.date.noDate : "Tarih belirsiz";
  return `${own ? `${own} ` : ""}${day(r.eventDate)}${r.dateFlex === "flexible" ? " (esnek)" : ""}`;
}

/** Talebin tek satırlık özeti: tarih, varsa kişi sayısı ve hizmete özgü öne çıkan bilgiler. */
export function requestSummary(form: QuoteForm, r: { eventDate: string | null; dateFlex?: string | null; guestCount: number | null }, details: unknown): string {
  return [dateText(form, r, details), peopleText(form, r.guestCount, details), briefText(form.fields, details)].filter(Boolean).join(" · ");
}

/** Kabul edilen teklifin takvimdeki yeri. Konaklamada gece sayısı kadar sürer. */
export function reservationSpan(form: QuoteForm, dayIso: string, details: unknown[]): { startsAt: Date; endsAt: Date } {
  const pick = (key: string) => details.map((d) => readDetailsOf(d).values?.[key]).find((v): v is string => typeof v === "string");
  const start = pick("gidis") ?? dayIso;
  const startsAt = new Date(`${start}T${form.slot.start}:00+03:00`);
  const nights = form.key === "balayi" || form.key === "villa" ? Math.min(Number(pick("gece") ?? 0), 90) : 0;
  return { startsAt, endsAt: new Date(startsAt.getTime() + nights * 86400_000 + form.slot.hours * 3600_000) };
}
