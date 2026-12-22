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
export type JobSheet = { title: string; text: string; steps: JobStep[]; sections: JobSection[]; perGuest?: boolean; measurements?: boolean };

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
