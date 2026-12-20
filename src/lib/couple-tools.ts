/**
 * Çiftlere ücretsiz araçlar: çeyiz listesi, nikâh işlemleri, prova takvimi, LCV hatırlatma.
 * Saf yardımcılar (sunucu, istemci ve testlerde ortak). Fiyat önerisi yapılmaz.
 */

// ───────────── Çeyiz listesi ─────────────

export const TROUSSEAU_CATEGORIES = ["Mutfak", "Yatak odası", "Banyo", "Salon", "Beyaz eşya ve elektronik", "Ev tekstili", "Kişisel", "Diğer"] as const;
export type TrousseauCategory = (typeof TROUSSEAU_CATEGORIES)[number];

export const TROUSSEAU_STATUS = { needed: "Alınacak", bought: "Alındı", gift: "Hediye geldi" } as const;
export type TrousseauStatus = keyof typeof TROUSSEAU_STATUS;
export const SIDES = { ortak: "Ortak", gelin: "Gelin tarafı", damat: "Damat tarafı" } as const;
export type Side = keyof typeof SIDES;

/**
 * Hazır başlangıç listesi: yaygın kalemler. Çift istediğini siler veya ekler; adetler varsayılan 1'dir.
 * Marka, model ve fiyat içermez.
 */
export const TROUSSEAU_STARTER: Record<Exclude<TrousseauCategory, "Diğer">, string[]> = {
  Mutfak: ["Yemek takımı", "Çatal bıçak takımı", "Tencere seti", "Tava seti", "Çay takımı", "Kahve takımı", "Bardak takımı", "Fırın kapları", "Saklama kapları", "Bıçak seti", "Kesme tahtası", "Çaydanlık", "Servis tabakları"],
  "Yatak odası": ["Yatak", "Nevresim takımı", "Yastık", "Yorgan", "Battaniye", "Yatak örtüsü", "Pike"],
  Banyo: ["Havlu seti", "Bornoz", "Banyo paspası", "Banyo aksesuar seti"],
  Salon: ["Halı", "Perde", "Kırlent", "Sehpa örtüsü", "Masa örtüsü"],
  "Beyaz eşya ve elektronik": ["Buzdolabı", "Çamaşır makinesi", "Bulaşık makinesi", "Fırın / ocak", "Elektrikli süpürge", "Ütü", "Çay makinesi", "Kahve makinesi", "Televizyon", "Mikrodalga fırın", "Blender / mutfak robotu"],
  "Ev tekstili": ["Mutfak havlusu", "Mutfak önlüğü", "Peçete", "Dantel / el işi örtüler"],
  Kişisel: ["Gecelik / pijama takımı", "Sabahlık", "Terlik"],
};

export type TrousseauRow = { status: string; quantity: number; amount: number | null; side: string; category: string };

export function summarizeTrousseau(items: TrousseauRow[]) {
  const out = { total: items.length, done: 0, needed: 0, spent: 0, planned: 0, percent: 0, byCategory: {} as Record<string, { total: number; done: number }> };
  for (const it of items) {
    const done = it.status === "bought" || it.status === "gift";
    if (done) out.done++;
    else out.needed++;
    if (it.amount) {
      if (it.status === "bought") out.spent += it.amount;
      else if (it.status === "needed") out.planned += it.amount;
    }
    const c = (out.byCategory[it.category] ??= { total: 0, done: 0 });
    c.total++;
    if (done) c.done++;
  }
  out.percent = items.length ? Math.round((out.done / items.length) * 100) : 0;
  return out;
}

