/** Salon/işletme operasyon yardımcıları: seanslar, etiketler, WhatsApp bağlantısı, şablon doldurma. */

export type Session = { key: string; label: string; start: string; end: string };

/** Varsayılan seanslar: gündüz ve akşam. İşletme ayarlarından değiştirilebilir. */
export const DEFAULT_SESSIONS: Session[] = [
  { key: "gunduz", label: "Gündüz", start: "12:00", end: "17:00" },
  { key: "aksam", label: "Akşam", start: "19:00", end: "23:59" },
];

const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;

export function sessionsFromSettings(settings: Record<string, unknown> | null | undefined, fallback: Session[] = DEFAULT_SESSIONS): Session[] {
  const raw = settings?.sessions;
  if (!Array.isArray(raw)) return fallback;
  const list = raw.filter((x): x is Session => !!x && typeof x === "object" && HHMM.test((x as Session).start) && HHMM.test((x as Session).end) && typeof (x as Session).label === "string");
  return list.length ? list : fallback;
}

const at = (day: string, hhmm: string) => new Date(`${day}T${hhmm}:00+03:00`);

/** Gece yarısını geçen etkinlik: 19:00–01:00 ertesi gün 01:00'de biter. Öğleden önce başlayan ya da 08:00'den sonraya denk gelen ters saatler yazım hatası sayılır. */
export function endsNextDay(start: string, end: string) {
  return end <= start && start >= "12:00" && end <= "08:00";
}

/** Etkinliğin bitiş anı (İstanbul saati). Saatler geçersizse null. */
export function eventEnd(day: string, start: string, end: string): Date | null {
  if (end > start) return at(day, end);
  return endsNextDay(start, end) ? new Date(at(day, end).getTime() + 86_400_000) : null;
}
export const END_ERROR = "Bitiş, başlangıçtan sonra olmalı. Gece yarısını geçen etkinlikte bitiş en geç 08:00 olabilir.";

/** Seansın verilen gündeki başlangıç ve bitişi (İstanbul saati). */
export function sessionWindow(day: string, s: Session) {
  return { from: at(day, s.start), to: eventEnd(day, s.start, s.end) ?? at(day, s.end) };
}

/** Bir rezervasyon o günün seansıyla çakışıyor mu? */
export function overlapsSession(day: string, s: Session, startsAt: Date, endsAt: Date) {
  const w = sessionWindow(day, s);
  return startsAt < w.to && endsAt > w.from;
}

/** Ayın günleri, "YYYY-MM-DD" olarak. */
export function monthDays(y: number, mo: number) {
  const n = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
  return Array.from({ length: n }, (_, i) => `${y}-${String(mo + 1).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`);
}

export const STAFF_STATUS = { present: "Geldi", half: "Yarım gün", absent: "Gelmedi", leave: "İzinli", sick: "Raporlu", off: "Hafta tatili" } as const;
export type StaffStatus = keyof typeof STAFF_STATUS;
export const STAFF_STATUS_SHORT: Record<StaffStatus, string> = { present: "G", half: "Y", absent: "–", leave: "İ", sick: "R", off: "T" };
export const STAFF_PAYMENT_KIND = { salary: "Maaş", daily: "Yevmiye", advance: "Avans", bonus: "Prim / bahşiş" } as const;
export const WAGE_TYPE = { daily: "Yevmiyeli", monthly: "Aylık maaşlı" } as const;
export const PAY_METHOD = { cash: "Nakit", transfer: "Havale/EFT", card: "Kart", other: "Diğer" } as const;

export const EXPENSE_CATEGORY = {
  purchase: "Malzeme / satın alma",
  food: "Yiyecek & içecek",
  staff: "Personel",
  rent: "Kira",
  utility: "Elektrik, su, doğalgaz",
  maintenance: "Bakım & onarım",
  marketing: "Reklam & tanıtım",
  tax: "Vergi & resmi giderler",
  other: "Diğer",
} as const;

export const STOCK_KIND = { consumable: "Sarf malzeme", equipment: "Ekipman / demirbaş" } as const;
export const STOCK_DIRECTION = { purchase: "Satın alma (giriş)", out: "Etkinliğe çıkış", return: "İade / geri dönüş", adjust: "Sayım düzeltmesi" } as const;

export const QUOTE_STATUS = { draft: "Taslak", sent: "Gönderildi", accepted: "Kabul edildi", rejected: "Reddedildi", revised: "Revize edildi" } as const;
export const QUOTE_TONE = { draft: "neutral", sent: "brand", accepted: "success", rejected: "danger", revised: "neutral" } as const;

/** Bir personelin dönem içindeki hak edişi (kuruş). Yevmiyeli: gün × yevmiye, aylık: tam gün sayısına göre oranlı değil, tam maaş. */
export function staffEarned(wageType: string, wage: number | null, counts: Partial<Record<StaffStatus, number>>) {
  if (!wage) return 0;
  if (wageType === "monthly") return wage;
  const days = (counts.present ?? 0) + (counts.half ?? 0) * 0.5;
  return Math.round(days * wage);
}

