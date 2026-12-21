/**
 * Çift planlayıcıları (balayı, ev kurma, satın alımlar): proje başına couple_tool_data içinde JSON olarak tutulur.
 * Tutarlar kuruş, tarihler YYYY-MM-DD.
 */

export type PlannerKey = "honeymoon" | "home" | "purchases";

export type PlannerItem = {
  id: string;
  title: string;
  /** balayı: ulasim | konaklama | aktivite | belge | diger · ev: oda anahtarı · satın alma: mağaza adı */
  group: string;
  date?: string | null;
  amount?: number | null;
  status: string;
  note?: string | null;
  measure?: string | null;
  priority?: "must" | "nice" | null;
};

export type PlannerData = {
  items?: PlannerItem[];
  checks?: Record<string, boolean>;
  info?: Record<string, string | number | null>;
};

export const MAX_PLANNER_ITEMS = 150;

// ───────────── Balayı ─────────────

export const HONEYMOON_GROUPS = {
  ulasim: { label: "Ulaşım", icon: "Plane" },
  konaklama: { label: "Konaklama", icon: "House" },
  aktivite: { label: "Tur ve aktivite", icon: "Palmtree" },
  diger: { label: "Diğer", icon: "Tags" },
} as const;

export const HONEYMOON_STATUS = {
  planned: { label: "Araştırılıyor", tone: "neutral" },
  booked: { label: "Rezerve edildi", tone: "brand" },
  paid: { label: "Ödendi", tone: "success" },
} as const;

/** Genel seyahat hazırlığı. Vize ve giriş koşulları ülkeye göre değişir; resmî kaynaktan kontrol edilmelidir. */
export const HONEYMOON_CHECKLIST = [
  { key: "pasaport", label: "Pasaport geçerlilik süresi kontrol edildi", detail: "Birçok ülke dönüş tarihinden sonra en az 6 ay geçerlilik ister." },
  { key: "vize", label: "Vize ve giriş koşulları kontrol edildi", detail: "Gideceğiniz ülkenin Türk vatandaşlarına uyguladığı koşulları konsolosluk veya resmî kaynaktan teyit edin." },
  { key: "isim", label: "Biletlerdeki ad-soyad pasaportla aynı", detail: "Nikâh sonrası soyadı değişikliği yapacaksanız seyahat belgelerinizin biletle uyumunu yolculuktan önce kontrol edin." },
  { key: "sigorta", label: "Seyahat sağlık sigortası yapıldı", detail: "Vize başvurularında çoğu zaman zorunludur; kapsamını ve teminat tutarını okuyun." },
  { key: "izin", label: "İş yerinden izin onaylandı", detail: "Evlenme izni ve yıllık izin günlerinizi birlikte planlayın." },
  { key: "kart", label: "Kart ve döviz hazırlığı yapıldı", detail: "Kartlarınızın yurt dışı kullanıma açık olduğunu ve limitlerini kontrol edin." },
  { key: "transfer", label: "Havalimanı transferi ayarlandı", detail: "Varış saatine göre otel transferini önceden ayarlayın." },
  { key: "belgeler", label: "Rezervasyon belgeleri telefonda ve çıktı olarak hazır", detail: "Uçak, otel ve sigorta belgelerinin bir kopyasını e-postanızda da tutun." },
] as const;

// ───────────── Ev kurma ─────────────

export const HOME_ROOMS = {
  salon: { label: "Salon", icon: "Sofa" },
  yatak: { label: "Yatak odası", icon: "House" },
  mutfak: { label: "Mutfak", icon: "Refrigerator" },
  banyo: { label: "Banyo", icon: "Sparkles" },
  calisma: { label: "Çalışma / misafir odası", icon: "Briefcase" },
  antre: { label: "Antre ve balkon", icon: "LayoutGrid" },
} as const;
export type HomeRoom = keyof typeof HOME_ROOMS;

export const HOME_STATUS = {
  needed: { label: "Alınacak", tone: "neutral" },
  ordered: { label: "Sipariş verildi", tone: "brand" },
  done: { label: "Alındı", tone: "success" },
} as const;