/** Listeyi metin olarak paylaşmak için (WhatsApp / not). Tutarlar paylaşılmaz. */
export function trousseauShareText(items: { category: string; name: string; quantity: number; status: string }[], onlyNeeded = true) {
  const rows = items.filter((i) => !onlyNeeded || i.status === "needed");
  const byCat = new Map<string, string[]>();
  for (const r of rows) {
    const arr = byCat.get(r.category) ?? [];
    arr.push(`- ${r.name}${r.quantity > 1 ? ` (${r.quantity} adet)` : ""}${r.status !== "needed" ? " ✓" : ""}`);
    byCat.set(r.category, arr);
  }
  const ordered = [...byCat.entries()].sort((a, b) => TROUSSEAU_CATEGORIES.indexOf(a[0] as TrousseauCategory) - TROUSSEAU_CATEGORIES.indexOf(b[0] as TrousseauCategory));
  return [onlyNeeded ? "Çeyiz listemiz (alınacaklar)" : "Çeyiz listemiz", ...ordered.flatMap(([c, l]) => ["", `*${c}*`, ...l])].join("\n");
}

// ───────────── Nikâh işlemleri ─────────────

/**
 * Evlenme başvurusu belgeleri. Kaynak: Evlendirme Yönetmeliği md. 20, 22, 42 ve belediye evlendirme
 * memurluklarının duyuruları (2026-12 itibarıyla). Belediyeler arasında küçük farklar olabilir; uygulamada
 * çifte "başvuracağınız evlendirme dairesine teyit edin" uyarısı gösterilir.
 */
export const NIKAH_DOCS = [
  { key: "kimlik", label: "Fotoğraflı nüfus cüzdanı / T.C. kimlik kartı", detail: "Her iki taraf için asıl kimlik. Birçok belediye pasaport veya ehliyeti kabul etmiyor." },
  { key: "fotograf", label: "Vesikalık fotoğraf", detail: "Son 6 ay içinde çekilmiş, renkli, önden. Adedi belediyeye göre değişiyor (genellikle 3–6 adet); fotokopi kabul edilmiyor." },
  { key: "saglik", label: "Evlilik sağlık raporu", detail: "Aile hekiminden alınır, fotoğraflı ve kaşeli olmalı. Sağlık raporu olmadan nikâh kıyılamaz; birçok belediye raporun 6 ay geçerli olduğunu belirtiyor." },
  { key: "beyanname", label: "Evlenme beyannamesi", detail: "Başvuru sırasında evlendirme dairesinde doldurulup imzalanır; önceden hazırlamanız gerekmez." },
  { key: "izin", label: "Evlenme izin belgesi (başka ilçede nikâh kıyılacaksa)", detail: "Nüfusa kayıtlı olunan yerden farklı bir yerde evlenecekseniz gerekir; verildiği tarihten itibaren 6 ay geçerlidir." },
  { key: "riza", label: "Rıza belgesi veya mahkeme izni (18 yaş altı)", detail: "17 yaşında anne-baba ya da vasi izni, 16 yaşında hâkim kararı gerekir. 18 yaşını doldurduysanız gerekmez." },
  { key: "iddet", label: "İddet müddeti kararı (gerekiyorsa)", detail: "Boşanma veya eşin vefatından sonra 300 gün dolmadan evlenecek kadınlar için mahkeme kararı." },
  { key: "yabanci", label: "Yabancı uyruklu eş için belgeler", detail: "Evlenme ehliyet belgesi, onaylı pasaport tercümesi ve doğum belgesi gibi ek belgeler istenir; listeyi evlendirme dairesinden alın." },
] as const;
export type NikahDocKey = (typeof NIKAH_DOCS)[number]["key"];

export const NIKAH_STEPS = [
  "Nikâh tarihini ve evlendirme dairesini (belediye veya müftülük) belirleyin; yoğun dönemlerde randevular erken doluyor.",
  "Aile hekiminizden evlilik sağlık raporlarını alın.",
  "Vesikalık fotoğrafları çektirin.",
  "Kimlik, fotoğraf ve raporlarla birlikte ikiniz birlikte başvurun; beyanname dairede doldurulur.",
  "Nikâh günü iki şahit (18 yaşını doldurmuş, kimlikli) ile törende hazır olun.",
] as const;

