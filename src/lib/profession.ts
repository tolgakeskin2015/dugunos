import { BOOKING } from "@/lib/booking";
import { JOB_SHEETS } from "@/lib/job-sheets";
import { PACKAGE_KINDS } from "@/lib/package-kinds";
import type { Session } from "@/lib/venue";

/**
 * Meslek görünümü: aynı işletme programı, her meslek grubunda kendi kelimeleri, örnekleri, takvim düzeni ve
 * sözleşme metniyle açılır. Meslek anahtarları paket türleriyle aynıdır (package-kinds). Kayıtlar ve sayfalar ortaktır;
 * görünüm değişince hiçbir veri değişmez. Saf modül (sunucu ve istemci ortak).
 */
export type ResourceKind = "hall" | "dress" | "vehicle" | "team" | "equipment" | "room";
export type AppointmentKind = "meeting" | "fitting" | "tasting" | "signing" | "shoot";

export type Profession = {
  key: string;
  label: string;
  /** Menü adları (href → ad). Yazılmayanlar varsayılan adıyla kalır. */
  nav: Record<string, string>;
  /** Başlangıçta "Diğer bölümler" altında duran modüller; firma ayarlardan değiştirebilir. */
  secondary: string[];
  calendarText: string;
  boardTitle: string;
  sessions: Session[];
  titlePlaceholder: string;
  resourceKind: ResourceKind;
  resourceLabel: string;
  resourcePlaceholder: string;
  resourceHint: string;
  appointment: AppointmentKind;
  appointmentText: string;
  staffPlaceholder: string;
  staffText: string;
  stockPlaceholder: string;
  stockText: string;
  supplierText: string;
  taskPlaceholder: string;
  expensePlaceholder: string;
  contract: { title: string; subject: string; clause: string; clauseTitle: string };
};

const DAY: Session[] = [{ key: "gun", label: "Gün", start: "08:00", end: "20:00" }];

const SALON: Profession = {
  key: "salon",
  label: "Düğün salonu ve mekân",
  nav: { "/isletme/isler": "Etkinlik Hazırlığı" },
  secondary: [],
  calendarText: "Salon ve seans bazında doluluğu görün, boş seansa tıklayıp rezervasyon açın.",
  boardTitle: "Seanslı doluluk panosu",
  sessions: [
    { key: "gunduz", label: "Gündüz", start: "12:00", end: "17:00" },
    { key: "aksam", label: "Akşam", start: "19:00", end: "23:59" },
  ],
  titlePlaceholder: "Ayşe & Mehmet düğünü",
  resourceKind: "hall",
  resourceLabel: "Salon / alan",
  resourcePlaceholder: "Kristal Salon",
  resourceHint: "Salonlarınızı ve kır alanlarınızı tanımlayın. Aynı salona aynı saatte ikinci rezervasyon alınmaz; doluluk oranı buradan hesaplanır.",
  appointment: "meeting",
  appointmentText: "Salon gezme, tadım veya sözleşme imzası randevularınızı ekleyin.",
  staffPlaceholder: "Garson, şef, komi…",
  staffText: "Garson, komi, mutfak, temizlik ve organizasyon ekibinizi ekleyin. Panel hesabı olmaları gerekmez; puantaj ve ödemeleri buradan tutarsınız.",
  stockPlaceholder: "Sandalye giydirme (beyaz)",
  stockText: "Sandalye giydirme, masa örtüsü, peçete, mum, ses-ışık ekipmanı gibi kalemleri ekleyin. Kritik seviyeye düşenler burada uyarı verir.",
  supplierText: "Çiçekçi, pastane, içecek, temizlik, kiralık ekipman gibi tedarikçilerinizi ekleyin.",
  taskPlaceholder: "Salon çiçek düzenini kontrol et",
  expensePlaceholder: "Masa örtüsü yıkama",
  contract: {
    title: "ORGANİZASYON HİZMET SÖZLEŞMESİ",
    subject: `Bu sözleşme, {tarih} tarihinde {saat} saatleri arasında {salon} alanında yapılacak "{etkinlik}" organizasyonuna ilişkin hizmetlerin koşullarını düzenler. Rezervasyon no: {rezervasyon_no}`,
    clauseTitle: "KİŞİ SAYISI",
    clause: "Organizasyon {kisi} kişi için planlanmıştır. Kesin kişi sayısı etkinlikten en geç 7 gün önce bildirilir.",
  },
};