/** Oda başına başlangıç önerileri (çiftin isteğiyle listeye eklenir). */
export const HOME_SUGGESTIONS: Record<HomeRoom, string[]> = {
  salon: ["Koltuk takımı", "Orta sehpa", "TV ünitesi", "Televizyon", "Halı", "Perde ve tül", "Yemek masası ve sandalyeler", "Aydınlatma"],
  yatak: ["Karyola", "Yatak (baza dahil/hariç)", "Gardırop", "Komodin", "Şifonyer", "Nevresim ve yorgan", "Perde"],
  mutfak: ["Buzdolabı", "Bulaşık makinesi", "Fırın / ocak", "Mikrodalga", "Küçük ev aletleri", "Tencere ve tava seti", "Yemek takımı"],
  banyo: ["Çamaşır makinesi", "Kurutma makinesi", "Banyo dolabı / ayna", "Havlu takımı", "Banyo paspası"],
  calisma: ["Çalışma masası", "Ofis sandalyesi", "Kitaplık", "Misafir yatağı / çekyat"],
  antre: ["Portmanto / ayakkabılık", "Kapı paspası", "Balkon masası ve sandalyeleri", "Süpürge"],
};

/** Taşınma ve abonelik işlemleri. */
export const HOME_CHECKLIST = [
  { key: "dask", label: "Zorunlu Deprem Sigortası (DASK) yapıldı", detail: "Elektrik ve su başta olmak üzere abonelik işlemlerinde geçerli DASK poliçesi istenir. Kiracıysanız ev sahibinin poliçesini kontrol edin." },
  { key: "elektrik", label: "Elektrik aboneliği", detail: "Bölgenizdeki elektrik dağıtım/tedarik şirketinden veya e-Devlet üzerinden açılır." },
  { key: "su", label: "Su aboneliği", detail: "Belediyenin su idaresinden; kira sözleşmesi veya tapu ile başvurulur." },
  { key: "dogalgaz", label: "Doğalgaz aboneliği ve gaz açma", detail: "Dağıtım şirketine başvurun; gaz açma için randevu gerekebilir." },
  { key: "internet", label: "İnternet bağlantısı / nakil", detail: "Kurulum günü genellikle birkaç gün sonrasına verilir, erken başvurun." },
  { key: "adres", label: "e-Devlet adres beyanı", detail: "Taşındıktan sonra yasal süresi içinde yeni adresinizi bildirin." },
  { key: "konut", label: "Konut sigortası (isteğe bağlı)", detail: "DASK yalnızca depremi kapsar; eşya ve su baskını için konut sigortasını değerlendirin." },
  { key: "anahtar", label: "Anahtar ve kilit değişimi", detail: "Kiralık ya da ikinci el evde kilit göbeğini değiştirmek iyi bir başlangıçtır." },
  { key: "nakliye", label: "Nakliye ve kurulum günü planlandı", detail: "Beyaz eşya ve mobilya teslimatlarını aynı güne yığmamaya çalışın." },
] as const;

// ───────────── Satın alımlar ─────────────

export const PURCHASE_STATUS = {
  ordered: { label: "Sipariş verildi", tone: "brand" },
  shipped: { label: "Kargoda / yolda", tone: "warning" },
  delivered: { label: "Teslim alındı", tone: "success" },
  returned: { label: "İade edildi", tone: "neutral" },
} as const;

export function plannerTotals(items: PlannerItem[], doneStatuses: string[]) {
  let total = 0;
  let done = 0;
  for (const it of items) {
    if (!it.amount) continue;
    total += it.amount;
    if (doneStatuses.includes(it.status)) done += it.amount;
  }
  return { total, done, open: total - done };
}

/** Teslim tarihi geçmiş ama teslim alınmamış siparişler. */
export function overduePurchases(items: PlannerItem[], today: string) {
  return items.filter((i) => i.date && i.date < today && (i.status === "ordered" || i.status === "shipped"));
}
