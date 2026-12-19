import type { CategoryAttribute } from "../schema/catalog";

type Child = { slug: string; name: string; image?: string; attributes?: CategoryAttribute[]; requiresLicense?: boolean };
type Group = { slug: string; name: string; icon: string; moduleKey: string; image?: string; showOnHome?: boolean; requiresLicense?: boolean; children: Child[] };

const SIZE: CategoryAttribute = { key: "beden", label: "Beden", type: "multiselect", options: ["32", "34", "36", "38", "40", "42", "44", "46", "48", "50+"], filterable: true };
const SALE_RENT: CategoryAttribute = { key: "satis_kiralama", label: "Satış / Kiralama", type: "multiselect", options: ["Satış", "Kiralama", "Özel dikim"], filterable: true };

export const CATEGORY_TREE: Group[] = [
  {
    slug: "gelinlik-ve-damatlik", name: "Gelinlik & Damatlık", icon: "Shirt", moduleKey: "gelinlik", image: "/images/kategori/gelinlik.webp", showOnHome: true,
    children: [
      { slug: "gelinlik", name: "Gelinlik", attributes: [SIZE, SALE_RENT, { key: "siluet", label: "Siluet", type: "select", options: ["Prenses", "A kesim", "Balık", "Düz", "Kısa"], filterable: true }] },
      { slug: "damatlik", name: "Damatlık", attributes: [SIZE, SALE_RENT] },
      { slug: "nisanlik", name: "Nişanlık", attributes: [SIZE, SALE_RENT] },
      { slug: "abiye", name: "Abiye", attributes: [SIZE, SALE_RENT] },
    ],
  },
  {
    slug: "kuyumcu-ve-taki", name: "Kuyumcu", icon: "Gem", moduleKey: "kuyumcu", image: "/images/kategori/kuyumcu.webp", showOnHome: true,
    children: [
      { slug: "kuyumcu", name: "Kuyumcu", attributes: [{ key: "ayar", label: "Ayar", type: "multiselect", options: ["8", "14", "18", "22", "24"], filterable: true }] },
      { slug: "alyans", name: "Alyans", attributes: [{ key: "ayar", label: "Ayar", type: "select", options: ["8", "14", "18", "22"], filterable: true }, { key: "gram", label: "Gram", type: "number", unit: "gr" }] },
      { slug: "taki", name: "Takı" },
    ],
  },
  {
    slug: "ceyiz-ve-ev-tekstili", name: "Çeyiz & Ev Kurma", icon: "Sofa", moduleKey: "ceyiz", image: "/images/kategori/ceyiz.webp", showOnHome: true,
    children: [
      { slug: "ceyiz", name: "Çeyiz" },
      { slug: "ev-tekstili", name: "Ev tekstili" },
      { slug: "mutfak-gerecleri", name: "Mutfak gereçleri" },
      { slug: "kucuk-ev-aletleri", name: "Küçük ev aletleri" },
    ],
  },
  {
    slug: "dugun-mekanlari", name: "Düğün Salonu", icon: "Landmark", moduleKey: "salon", image: "/images/kategori/salon.webp", showOnHome: true,
    children: [
      { slug: "dugun-salonlari", name: "Düğün salonu", attributes: [{ key: "kapasite", label: "Kapasite", type: "number", unit: "kişi", filterable: true }, { key: "mekan_tipi", label: "Mekân tipi", type: "select", options: ["Kapalı", "Açık", "Kapalı + açık"], filterable: true }] },
      { slug: "kir-dugunu", name: "Kır düğünü", image: "/images/kategori/kir-dugunu.webp", attributes: [{ key: "kapasite", label: "Kapasite", type: "number", unit: "kişi", filterable: true }] },
      { slug: "otel-dugunu", name: "Otel düğünü", attributes: [{ key: "kapasite", label: "Kapasite", type: "number", unit: "kişi", filterable: true }] },
      { slug: "tekne-dugunu", name: "Tekne düğünü", attributes: [{ key: "kapasite", label: "Kapasite", type: "number", unit: "kişi", filterable: true }] },
      { slug: "davet-salonu", name: "Davet salonu / davet evi", attributes: [{ key: "kapasite", label: "Kapasite", type: "number", unit: "kişi", filterable: true }] },
      { slug: "kina-salonu", name: "Kına salonu", attributes: [{ key: "kapasite", label: "Kapasite", type: "number", unit: "kişi", filterable: true }] },
      { slug: "nisan-salonu", name: "Nişan salonu", attributes: [{ key: "kapasite", label: "Kapasite", type: "number", unit: "kişi", filterable: true }] },
    ],
  },
  {
    slug: "organizasyon-hizmetleri", name: "Organizasyon", icon: "Flower2", moduleKey: "organizasyon", image: "/images/kategori/organizasyon.webp", showOnHome: true,
    children: [
      { slug: "organizasyon", name: "Organizasyon" },
      { slug: "kina-organizasyonu", name: "Kına organizasyonu" },
      { slug: "nisan-organizasyonu", name: "Nişan organizasyonu" },
      { slug: "soz-organizasyonu", name: "Söz organizasyonu" },
      { slug: "cicekci", name: "Çiçekçi" },
      { slug: "ses-ve-isik-sistemleri", name: "Ses ve ışık sistemleri" },
    ],
  },
  {
    slug: "fotograf-ve-video", name: "Fotoğraf & Video", icon: "Camera", moduleKey: "fotograf", image: "/images/kategori/fotograf.webp", showOnHome: true,
    children: [
      { slug: "fotografci", name: "Fotoğrafçı" },
      { slug: "video-cekimi", name: "Video çekimi" },
    ],
  },
  {
    slug: "balayi-ve-seyahat", name: "Balayı", icon: "Plane", moduleKey: "balayi", image: "/images/kategori/balayi.webp", showOnHome: true, requiresLicense: true,
    children: [
      { slug: "balayi", name: "Balayı", requiresLicense: true },
      { slug: "villa-ve-otel", name: "Villa ve otel", image: "/images/kategori/villa.webp", requiresLicense: true },
    ],
  },
  {
    slug: "mobilya-ve-dekorasyon", name: "Mobilya", icon: "Armchair", moduleKey: "mobilya", image: "/images/kategori/mobilya.webp", showOnHome: true,
    children: [
      { slug: "mobilya", name: "Mobilya" },
      { slug: "ev-dekorasyonu", name: "Ev dekorasyonu" },
      { slug: "ic-mimarlik", name: "İç mimarlık" },
    ],
  },
  {
    slug: "beyaz-esya-ve-elektronik", name: "Beyaz Eşya", icon: "Refrigerator", moduleKey: "ceyiz", image: "/images/kategori/beyaz-esya.webp", showOnHome: true,
    children: [{ slug: "beyaz-esya", name: "Beyaz eşya" }],
  },
  {
    slug: "guzellik-ve-bakim", name: "Kuaför & Güzellik", icon: "Sparkles", moduleKey: "kuafor",
    children: [
      { slug: "kuafor", name: "Kuaför" },
      { slug: "makyaj", name: "Makyaj" },
      { slug: "guzellik-merkezi", name: "Güzellik merkezi" },
    ],
  },
  {
    slug: "davetiye-ve-ikram", name: "Davetiye & İkram", icon: "Mail", moduleKey: "genel",
    children: [
      { slug: "davetiye", name: "Davetiye" },
      { slug: "nikah-sekeri", name: "Nikâh şekeri" },
      { slug: "dugun-pastasi", name: "Düğün pastası" },
      { slug: "catering", name: "Catering" },
    ],
  },
  {
    slug: "muzik-ve-eglence", name: "Müzik & Eğlence", icon: "Music", moduleKey: "genel",
    children: [
      { slug: "muzik-ve-orkestra", name: "Müzik ve orkestra" },
      { slug: "dj", name: "DJ" },
    ],
  },
  {
    slug: "ulasim-ve-transfer", name: "Transfer", icon: "Car", moduleKey: "genel", image: "/images/kategori/transfer.webp",
    children: [
      { slug: "gelin-arabasi", name: "Gelin arabası", image: "/images/kategori/gelin-arabasi.webp" },
      { slug: "vip-transfer", name: "VIP transfer" },
    ],
  },
  {
    slug: "kiralama-ve-ikinci-el", name: "Kiralama & İkinci El", icon: "Repeat", moduleKey: "genel",
    children: [
      { slug: "ikinci-el-urunler", name: "İkinci el ürünler" },
      { slug: "kiralama-hizmetleri", name: "Kiralama hizmetleri" },
    ],
  },
  {
    slug: "danismanlik", name: "Danışmanlık", icon: "HeartHandshake", moduleKey: "genel",
    children: [{ slug: "evlilik-oncesi-danismanlik", name: "Evlilik öncesi danışmanlık" }],
  },
];