export const PROFESSIONS: Record<string, Profession> = {
  salon: SALON,
  gelinlik: {
    ...SALON,
    key: "gelinlik",
    label: "Gelinlik ve damatlık",
    nav: { "/isletme/takvim": "Prova & Teslim Takvimi", "/isletme/urunler": "Modeller & Paketler", "/isletme/stok": "Kumaş, Aksesuar & Stok", "/isletme/isler": "Prova, Teslim & İade", "/isletme/operasyon": "Atölye İşleri & Görevler" },
    calendarText: "Hangi kıyafet hangi tarihte kimde görün; prova, teslim ve iade günlerini planlayın.",
    boardTitle: "Kıyafet doluluk panosu",
    sessions: DAY,
    titlePlaceholder: "Ayşe Yılmaz · Prenses model kiralama",
    resourceKind: "dress",
    resourceLabel: "Kıyafet",
    resourcePlaceholder: "Prenses model · 38 beden",
    resourceHint: "Kiralık gelinlik ve damatlıklarınızı tek tek tanımlayın. Aynı kıyafet aynı tarihlerde iki müşteriye verilemez; temizlik süresini tampon olarak ekleyebilirsiniz.",
    appointment: "fitting",
    appointmentText: "Prova, ölçü alma, teslim ve iade randevularınızı ekleyin.",
    staffPlaceholder: "Terzi, satış danışmanı…",
    staffText: "Terzi, satış danışmanı ve atölye ekibinizi ekleyin. Panel hesabı olmaları gerekmez; puantaj ve ödemeleri buradan tutarsınız.",
    stockPlaceholder: "Fransız dantel (metre)",
    stockText: "Kumaş, dantel, duvak, taç, ayakkabı ve kılıf gibi kalemleri ekleyin. Kritik seviyeye düşenler burada uyarı verir.",
    supplierText: "Kumaşçı, aksesuar, kuru temizleme ve üretici firmalarınızı ekleyin.",
    taskPlaceholder: "Bel daraltma · Ayşe Hanım",
    expensePlaceholder: "Kuru temizleme",
    contract: {
      title: "GELİNLİK / DAMATLIK SATIŞ VE KİRALAMA SÖZLEŞMESİ",
      subject: `Bu sözleşme, "{etkinlik}" kapsamındaki kıyafetin ({salon}) satış veya kiralama koşullarını düzenler. Teslim veya kullanım tarihi: {tarih}. Kayıt no: {rezervasyon_no}`,
      clauseTitle: "PROVA, TESLİM VE İADE",
      clause: "Prova tarihleri taraflarca birlikte belirlenir. Kiralanan kıyafet, kararlaştırılan tarihte ve teslim alındığı durumda iade edilir. Varsa depozito tutarı ve hasar koşulları taraflarca aşağıya yazılır.",
    },
  },
  fotograf: {
    ...SALON,
    key: "fotograf",
    label: "Fotoğraf ve video",
    nav: { "/isletme/takvim": "Çekim Takvimi", "/isletme/urunler": "Çekim Paketleri", "/isletme/stok": "Ekipman & Malzeme", "/isletme/isler": "Çekimden Teslime", "/isletme/operasyon": "Çekim & Albüm Görevleri" },
    calendarText: "Hangi ekip hangi gün hangi çekimde görün; boş güne tıklayıp çekim ekleyin.",
    boardTitle: "Çekim doluluk panosu",
    sessions: [
      { key: "gunduz", label: "Gündüz", start: "09:00", end: "17:00" },
      { key: "aksam", label: "Akşam", start: "18:00", end: "23:59" },
    ],
    titlePlaceholder: "Ayşe & Mehmet · Dış çekim",
    resourceKind: "team",
    resourceLabel: "Ekip",
    resourcePlaceholder: "1. Ekip (fotoğraf + video)",
    resourceHint: "Çekim ekiplerinizi tanımlayın. Aynı ekibe aynı saatte ikinci çekim yazılmaz.",
    appointment: "shoot",
    appointmentText: "Tanışma görüşmesi, dış çekim veya albüm teslim randevularınızı ekleyin.",
    staffPlaceholder: "Fotoğrafçı, kameraman, kurgucu…",
    staffText: "Fotoğrafçı, kameraman, asistan ve kurgu ekibinizi ekleyin. Panel hesabı olmaları gerekmez; puantaj ve ödemeleri buradan tutarsınız.",
    stockPlaceholder: "Panoramik albüm 30×80",
    stockText: "Albüm, çerçeve, USB bellek, kamera, lens ve ışık gibi kalemleri ekleyin. Kritik seviyeye düşenler burada uyarı verir.",
    supplierText: "Albüm baskı, çerçeve ve ekipman kiralama firmalarınızı ekleyin.",
    taskPlaceholder: "Ayşe & Mehmet albüm tasarımı",
    expensePlaceholder: "Albüm baskısı",
    contract: {
      title: "FOTOĞRAF VE VİDEO ÇEKİM SÖZLEŞMESİ",
      subject: `Bu sözleşme, {tarih} tarihinde {saat} saatleri arasında yapılacak "{etkinlik}" çekimine ilişkin hizmetlerin koşullarını düzenler. Kayıt no: {rezervasyon_no}`,
      clauseTitle: "TESLİM VE KULLANIM İZNİ",
      clause: "Teslim edilecek fotoğraf, video ve albümlerin sayısı ve teslim süresi taraflarca aşağıya yazılır. Çekimlerin tanıtım amacıyla paylaşılması yalnızca müşterinin yazılı izniyle mümkündür.",
    },
  },
  kuafor: {
    ...SALON,
    key: "kuafor",
    label: "Kuaför, makyaj ve güzellik",
    nav: { "/isletme/takvim": "Randevu Takvimi", "/isletme/urunler": "Hizmet & Fiyatlar", "/isletme/stok": "Ürün & Malzeme", "/isletme/isler": "Gelin Hazırlığı", "/isletme/operasyon": "Görevler", "/isletme/personel": "Personel & Prim" },
    calendarText: "Gelin saçı, makyaj ve prova randevularını koltuk veya personel bazında planlayın.",
    boardTitle: "Randevu doluluk panosu",
    sessions: [
      { key: "sabah", label: "Sabah", start: "08:00", end: "12:00" },
      { key: "ogleden-sonra", label: "Öğleden sonra", start: "12:00", end: "20:00" },
    ],
    titlePlaceholder: "Ayşe Yılmaz · Gelin saçı ve makyajı",
    resourceKind: "team",
    resourceLabel: "Koltuk / personel",
    resourcePlaceholder: "Zeynep (makyaj)",
    resourceHint: "Koltuklarınızı veya randevu alan personelinizi tanımlayın. Aynı kişiye aynı saatte ikinci randevu yazılmaz.",
    appointment: "fitting",
    appointmentText: "Deneme makyajı, saç provası ve görüşme randevularınızı ekleyin.",
    staffPlaceholder: "Kuaför, makyöz, asistan…",
    staffText: "Kuaför, makyöz ve asistanlarınızı ekleyin. Panel hesabı olmaları gerekmez; puantaj, prim ve ödemeleri buradan tutarsınız.",
    stockPlaceholder: "Saç spreyi",
    stockText: "Boya, makyaj ürünü, toka ve tek kullanımlık malzeme gibi kalemleri ekleyin. Kritik seviyeye düşenler burada uyarı verir.",
    supplierText: "Kozmetik ve kuaför malzemesi aldığınız firmaları ekleyin.",
    taskPlaceholder: "Gelin başı aksesuarlarını hazırla",
    expensePlaceholder: "Makyaj malzemesi",
    contract: {
      title: "GELİN SAÇI VE MAKYAJ HİZMET SÖZLEŞMESİ",
      subject: `Bu sözleşme, {tarih} tarihinde saat {saat} için ayrılan "{etkinlik}" randevusuna ilişkin hizmetlerin koşullarını düzenler. Kayıt no: {rezervasyon_no}`,
      clauseTitle: "PROVA VE KİŞİ SAYISI",
      clause: "Hizmet {kisi} kişi için planlanmıştır. Prova hakkı ve gelin yakınlarına verilecek hizmetler taraflarca aşağıya yazılır.",
    },
  },
  organizasyon: {
    ...SALON,
    key: "organizasyon",
    label: "Organizasyon ve süsleme",
    nav: { "/isletme/takvim": "Etkinlik Takvimi", "/isletme/urunler": "Konsept & Paketler", "/isletme/stok": "Dekor & Malzeme", "/isletme/isler": "Kurulumdan Söküme", "/isletme/operasyon": "Kurulum & Görevler" },
    calendarText: "Hangi ekip hangi gün hangi kurulumda görün; boş güne tıklayıp etkinlik ekleyin.",
    boardTitle: "Etkinlik doluluk panosu",
    titlePlaceholder: "Ayşe & Mehmet · Kına organizasyonu",
    resourceKind: "team",
    resourceLabel: "Ekip",
    resourcePlaceholder: "1. Kurulum ekibi",
    resourceHint: "Kurulum ekiplerinizi veya tek olan dekorlarınızı tanımlayın. Aynı ekip veya dekor aynı saatte iki işe yazılmaz.",
    appointmentText: "Keşif, konsept görüşmesi veya sözleşme imzası randevularınızı ekleyin.",
    staffPlaceholder: "Dekoratör, kurulum, şoför…",
    staffText: "Dekoratör, kurulum, çiçek ve nakliye ekibinizi ekleyin. Panel hesabı olmaları gerekmez; puantaj ve ödemeleri buradan tutarsınız.",
    stockPlaceholder: "Kına tahtı (altın)",
    stockText: "Taht, sehpa, şamdan, yapay çiçek, kumaş ve ışık gibi kalemleri ekleyin. Etkinliğe çıkan ve dönen malzemeyi buradan izleyin.",
    taskPlaceholder: "Kına tahtını araca yükle",
    expensePlaceholder: "Canlı çiçek",
    contract: { ...SALON.contract, subject: `Bu sözleşme, {tarih} tarihinde {saat} saatleri arasında yapılacak "{etkinlik}" organizasyonunun kurulum, süsleme ve hizmet koşullarını düzenler. Kayıt no: {rezervasyon_no}`, clauseTitle: "KURULUM VE MALZEME", clause: "Kullanılacak dekor ve malzemenin listesi, kurulum ve söküm saatleri taraflarca aşağıya yazılır. Etkinlik {kisi} kişi için planlanmıştır." },
  },
  muzik: {
    ...SALON,
    key: "muzik",
    label: "Müzik, orkestra ve DJ",
    nav: { "/isletme/takvim": "Sahne Takvimi", "/isletme/urunler": "Repertuvar & Paketler", "/isletme/stok": "Ses & Işık Ekipmanı", "/isletme/personel": "Müzisyenler & Ödemeler", "/isletme/isler": "İş Hazırlığı", "/isletme/operasyon": "Görevler" },
    calendarText: "Hangi grup hangi gün hangi sahnede görün; boş güne tıklayıp iş ekleyin.",
    boardTitle: "Sahne doluluk panosu",
    titlePlaceholder: "Ayşe & Mehmet düğünü · Canlı müzik",
    resourceKind: "team",
    resourceLabel: "Grup / DJ",
    resourcePlaceholder: "Akustik grup",
    resourceHint: "Gruplarınızı veya DJ'lerinizi tanımlayın. Aynı gruba aynı saatte ikinci iş yazılmaz.",
    appointmentText: "Repertuvar görüşmesi, prova veya sözleşme imzası randevularınızı ekleyin.",
    staffPlaceholder: "Solist, klavye, davul…",
    staffText: "Solist, müzisyen, DJ ve teknik ekibinizi ekleyin. Panel hesabı olmaları gerekmez; iş başı ücret ve ödemeleri buradan tutarsınız.",
    stockPlaceholder: "Aktif hoparlör",
    stockText: "Hoparlör, mikser, mikrofon, kablo ve ışık gibi ekipmanınızı ekleyin. Sahneye çıkan ve dönen ekipmanı buradan izleyin.",
    supplierText: "Ses, ışık ve nakliye için çalıştığınız firmaları ekleyin.",
    taskPlaceholder: "İlk dans şarkısını hazırla",
    expensePlaceholder: "Ses sistemi kirası",
    contract: { ...SALON.contract, title: "MÜZİK HİZMETİ SÖZLEŞMESİ", subject: `Bu sözleşme, {tarih} tarihinde {saat} saatleri arasında yapılacak "{etkinlik}" için verilecek müzik hizmetinin koşullarını düzenler. Kayıt no: {rezervasyon_no}`, clauseTitle: "SAHNE VE EKİPMAN", clause: "Sahne süresi, ara sayısı, ekip listesi ve ses-ışık ekipmanını kimin sağlayacağı taraflarca aşağıya yazılır." },
  },
  ulasim: {
    ...SALON,
    key: "ulasim",
    label: "Gelin arabası ve transfer",
    nav: { "/isletme/takvim": "Araç Takvimi", "/isletme/urunler": "Araç & Paketler", "/isletme/stok": "Süsleme & Malzeme", "/isletme/personel": "Şoförler & Ödemeler", "/isletme/isler": "İş Emirleri", "/isletme/operasyon": "Görevler" },
    calendarText: "Hangi araç hangi gün hangi işte görün; boş güne tıklayıp iş ekleyin.",
    boardTitle: "Araç doluluk panosu",
    titlePlaceholder: "Ayşe & Mehmet · Gelin arabası",
    resourceKind: "vehicle",
    resourceLabel: "Araç",
    resourcePlaceholder: "Beyaz klasik · 34 ABC 123",
    resourceHint: "Araçlarınızı tanımlayın. Aynı araç aynı saatte iki işe verilmez; yıkama ve hazırlık süresini tampon olarak ekleyebilirsiniz.",
    appointmentText: "Araç gösterme, süsleme veya sözleşme randevularınızı ekleyin.",
    staffPlaceholder: "Şoför",
    staffText: "Şoförlerinizi ve süsleme ekibinizi ekleyin. Panel hesabı olmaları gerekmez; puantaj ve ödemeleri buradan tutarsınız.",
    stockPlaceholder: "Araç süsleme seti",
    stockText: "Süsleme seti, kurdele, yapay çiçek ve bakım malzemesi gibi kalemleri ekleyin.",
    supplierText: "Servis, yıkama, çiçekçi ve lastik firmalarınızı ekleyin.",
    taskPlaceholder: "Aracı yıkat ve süsle",
    expensePlaceholder: "Yakıt",
    contract: { ...SALON.contract, title: "ARAÇ TAHSİS VE TRANSFER SÖZLEŞMESİ", subject: `Bu sözleşme, {tarih} tarihinde {saat} saatleri arasında "{etkinlik}" için ayrılan aracın ({salon}) kullanım koşullarını düzenler. Kayıt no: {rezervasyon_no}`, clauseTitle: "GÜZERGÂH VE KULLANIM", clause: "Alınış ve bırakılış adresleri, kilometre sınırı, şoför ve yakıt koşulları taraflarca aşağıya yazılır." },
  },
  ikram: {
    ...SALON,
    key: "ikram",
    label: "Davetiye, pasta ve ikram",
    nav: { "/isletme/takvim": "Sipariş & Teslim Takvimi", "/isletme/urunler": "Ürün & Paketler", "/isletme/stok": "Malzeme & Stok", "/isletme/isler": "Sipariş Takibi", "/isletme/operasyon": "Görevler" },
    calendarText: "Siparişlerinizi teslim gününe göre görün; boş güne tıklayıp sipariş ekleyin.",
    boardTitle: "Teslim panosu",
    sessions: DAY,
    titlePlaceholder: "Ayşe & Mehmet · 3 katlı pasta",
    resourceKind: "team",
    resourceLabel: "Üretim / teslim ekibi",
    resourcePlaceholder: "Teslimat aracı",
    resourceHint: "Aynı anda tek işe ayrılan ekip veya araçlarınızı tanımlayın. Günde birden çok sipariş alıyorsanız aşağıdaki eşzamanlı hizmet sayısını artırmanız yeterli.",
    appointment: "tasting",
    appointmentText: "Tadım, tasarım görüşmesi veya teslim randevularınızı ekleyin.",
    staffPlaceholder: "Pasta ustası, tasarımcı, kurye…",
    staffText: "Usta, tasarımcı, paketleme ve teslimat ekibinizi ekleyin. Panel hesabı olmaları gerekmez; puantaj ve ödemeleri buradan tutarsınız.",
    stockPlaceholder: "Davetiye zarfı (krem)",
    stockText: "Kâğıt, zarf, kurdele, un, çikolata ve ambalaj gibi kalemleri ekleyin. Kritik seviyeye düşenler burada uyarı verir.",
    supplierText: "Kâğıt, matbaa, gıda ve ambalaj aldığınız firmaları ekleyin.",
    taskPlaceholder: "Davetiye tasarımını onaya gönder",
    expensePlaceholder: "Ambalaj",
    contract: { ...SALON.contract, title: "SİPARİŞ SÖZLEŞMESİ", subject: `Bu sözleşme, {tarih} tarihinde teslim edilecek "{etkinlik}" siparişinin koşullarını düzenler. Sipariş no: {rezervasyon_no}`, clauseTitle: "ADET, TASARIM ONAYI VE TESLİM", clause: "Ürün adedi, onaylanan tasarım ve teslim adresi taraflarca aşağıya yazılır. Üretim, müşterinin tasarım onayından sonra başlar." },
  },
  kuyumcu: {
    ...SALON,
    key: "kuyumcu",
    label: "Kuyumcu ve takı",
    nav: { "/isletme/takvim": "Sipariş & Randevu Takvimi", "/isletme/urunler": "Ürün & Setler", "/isletme/stok": "Ürün Stoku", "/isletme/isler": "Sipariş & Emanet", "/isletme/operasyon": "Görevler" },
    secondary: ["/isletme/is-ortaklari"],
    calendarText: "Alyans ve set siparişlerini teslim gününe göre görün; boş güne tıklayıp sipariş ekleyin.",
    boardTitle: "Teslim panosu",
    sessions: DAY,
    titlePlaceholder: "Ayşe & Mehmet · Alyans siparişi",
    resourceKind: "team",
    resourceLabel: "Danışman",
    resourcePlaceholder: "Mağaza danışmanı",
    resourceHint: "Randevuyla çalışan danışmanlarınızı tanımlayabilirsiniz. Günde birden çok sipariş alıyorsanız aşağıdaki eşzamanlı hizmet sayısını artırın.",
    appointmentText: "Alyans ölçüsü, set seçimi veya teslim randevularınızı ekleyin.",
    staffPlaceholder: "Satış danışmanı, usta…",
    staffText: "Satış danışmanı ve ustalarınızı ekleyin. Panel hesabı olmaları gerekmez; puantaj ve ödemeleri buradan tutarsınız.",
    stockPlaceholder: "Alyans kutusu",
    stockText: "Kutu, ambalaj ve adetle takip ettiğiniz ürünleri ekleyin. Stok adet üzerinden tutulur.",
    supplierText: "Atölye, toptancı ve ambalaj firmalarınızı ekleyin.",
    taskPlaceholder: "Alyans içi yazısını atölyeye bildir",
    expensePlaceholder: "Atölye işçiliği",
    contract: { ...SALON.contract, title: "TAKI SİPARİŞ SÖZLEŞMESİ", subject: `Bu sözleşme, {tarih} tarihinde teslim edilecek "{etkinlik}" siparişinin koşullarını düzenler. Sipariş no: {rezervasyon_no}`, clauseTitle: "AYAR, GRAM VE FİYAT", clause: "Ürünlerin ayarı, gramı, işçiliği ve fiyatın hangi tarihteki altın değerine göre belirlendiği taraflarca aşağıya yazılır." },
  },
  balayi: {
    ...SALON,
    key: "balayi",
    label: "Balayı ve seyahat",
    nav: { "/isletme/takvim": "Tur & Seyahat Takvimi", "/isletme/urunler": "Tur & Balayı Paketleri", "/isletme/isler": "Satıştan Dönüşe", "/isletme/operasyon": "Görevler", "/isletme/is-ortaklari": "Oteller & İş Ortakları" },
    secondary: ["/isletme/stok"],
    calendarText: "Satışlarınızı gidiş tarihine göre görün; boş güne tıklayıp satış ekleyin.",
    boardTitle: "Seyahat panosu",
    sessions: [{ key: "gun", label: "Gün", start: "00:00", end: "23:59" }],
    titlePlaceholder: "Ayşe & Mehmet · Maldivler 7 gece",
    resourceKind: "room",
    resourceLabel: "Oda / kontenjan",
    resourcePlaceholder: "Deniz manzaralı oda",
    resourceHint: "Size ayrılmış oda veya kontenjan varsa tanımlayın. Aynı gün birden çok satış yapıyorsanız aşağıdaki eşzamanlı hizmet sayısını artırın.",
    appointmentText: "Tur görüşmesi, vize evrakı veya sözleşme randevularınızı ekleyin.",
    staffPlaceholder: "Satış danışmanı, operasyon…",
    staffText: "Satış ve operasyon ekibinizi ekleyin. Panel hesabı olmaları gerekmez; puantaj ve ödemeleri buradan tutarsınız.",
    stockPlaceholder: "Seyahat dosyası",
    stockText: "Seyahat dosyası, bagaj etiketi gibi adetle takip ettiğiniz malzemeyi ekleyin.",
    supplierText: "Otel, transfer ve havayolu firmalarınızı ekleyin.",
    taskPlaceholder: "Otel onay yazısını iste",
    expensePlaceholder: "Otel ödemesi",
    contract: { ...SALON.contract, title: "BALAYI / TUR SATIŞ BİLGİ FORMU", subject: `Bu belge, {tarih} gidiş tarihli "{etkinlik}" satışına ilişkin bilgileri içerir. Kayıt no: {rezervasyon_no}. Paket tur satışlarında mevzuatın gerektirdiği sözleşme ayrıca düzenlenir.`, clauseTitle: "YOLCU VE KONAKLAMA", clause: "Yolcu sayısı: {kisi}. Otel, oda tipi, pansiyon, ulaşım ve vize bilgileri taraflarca aşağıya yazılır." },
  },
  ev: {
    ...SALON,
    key: "ev",
    label: "Çeyiz, mobilya ve ev",
    nav: { "/isletme/takvim": "Teslimat & Montaj Takvimi", "/isletme/urunler": "Ürün & Paketler", "/isletme/stok": "Ürün Stoku", "/isletme/isler": "Sipariş & Teslimat", "/isletme/operasyon": "Görevler" },
    calendarText: "Teslimat ve montajları güne göre görün; boş güne tıklayıp teslimat ekleyin.",
    boardTitle: "Teslimat panosu",
    sessions: [
      { key: "sabah", label: "Sabah", start: "08:00", end: "13:00" },
      { key: "ogleden-sonra", label: "Öğleden sonra", start: "13:00", end: "20:00" },
    ],
    titlePlaceholder: "Yılmaz ailesi · Yatak odası teslimatı",
    resourceKind: "vehicle",
    resourceLabel: "Teslimat aracı / ekip",
    resourcePlaceholder: "1. Teslimat ekibi",
    resourceHint: "Teslimat araçlarınızı ve montaj ekiplerinizi tanımlayın. Aynı ekibe aynı saatte ikinci teslimat yazılmaz.",
    appointmentText: "Ölçü alma, mağaza görüşmesi veya montaj randevularınızı ekleyin.",
    staffPlaceholder: "Satış danışmanı, montaj, şoför…",
    staffText: "Satış, depo, montaj ve teslimat ekibinizi ekleyin. Panel hesabı olmaları gerekmez; puantaj ve ödemeleri buradan tutarsınız.",
    stockPlaceholder: "Nevresim takımı (çift kişilik)",
    stockText: "Ürünlerinizi ve yedek parçaları ekleyin. Kritik seviyeye düşenler burada uyarı verir.",
    supplierText: "Üretici, toptancı ve nakliye firmalarınızı ekleyin.",
    taskPlaceholder: "Montaj ekibini müşteriye bildir",
    expensePlaceholder: "Nakliye",
    contract: { ...SALON.contract, title: "SATIŞ VE TESLİMAT SÖZLEŞMESİ", subject: `Bu sözleşme, {tarih} tarihinde teslim edilecek "{etkinlik}" satışının koşullarını düzenler. Sipariş no: {rezervasyon_no}`, clauseTitle: "ÜRÜN, TESLİMAT VE MONTAJ", clause: "Ürün listesi, teslimat adresi, montaj ve garanti koşulları taraflarca aşağıya yazılır." },
  },
  genel: {
    ...SALON,
    key: "genel",
    label: "Diğer hizmetler",
    calendarText: "Doluluğunuzu görün, boş güne tıklayıp rezervasyon açın.",
    boardTitle: "Doluluk panosu",
    titlePlaceholder: "Ayşe & Mehmet",
    resourceKind: "team",
    resourceLabel: "Kaynak",
    resourcePlaceholder: "1. Ekip",
    resourceHint: "Aynı anda tek işe ayrılan ekip, araç, oda veya ekipmanınızı tanımlayın. Çifte rezervasyon koruması bunlar üzerinden çalışır.",
    appointmentText: "Görüşme veya sözleşme imzası randevularınızı ekleyin.",
    staffPlaceholder: "Uzman, asistan…",
    staffText: "Ekibinizi ekleyin. Panel hesabı olmaları gerekmez; puantaj ve ödemeleri buradan tutarsınız.",
    stockPlaceholder: "Malzeme adı",
    stockText: "Takip ettiğiniz malzeme ve ekipmanı ekleyin. Kritik seviyeye düşenler burada uyarı verir.",
    supplierText: "Düzenli alışveriş yaptığınız firmaları ekleyin.",
    taskPlaceholder: "Müşteriyi ara",
    expensePlaceholder: "Malzeme",
    contract: { ...SALON.contract, title: "HİZMET SÖZLEŞMESİ", subject: `Bu sözleşme, {tarih} tarihinde {saat} saatleri arasında verilecek "{etkinlik}" hizmetinin koşullarını düzenler. Kayıt no: {rezervasyon_no}`, clauseTitle: "HİZMETİN KAPSAMI", clause: "Hizmetin kapsamı taraflarca aşağıya yazılır." },
  },
};