/** Nikâh tarafındaki randevu şablonları */
export const NIKAH_KINDS = {
  saglik_raporu: { title: "Sağlık raporu (aile hekimi)", weeks: 8 },
  fotograf: { title: "Vesikalık fotoğraf çekimi", weeks: 8 },
  basvuru: { title: "Evlendirme dairesine başvuru", weeks: 6 },
  nikah: { title: "Nikâh töreni", weeks: 0 },
  diger: { title: "Diğer", weeks: null },
} as const;

/** Prova ve hazırlık randevu şablonları. weeks: düğünden kaç hafta önce yapılması genelde önerilir (yalnızca öneri). */
export const PROVA_KINDS = {
  gelinlik_ilk: { title: "Gelinlik ilk prova", who: "gelin", weeks: 12 },
  gelinlik_ikinci: { title: "Gelinlik ikinci prova", who: "gelin", weeks: 6 },
  gelinlik_son: { title: "Gelinlik son prova ve teslim", who: "gelin", weeks: 2 },
  damatlik_olcu: { title: "Damatlık ölçü / seçim", who: "damat", weeks: 10 },
  damatlik_prova: { title: "Damatlık provası", who: "damat", weeks: 4 },
  damatlik_son: { title: "Damatlık son prova ve teslim", who: "damat", weeks: 1 },
  makyaj_deneme: { title: "Deneme makyajı", who: "gelin", weeks: 6 },
  sac_deneme: { title: "Saç provası", who: "gelin", weeks: 4 },
  ayakkabi: { title: "Ayakkabı alıştırma", who: "ortak", weeks: 3 },
  diger: { title: "Diğer", who: "ortak", weeks: null },
} as const;
export type ProvaKind = keyof typeof PROVA_KINDS;
export type NikahKind = keyof typeof NIKAH_KINDS;

const addDays = (iso: string, days: number) => new Date(Date.parse(`${iso}T12:00:00Z`) + days * 86_400_000).toISOString().slice(0, 10);

/** Düğünden "weeks" hafta öncesi önerilen tarih. Geçmişte kalıyorsa bugünü döner. */
export function suggestDate(weddingDate: string | null | undefined, weeks: number | null, today: string): string {
  if (!weddingDate || weeks === null) return today;
  const d = addDays(weddingDate, -weeks * 7);
  return d < today ? today : d;
}

export type Appt = { id?: string; kind: string; title: string; date: string; time: string | null; place?: string | null; done: boolean; note?: string | null };

/** Nikâh randevuları için yasal süre uyarıları */
export function nikahWarnings(appts: Appt[], today: string): string[] {
  const out: string[] = [];
  const nikah = appts.find((a) => a.kind === "nikah");
  const rapor = appts.filter((a) => a.kind === "saglik_raporu").sort((a, b) => b.date.localeCompare(a.date))[0];
  const basvuru = appts.filter((a) => a.kind === "basvuru").sort((a, b) => b.date.localeCompare(a.date))[0];
  if (!nikah) out.push("Nikâh töreni tarihini ekleyin; diğer adımları ona göre planlayabilirsiniz.");
  if (nikah && rapor) {
    if (rapor.date > nikah.date) out.push("Sağlık raporu tarihi nikâhtan sonra görünüyor; rapor nikâhtan önce alınmalı.");
    else if (addDays(rapor.date, 182) < nikah.date) out.push("Sağlık raporu ile nikâh arasında 6 aydan fazla var. Birçok belediye raporu 6 ay geçerli sayıyor; raporu daha yakın bir tarihte alın.");
  }
  if (nikah && basvuru) {
    if (basvuru.date > nikah.date) out.push("Başvuru tarihi nikâhtan sonra görünüyor; başvuru nikâhtan önce yapılmalı.");
    else if (addDays(basvuru.date, 182) < nikah.date) out.push("Başvuru dosyası 6 ay geçerlidir (Evlendirme Yönetmeliği md. 42). Başvuruyu nikâha 6 aydan daha yakın bir tarihte yapın.");
  }
  if (nikah && !nikah.done && nikah.date < today) out.push("Nikâh tarihi geçti; tamamlandıysa işaretleyin.");
  return out;
}

