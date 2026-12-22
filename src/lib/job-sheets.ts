import { parseTRYToKurus } from "@/lib/money";

/**
 * Mesleğe özel iş föyü tanımları: hangi adımlar izlenir, hangi bilgiler yazılır, çıktı hangi adla alınır.
 * Yeni meslek eklemek için JOB_SHEETS'e bir tanım yazmak yeterlidir; tablo değişmez. Saf modül.
 */
export type JobStep = {
  key: string;
  label: string;
  /** Hedef gün: işin başladığı ya da bittiği güne göre kaç gün */
  from: "start" | "end";
  days: number;
};
/** staff: firmanın personel listesinden seçilir. internal sütun ekibe verilen çıktıda görünmez. */
export type JobColumn = { key: string; label: string; type?: "text" | "time" | "money" | "staff"; placeholder?: string; wide?: boolean; internal?: boolean };
export type JobField = { key: string; label: string; type: "text" | "textarea" | "number" | "money" | "date" | "select" | "rows"; options?: string[]; columns?: JobColumn[]; placeholder?: string; hint?: string; internal?: boolean };
export type JobSection = { title: string; icon: string; fields: JobField[] };
export type JobSheet = { title: string; text: string; steps: JobStep[]; sections: JobSection[]; perGuest?: boolean; measurements?: boolean; /** Etkinliğe malzeme ayırma ve yükleme listesi */ materials?: { /** Yükleme ve dönüş yapılınca işaretlenen adımlar */ load?: string; back?: string }; /** Çiftin bağlantıdan onayladığı tasarım */ design?: { title: string; after: string } };

export const MAX_ROWS = 60;

const step = (key: string, label: string, days: number, from: "start" | "end" = "start"): JobStep => ({ key, label, days, from });