export const PROFESSION_OPTIONS = Object.keys(PACKAGE_KINDS)
  .filter((k) => k in PROFESSIONS)
  .map((k) => ({ key: k, label: PROFESSIONS[k].label }));

export const getProfession = (key: string | null | undefined): Profession => PROFESSIONS[key ?? ""] ?? PROFESSIONS.genel;

/** Gizlenebilen modüller. Genel Bakış, Bugün, Takvim, Müşteriler, Finans ve Ayarlar her zaman menüdedir. */
export const OPTIONAL_MODULES = [
  "/isletme/asistan",
  "/isletme/teklifler",
  "/isletme/mesajlar",
  "/isletme/whatsapp",
  "/isletme/urunler",
  "/isletme/pazarlama",
  "/isletme/yorumlar",
  "/isletme/operasyon",
  "/isletme/personel",
  "/isletme/stok",
  "/isletme/is-ortaklari",
  "/isletme/belgeler",
  "/isletme/raporlar",
];

type Settings = Record<string, unknown> | null | undefined;

/** Firma ayarında elle seçilmiş meslek; yoksa null (kategoriden bulunur). */
export function chosenProfession(settings: Settings): string | null {
  const v = settings?.profession;
  return typeof v === "string" && v in PROFESSIONS ? v : null;
}