// ───────────── Takvim (.ics) ─────────────

const esc = (v: string) => v.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const stampOf = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

/**
 * Randevuları tek takvim dosyasında toplar. Her etkinliğe 1 gün önce ve (saat varsa) 2 saat önce
 * hatırlatma (VALARM) eklenir; telefonun takvimi bildirim gösterir. Türkiye saati UTC+3.
 */
export function buildAppointmentsIcs(appts: (Appt & { id: string })[], o: { calName: string; now?: Date }) {
  const stamp = stampOf(o.now ?? new Date());
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//DugunOS//Randevular//TR", "CALSCALE:GREGORIAN", `X-WR-CALNAME:${esc(o.calName)}`];
  for (const a of appts) {
    L.push("BEGIN:VEVENT", `UID:${a.id}@dugunos`, `DTSTAMP:${stamp}`);
    if (a.time && /^\d{2}:\d{2}$/.test(a.time)) {
      const start = new Date(`${a.date}T${a.time}:00+03:00`);
      L.push(`DTSTART:${stampOf(start)}`, `DTEND:${stampOf(new Date(start.getTime() + 3600_000))}`);
    } else {
      L.push(`DTSTART;VALUE=DATE:${a.date.replace(/-/g, "")}`, `DTEND;VALUE=DATE:${addDays(a.date, 1).replace(/-/g, "")}`);
    }
    L.push(`SUMMARY:${esc(a.title)}`);
    if (a.place) L.push(`LOCATION:${esc(a.place)}`);
    if (a.note) L.push(`DESCRIPTION:${esc(a.note)}`);
    L.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(a.title)}`, "TRIGGER:-P1D", "END:VALARM");
    if (a.time) L.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(a.title)}`, "TRIGGER:-PT2H", "END:VALARM");
    L.push("END:VEVENT");
  }
  L.push("END:VCALENDAR");
  return L.join("\r\n") + "\r\n";
}

// ───────────── LCV hatırlatma ─────────────

export const DEFAULT_REMINDER = "Merhaba {isim}, {cift} düğünü için katılım durumunuzu öğrenebilir miyiz?{tarih} Yanıtınızı şu bağlantıdan birkaç saniyede verebilirsiniz: {baglanti}";

/** Hatırlatma metnini doldurur. {isim}, {cift}, {baglanti}, {tarih} yer tutucuları desteklenir. Bağlantı metinde yoksa sona eklenir. */
export function fillReminder(template: string, v: { guestName: string; coupleTitle: string; link: string; deadlineText?: string | null }) {
  const t = (template.trim() || DEFAULT_REMINDER).slice(0, 600);
  const out = t
    .replace(/\{isim\}/g, v.guestName)
    .replace(/\{cift\}/g, v.coupleTitle)
    .replace(/\{tarih\}/g, v.deadlineText ? ` Son yanıt tarihi: ${v.deadlineText}.` : "")
    .replace(/\{baglanti\}/g, v.link);
  return out.includes(v.link) ? out : `${out} ${v.link}`;
}

export type ReminderGuest = { rsvpStatus: string; inviteViewedAt: Date | null; remindedAt: Date | null; phone: string | null };

/** Hatırlatılacak misafir: yanıt vermemiş (veya "belki" demiş). Önce telefonu olanlar, sonra hiç hatırlatılmamışlar. */
export function reminderQueue<T extends ReminderGuest>(guests: T[], includeMaybe: boolean): T[] {
  return guests
    .filter((g) => g.rsvpStatus === "pending" || (includeMaybe && g.rsvpStatus === "maybe"))
    .sort((a, b) => Number(!a.phone) - Number(!b.phone) || Number(!!a.remindedAt) - Number(!!b.remindedAt) || (a.remindedAt?.getTime() ?? 0) - (b.remindedAt?.getTime() ?? 0));
}