export const JOB_SHEETS: Record<string, JobSheet> = {
  gelinlik: {
    title: "Kıyafet föyü",
    text: "Prova, tadilat, teslim ve iade bilgileri. Atölyeye çıktısını verebilirsiniz.",
    measurements: true,
    steps: [
      step("olcu", "Ölçü alındı", -60),
      step("prova1", "İlk prova yapıldı", -30),
      step("tadilat", "Tadilat bitti", -14),
      step("prova2", "Son prova yapıldı", -7),
      step("teslim", "Müşteriye teslim edildi", 0),
      step("iade", "İade alındı", 0, "end"),
      step("temizlik", "Temizlik ve bakım yapıldı", 3, "end"),
    ],
    sections: [
      { title: "Kıyafet", icon: "Shirt", fields: [
        { key: "islem", label: "İşlem", type: "select", options: ["Kiralama", "Satış", "Dikim"] },
        { key: "model", label: "Model ve beden", type: "text", placeholder: "Prenses model, 38 beden, kırık beyaz" },
        { key: "aksesuar", label: "Birlikte verilenler", type: "textarea", placeholder: "Duvak, taç, tarlatan, kılıf" },
        { key: "tadilat", label: "Tadilat notu", type: "textarea", placeholder: "Bel 2 cm daraltılacak, etek boyu topukluya göre alınacak" },
      ] },
      { title: "Depozito", icon: "Wallet", fields: [
        { key: "depozito", label: "Depozito (₺)", type: "money", internal: true, hint: "kasaya yazılmaz" },
        { key: "depozitoDurum", label: "Durumu", type: "select", options: ["Alınmadı", "Alındı", "İade edildi", "Kesinti yapıldı"], internal: true },
        { key: "iadeNotu", label: "İadede görülen durum", type: "textarea", placeholder: "Etekte küçük leke, taç eksiksiz", internal: true },
      ] },
    ],
  },
  fotograf: {
    title: "Çekim föyü",
    text: "Çekim planı, ekip ve teslim edilecekler. Ekibe çıktısını verebilirsiniz.",
    steps: [
      step("plan", "Çekim planı müşteriyle konuşuldu", -7),
      step("cekim", "Çekim yapıldı", 0),
      step("yedek", "Dosyalar yedeklendi", 1, "end"),
      step("secim", "Müşteri fotoğraflarını seçti", 21, "end"),
      step("duzenleme", "Düzenleme ve kurgu bitti", 35, "end"),
      step("onay", "Albüm tasarımı onaylandı", 45, "end"),
      step("baski", "Albüm baskıdan geldi", 60, "end"),
      step("teslim", "Müşteriye teslim edildi", 70, "end"),
    ],
    sections: [
      { title: "Çekim planı", icon: "Camera", fields: [
        { key: "yer", label: "Çekim yerleri", type: "textarea", placeholder: "Gelin evi, sahil, düğün salonu" },
        { key: "ekip", label: "Ekip", type: "text", placeholder: "2 fotoğrafçı, 1 kameraman, drone" },
        { key: "akis", label: "Saat saat plan", type: "rows", columns: [{ key: "saat", label: "Saat", type: "time" }, { key: "is", label: "Yapılacak", wide: true, placeholder: "Gelin hazırlığı" }, { key: "yer", label: "Yer", placeholder: "Kuaför" }] },
        { key: "istek", label: "Mutlaka çekilecekler", type: "textarea", placeholder: "Dede ile fotoğraf, yüzük detayı" },
      ] },
      { title: "Teslim edilecekler", icon: "Package", fields: [
        { key: "album", label: "Albüm", type: "text", placeholder: "30×80 panoramik, 20 sayfa, 2 aile albümü" },
        { key: "adet", label: "Düzenlenecek fotoğraf sayısı", type: "number" },
        { key: "video", label: "Video", type: "text", placeholder: "5 dakikalık klip ve tam kayıt" },
        { key: "izin", label: "Paylaşım izni", type: "select", options: ["Sorulmadı", "Yazılı izin var", "İzin yok"] },
      ] },
    ],
  },
  salon: {
    title: "Etkinlik föyü",
    text: "Mutfak, servis ve organizasyon ekibi için tek sayfa etkinlik planı.",
    perGuest: true,
    materials: {},
    steps: [
      step("menu", "Menü kesinleşti", -14),
      step("kisi", "Kesin kişi sayısı alındı", -7),
      step("masa", "Masa düzeni hazırlandı", -5),
      step("siparis", "Malzeme siparişi verildi", -4),
      step("foy", "Föy mutfağa ve servise verildi", -1),
      step("kurulum", "Salon kuruldu", 0),
    ],
    sections: [
      { title: "Menü", icon: "UtensilsCrossed", fields: [
        { key: "menu", label: "Menü adı", type: "text", placeholder: "Gold menü" },
        { key: "yemek", label: "Servis edilecekler", type: "rows", columns: [{ key: "sira", label: "Bölüm", placeholder: "Ana yemek" }, { key: "ne", label: "Ne verilecek", wide: true, placeholder: "Et sote, pilav" }] },
        { key: "ozelMenu", label: "Özel menü ve alerji", type: "textarea", placeholder: "4 vejetaryen, 2 glutensiz, 12 çocuk menüsü" },
        { key: "icecek", label: "İçecek ve pasta", type: "textarea", placeholder: "Sınırsız meşrubat, 5 katlı pasta saat 22.00" },
      ] },
      { title: "Salon düzeni", icon: "LayoutGrid", fields: [
        { key: "masaSayisi", label: "Masa sayısı", type: "number" },
        { key: "duzen", label: "Masa ve süsleme", type: "textarea", placeholder: "10 kişilik yuvarlak masa, beyaz örtü, pudra kuşak" },
        { key: "disFirma", label: "Dışarıdan gelecek firmalar", type: "textarea", placeholder: "Orkestra 18.00, fotoğrafçı 17.30" },
      ] },
      { title: "Gün akışı", icon: "Clock", fields: [
        { key: "akis", label: "Saat saat akış", type: "rows", columns: [{ key: "saat", label: "Saat", type: "time" }, { key: "is", label: "Ne olacak", wide: true, placeholder: "Gelin ve damat girişi" }, { key: "kim", label: "Sorumlu", placeholder: "Salon şefi" }] },
        { key: "not", label: "Ekibe not", type: "textarea" },
      ] },
    ],
  },
  kuafor: {
    title: "Randevu föyü",
    text: "Gelin ve yakınlarının saat, hizmet ve personel listesi.",
    steps: [
      step("liste", "Kişi ve hizmet listesi kesinleşti", -7),
      step("prova", "Deneme yapıldı", -7),
      step("hazirlik", "Ürün ve aksesuar hazırlandı", -1),
      step("tamam", "Hizmet tamamlandı", 0),
    ],
    sections: [
      { title: "Kişiler", icon: "Users", fields: [
        { key: "kisiler", label: "Gelin ve yakınları", type: "rows", columns: [{ key: "saat", label: "Saat", type: "time" }, { key: "ad", label: "Kim", placeholder: "Gelin" }, { key: "hizmet", label: "Hizmet", wide: true, placeholder: "Gelin saçı ve makyajı" }, { key: "personel", label: "Yapacak kişi", type: "staff" }, { key: "tutar", label: "Ücret (₺)", type: "money", placeholder: "3.500", internal: true }] },
      ] },
      { title: "Hazırlık", icon: "Brush", fields: [
        { key: "yer", label: "Nerede yapılacak", type: "text", placeholder: "Salonda / otelde, oda 204" },
        { key: "cikis", label: "Hazır olma saati", type: "text", placeholder: "15.30" },
        { key: "model", label: "Saç ve makyaj modeli", type: "textarea", placeholder: "Dağınık topuz, doğal makyaj" },
        { key: "alerji", label: "Alerji ve hassasiyet", type: "text" },
        { key: "aksesuar", label: "Getirilecek aksesuar", type: "textarea", placeholder: "Taç ve duvak gelinden gelecek" },
      ] },
    ],
  },
  organizasyon: {
    title: "Kurulum föyü",
    text: "Kurulum planı, konsept ve ekip bilgileri. Kurulum ekibine çıktısını verebilirsiniz.",
    materials: { load: "yukleme", back: "donus" },
    design: { title: "Konsept tasarımı", after: "Onayladıktan sonra malzeme ve çiçek siparişi verilir." },
    steps: [
      step("kesif", "Mekân görüldü, ölçü alındı", -21),
      step("onay", "Konsept müşteriyle onaylandı", -14),
      step("malzeme", "Malzeme listesi hazırlandı", -7),
      step("cicek", "Çiçek ve dış siparişler verildi", -5),
      step("yukleme", "Malzeme araca yüklendi", 0),
      step("kurulum", "Kurulum tamamlandı", 0),
      step("sokum", "Söküm yapıldı", 0, "end"),
      step("donus", "Malzeme sayılıp depoya alındı", 1, "end"),
    ],
    sections: [
      { title: "Konsept", icon: "Flower2", fields: [
        { key: "konsept", label: "Konsept ve renkler", type: "textarea", placeholder: "Pudra ve altın, canlı çiçekli yol, asma tavan" },
        { key: "cicek", label: "Çiçek listesi", type: "textarea", placeholder: "80 dal gül, 40 dal ortanca, okaliptüs" },
        { key: "disFirma", label: "Dışarıdan gelecekler", type: "textarea", placeholder: "Çiçekçi 10.00, ışık firması 12.00" },
      ] },
      { title: "Kurulum planı", icon: "MapPin", fields: [
        { key: "yer", label: "Kurulum yeri", type: "textarea", placeholder: "Sahil düğün alanı, arka kapıdan giriş" },
        { key: "yetkili", label: "Mekândaki yetkili", type: "text", placeholder: "Ahmet Bey" },
        { key: "akis", label: "Saat saat plan", type: "rows", columns: [{ key: "saat", label: "Saat", type: "time" }, { key: "is", label: "Yapılacak", wide: true, placeholder: "Taht ve fon kurulumu" }, { key: "kim", label: "Sorumlu", type: "staff" }] },
        { key: "not", label: "Ekibe not", type: "textarea", placeholder: "Duvara çivi çakılmayacak" },
      ] },
    ],
  },
  muzik: {
    title: "Sahne föyü",
    text: "Sahne akışı, kadro ve teknik ihtiyaç. Müzisyenlere ve teknik ekibe çıktısını verebilirsiniz.",
    materials: { load: "ekipman", back: "donus" },
    steps: [
      step("sarki", "Şarkı listesi çiftten alındı", -14),
      step("kadro", "Kadro kesinleşti", -10),
      step("teknik", "Sahne, ses ve elektrik mekânla konuşuldu", -7),
      step("ekipman", "Ekipman araca yüklendi", 0),
      step("ses", "Ses kontrolü yapıldı", 0),
      step("sahne", "Sahne tamamlandı", 0, "end"),
      step("donus", "Ekipman depoya döndü", 1, "end"),
      step("odeme", "Müzisyen ücretleri ödendi", 3, "end"),
    ],
    sections: [
      { title: "Kadro", icon: "UsersRound", fields: [
        { key: "kadro", label: "Sahneye çıkacaklar", type: "rows", columns: [{ key: "personel", label: "Kim", type: "staff", placeholder: "Mert" }, { key: "gorev", label: "Görev", wide: true, placeholder: "Solist" }, { key: "ucret", label: "İş başı ücret (₺)", type: "money", placeholder: "4.000", internal: true }] },
      ] },
      { title: "Sahne", icon: "Music", fields: [
        { key: "kurulum", label: "Kurulum ve ses kontrolü saati", type: "text", placeholder: "Kurulum 15.00, ses kontrolü 17.00" },
        { key: "akis", label: "Sahne akışı", type: "rows", columns: [{ key: "saat", label: "Saat", type: "time" }, { key: "is", label: "Bölüm", wide: true, placeholder: "Yemek müziği, akustik" }, { key: "not", label: "Not", placeholder: "Kısık ses" }] },
        { key: "teknik", label: "Teknik ihtiyaç", type: "textarea", placeholder: "4 monitör, 6 mikrofon, 3 faz elektrik" },
        { key: "kiyafet", label: "Kıyafet", type: "text", placeholder: "Siyah takım" },
        { key: "not", label: "Ekibe not", type: "textarea", placeholder: "Müzik saat 23.00'te bitecek" },
      ] },
    ],
  },
  ulasim: {
    title: "İş emri föyü",
    text: "Şoföre verilecek tek sayfa: araç, saat, adres ve süsleme.",
    steps: [
      step("sofor", "Şoför belirlendi", -7),
      step("susleme", "Süsleme müşteriyle konuşuldu", -7),
      step("emir", "İş emri şoföre verildi", -1),
      step("hazir", "Araç yıkandı ve süslendi", 0),
      step("tamam", "İş tamamlandı", 0, "end"),
      step("kontrol", "Araç kontrol edildi, kilometre yazıldı", 1, "end"),
    ],
    sections: [
      { title: "Şoför", icon: "UserRound", fields: [
        { key: "kadro", label: "Görevli", type: "rows", columns: [{ key: "personel", label: "Şoför", type: "staff", placeholder: "Hasan" }, { key: "gorev", label: "Görev", wide: true, placeholder: "Gelin arabası" }, { key: "ucret", label: "İş başı ücret (₺)", type: "money", placeholder: "1.500", internal: true }] },
      ] },
      { title: "Yol planı", icon: "Route", fields: [
        { key: "akis", label: "Duraklar", type: "rows", columns: [{ key: "saat", label: "Saat", type: "time" }, { key: "yer", label: "Adres", wide: true, placeholder: "Gelin evi, Karaköy Cad. 12" }, { key: "is", label: "Ne yapılacak", placeholder: "Gelin alınacak" }] },
        { key: "susleme", label: "Süsleme", type: "textarea", placeholder: "Beyaz tül, kaput üstü canlı çiçek, plaka yazısı" },
        { key: "yolcu", label: "Yolcu sayısı", type: "number" },
        { key: "not", label: "Şoföre not", type: "textarea", placeholder: "Çekim için sahilde 1 saat beklenecek" },
      ] },
      { title: "Dönüşte yazılacaklar", icon: "Car", fields: [
        { key: "kmCikis", label: "Çıkış kilometresi", type: "number", internal: true },
        { key: "kmDonus", label: "Dönüş kilometresi", type: "number", internal: true },
        { key: "yakit", label: "Yakıt (₺)", type: "money", internal: true, hint: "kasaya yazılmaz" },
      ] },
    ],
  },
  ikram: {
    title: "Sipariş föyü",
    text: "Üretim ve teslim bilgileri. Atölyeye veya mutfağa çıktısını verebilirsiniz.",
    design: { title: "Tasarım onayı", after: "Onayladıktan sonra üretime başlanır." },
    steps: [
      step("bilgi", "Yazılar ve sipariş bilgisi alındı", -30),
      step("tasarim", "Tasarım hazırlandı", -25),
      step("onay", "Tasarım müşteri tarafından onaylandı", -20),
      step("malzeme", "Malzeme tamamlandı", -7),
      step("uretim", "Üretim bitti", -1),
      step("teslim", "Teslim edildi", 0),
    ],
    sections: [
      { title: "Sipariş", icon: "Package", fields: [
        { key: "urunler", label: "Ürünler", type: "rows", columns: [{ key: "ne", label: "Ürün", placeholder: "3 katlı pasta" }, { key: "adet", label: "Adet", placeholder: "1" }, { key: "detay", label: "Ayrıntı", wide: true, placeholder: "Çilekli, beyaz şeker hamuru" }] },
        { key: "yazi", label: "Üzerindeki yazı", type: "textarea", placeholder: "Ayşe & Mehmet, 12 Haziran 2027 saat 19.00" },
        { key: "alerji", label: "Alerji ve özel istek", type: "text", placeholder: "Fıstıksız" },
      ] },
      { title: "Teslim", icon: "Truck", fields: [
        { key: "adres", label: "Teslim yeri", type: "textarea", placeholder: "Kristal Salon, mutfak girişi" },
        { key: "alacak", label: "Teslim alacak kişi", type: "text" },
        { key: "not", label: "Üretime not", type: "textarea", placeholder: "Taşırken katlar ayrı kutuda" },
      ] },
    ],
  },
};