/** Türkiye telefon numarasını wa.me biçimine çevirir (90XXXXXXXXXX). Geçersizse null. */
export function waPhone(phone: string | null | undefined): string | null {
  if (!phone) return null;
  let d = phone.replace(/\D/g, "");
  if (d.startsWith("00")) d = d.slice(2);
  if (d.startsWith("0")) d = `9${d}`;
  if (d.length === 10 && d.startsWith("5")) d = `90${d}`;
  return /^90\d{10}$/.test(d) ? d : null;
}

/** Ücretsiz WhatsApp paylaşım bağlantısı. Mesaj işletmenin kendi telefonundan gönderilir. */
export function waLink(phone: string | null | undefined, text: string) {
  const p = waPhone(phone);
  return `https://wa.me/${p ?? ""}?text=${encodeURIComponent(text)}`;
}

/** {ad} biçimindeki yer tutucuları doldurur; bilinmeyenler olduğu gibi kalır. */
export function fillTemplate(tpl: string, vars: Record<string, string | null | undefined>) {
  return tpl.replace(/\{([a-zçğıöşü_]+)\}/gi, (m, k: string) => {
    const v = vars[k.toLowerCase()];
    return v === undefined || v === null || v === "" ? m : v;
  });
}

export const WA_TEMPLATES = {
  payment: {
    label: "Ödeme hatırlatma",
    hint: "Vadesi yaklaşan veya geçen taksitler için",
    text: "Merhaba {musteri}, {isletme} olarak {etkinlik} için {vade} tarihli {tutar} tutarındaki ödemenizi hatırlatmak isteriz. Ödemeyi yaptıysanız bu mesajı dikkate almayın. Teşekkür ederiz.",
  },
  event: {
    label: "Etkinlik öncesi bilgilendirme",
    hint: "Etkinliğe 7 gün kala",
    text: "Merhaba {musteri}, {tarih} tarihindeki {etkinlik} için hazırlıklarımız sürüyor. Son kişi sayısını ve varsa değişiklik isteklerinizi bize iletebilir misiniz? {isletme}",
  },
  quote: {
    label: "Teklif takibi",
    hint: "Gönderilen ve yanıt bekleyen teklifler",
    text: "Merhaba {musteri}, {isletme} olarak size ilettiğimiz {teklif} teklifimizle ilgili sorunuz var mı? Tarihiniz için yer ayırmamızı isterseniz haber vermeniz yeterli.",
  },
  thanks: {
    label: "Etkinlik sonrası teşekkür",
    hint: "Tamamlanan etkinliklerden sonra",
    text: "Merhaba {musteri}, {etkinlik} için bizi tercih ettiğiniz için teşekkür ederiz. Deneyiminizi DüğünOS'ta değerlendirirseniz çok seviniriz. {isletme}",
  },
} as const;
export type WaTemplateKey = keyof typeof WA_TEMPLATES;

export function waTemplatesFromSettings(settings: Record<string, unknown> | null | undefined): Record<WaTemplateKey, string> {
  const saved = (settings?.waTemplates ?? {}) as Partial<Record<WaTemplateKey, string>>;
  return Object.fromEntries(Object.entries(WA_TEMPLATES).map(([k, v]) => [k, typeof saved[k as WaTemplateKey] === "string" && saved[k as WaTemplateKey]!.trim() ? saved[k as WaTemplateKey]! : v.text])) as Record<WaTemplateKey, string>;
}

export const CONTRACT_PLACEHOLDERS = {
  isletme: "İşletme adı",
  unvan: "Ticari unvan",
  vergi: "Vergi dairesi ve numarası",
  musteri: "Müşteri adı soyadı",
  telefon: "Müşteri telefonu",
  etkinlik: "Rezervasyon başlığı",
  tarih: "Etkinlik tarihi",
  saat: "Başlangıç–bitiş saati",
  salon: "Salon / kaynak",
  kisi: "Kişi sayısı",
  tutar: "Toplam tutar",
  kapora: "Kapora tutarı",
  odeme_plani: "Ödeme planı (taksitler)",
  bugun: "Belgenin düzenlendiği tarih",
  rezervasyon_no: "Rezervasyon numarası",
} as const;

/** Firmanın kendi şablonu; kaydetmemişse mesleğinin örnek metni (contractFor). */
export function contractTemplateFromSettings(settings: Record<string, unknown> | null | undefined, fallback: string) {
  const t = settings?.contractTemplate;
  return typeof t === "string" && t.trim() ? t : fallback;
}

/** Eşit taksitler: toplamı n parçaya böler, kuruş farkını son taksite ekler. Vadeler aylık ilerler. */
export function splitInstallments(total: number, n: number, firstDue: string) {
  const base = Math.floor(total / n);
  const [y, m, d] = firstDue.split("-").map(Number);
  return Array.from({ length: n }, (_, i) => {
    const last = new Date(Date.UTC(y, m - 1 + i + 1, 0)).getUTCDate();
    const due = new Date(Date.UTC(y, m - 1 + i, Math.min(d, last)));
    return { dueDate: due.toISOString().slice(0, 10), amount: i === n - 1 ? total - base * (n - 1) : base };
  });
}

/** Bugünden n gün sonrasının tarihi (YYYY-MM-DD, İstanbul). */
export function isoInDays(n: number) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date(Date.now() + n * 864e5));
}