/** "Diğer bölümler" altında duracak modüller: firma seçtiyse onun listesi, yoksa mesleğin varsayılanı. */
export function secondaryModules(settings: Settings, p: Profession): string[] {
  const v = settings?.secondaryModules;
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && OPTIONAL_MODULES.includes(x)) : p.secondary;
}

/** Menüyü mesleğe göre adlandırır ve ikinci plandakileri sona, "Diğer bölümler" grubuna alır. */
export function navForProfession<T extends { href: string; label: string; group?: string }>(items: T[], p: Profession, secondary: string[]): T[] {
  // İş adımları tanımlı olmayan meslekte boş bir takip sayfası gösterilmez
  const named = items.filter((it) => (it.href !== "/isletme/isler" || p.key in JOB_SHEETS) && (it.href !== "/isletme/randevular" || p.key in BOOKING)).map((it) => ({ ...it, label: p.nav[it.href] ?? it.label }));
  return [...named.filter((it) => !secondary.includes(it.href)), ...named.filter((it) => secondary.includes(it.href)).map((it) => ({ ...it, group: "Diğer bölümler" }))];
}

/** Mesleğin örnek sözleşme metni (firma kendi şablonunu kaydedene kadar kullanılır). */
export function contractFor(p: Profession): string {
  const c = p.contract;
  return `${c.title}

1. TARAFLAR
Hizmet veren: {unvan} ({isletme}), {vergi}
Müşteri: {musteri}, Telefon: {telefon}

2. KONU
${c.subject}

3. ${c.clauseTitle}
${c.clause}

4. ÜCRET VE ÖDEME
Toplam bedel {tutar}'dir. Sözleşme imzasında {kapora} kapora alınır. Kalan tutar aşağıdaki plana göre ödenir:
{odeme_plani}

5. İPTAL VE ERTELEME
İptal ve erteleme koşulları taraflarca aşağıya yazılır.

6. YÜRÜRLÜK
İşbu sözleşme {bugun} tarihinde iki nüsha olarak düzenlenmiş ve taraflarca okunarak imzalanmıştır.`;
}