export const getJobSheet = (profession: string): JobSheet | null => JOB_SHEETS[profession] ?? null;

export const MEASURES: { key: string; label: string }[] = [
  { key: "beden", label: "Beden" },
  { key: "gogus", label: "Göğüs (cm)" },
  { key: "gogusAlti", label: "Göğüs altı (cm)" },
  { key: "bel", label: "Bel (cm)" },
  { key: "kalca", label: "Kalça (cm)" },
  { key: "omuz", label: "Omuz (cm)" },
  { key: "kol", label: "Kol boyu (cm)" },
  { key: "boy", label: "Boy (cm)" },
  { key: "etek", label: "Etek / paça boyu (cm)" },
  { key: "topuk", label: "Topuk (cm)" },
  { key: "yaka", label: "Yaka (cm)" },
  { key: "ayakkabi", label: "Ayakkabı no" },
];

export type SheetRow = Record<string, string>;
export type SheetData = Record<string, string | SheetRow[]>;

/** Formdan gelen değerleri tanıma göre temizler; tanımda olmayan alanlar kayıttaki hâliyle korunur. */
export function cleanSheet(sheet: JobSheet, get: (key: string) => string, before: Record<string, unknown> = {}): { data: SheetData } | { field: string; message: string } {
  const out = { ...before } as SheetData;
  for (const f of sheet.sections.flatMap((x) => x.fields)) {
    const raw = get(f.key).trim();
    if (f.type === "rows") {
      let rows: unknown;
      try {
        rows = JSON.parse(raw || "[]");
      } catch {
        return { field: f.key, message: "Liste okunamadı, sayfayı yenileyip yeniden deneyin." };
      }
      if (!Array.isArray(rows)) return { field: f.key, message: "Liste okunamadı." };
      if (rows.length > MAX_ROWS) return { field: f.key, message: `En fazla ${MAX_ROWS} satır ekleyebilirsiniz.` };
      out[f.key] = rows
        .map((r) => Object.fromEntries(f.columns!.map((c) => [c.key, String((r as SheetRow)?.[c.key] ?? "").trim().slice(0, 200)])))
        .filter((r) => Object.values(r).some(Boolean));
      const bad = (out[f.key] as SheetRow[]).find((r) => f.columns!.some((c) => c.type === "money" && r[c.key] && parseTRYToKurus(r[c.key]) === null));
      if (bad) return { field: f.key, message: "Ücret sütununa yalnızca tutar yazın (ör. 3.500)." };
      if (f.columns!.some((c) => c.type === "time")) (out[f.key] as SheetRow[]).sort((a, b) => (a.saat || "99").localeCompare(b.saat || "99"));
      continue;
    }
    if (raw && f.type === "select" && !f.options!.includes(raw)) return { field: f.key, message: "Listeden seçin." };
    if (raw && f.type === "number" && !/^\d{1,6}$/.test(raw)) return { field: f.key, message: "Sayı girin." };
    if (raw && f.type === "money" && !/^\d[\d.]{0,12}(,\d{1,2})?$/.test(raw)) return { field: f.key, message: "Geçerli bir tutar girin." };
    out[f.key] = raw.slice(0, f.type === "textarea" ? 2000 : 300);
  }
  return { data: out };
}

export const sheetText = (data: Record<string, unknown>, key: string) => (typeof data[key] === "string" ? (data[key] as string) : "");
export const sheetRows = (data: Record<string, unknown>, key: string): SheetRow[] => (Array.isArray(data[key]) ? (data[key] as SheetRow[]) : []);

const addDays = (day: string, n: number) => new Date(Date.parse(`${day}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
export type StepState = JobStep & { due: string; done: string | null; skipped: boolean; late: boolean };

/**
 * Adımların hedef günü ve durumu. Günler Türkiye takvimine göre YYYY-MM-DD verilir.
 * Geç alınan işte hedefler kayıt gününden önceye düşmesin diye en erken kayıttan 2 gün sonraya (iş daha yakınsa iş gününe) çekilir.
 */
export function stepStates(sheet: JobSheet, steps: Record<string, string>, startDay: string, endDay: string, today: string, createdDay?: string): StepState[] {
  const grace = createdDay && addDays(createdDay, 2) < startDay ? addDays(createdDay, 2) : createdDay && createdDay < startDay ? startDay : "";
  return sheet.steps.map((x) => {
    const v = steps[x.key];
    const target = addDays(x.from === "start" ? startDay : endDay, x.days);
    const due = target < grace ? grace : target;
    const skipped = v === "skip";
    return { ...x, due, done: v && !skipped ? v : null, skipped, late: !v && due < today };
  });
}

export type PerGuest = { name: string; qty: number; unit: string };

export function perGuestFromSettings(settings: Record<string, unknown> | null | undefined): PerGuest[] {
  const v = settings?.perGuest;
  return Array.isArray(v) ? v.filter((x): x is PerGuest => !!x && typeof x.name === "string" && typeof x.qty === "number" && typeof x.unit === "string") : [];
}

/** Kişi sayısından toplam ihtiyaç. Adetler yukarı yuvarlanır, gram ve mililitre büyük birime çevrilir. */
export function materialNeed(p: PerGuest, guests: number): string {
  const total = p.qty * guests;
  const fmt = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 2 });
  if (p.unit === "gram" && total >= 1000) return `${fmt(total / 1000)} kg`;
  if (p.unit === "ml" && total >= 1000) return `${fmt(total / 1000)} litre`;
  // Kayan nokta artığı (0,1 × 30 = 3,0000000004) bir fazla adet yazdırmasın
  return p.unit === "adet" ? `${fmt(Math.ceil(total - 1e-9))} adet` : `${fmt(total)} ${p.unit}`;
}
