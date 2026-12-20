import { slugify } from "./slug";

/** Düğün sitesi / online davetiye için saf yardımcılar (sunucu ve testlerde ortak). */

export const THEMES = {
  klasik: { label: "Klasik", bg: "bg-ivory", accent: "text-brand", band: "bg-powder-50", font: "font-serif" },
  modern: { label: "Modern", bg: "bg-white", accent: "text-plum", band: "bg-stone-100", font: "font-sans" },
  bohem: { label: "Bohem", bg: "bg-[#F7F1EA]", accent: "text-[#8A5A44]", band: "bg-[#EFE4D6]", font: "font-serif" },
} as const;
export type ThemeKey = keyof typeof THEMES;
export const themeOf = (k: string | null | undefined) => THEMES[(k ?? "klasik") as ThemeKey] ?? THEMES.klasik;

export const RSVP_LABEL = { pending: "Yanıt bekleniyor", yes: "Katılacak", no: "Katılmayacak", maybe: "Belki" } as const;
export type RsvpStatus = keyof typeof RSVP_LABEL;

/** Yayın adresinde kullanılamayacak kelimeler (karışıklık ve kimliğe bürünmeyi önlemek için). */
const RESERVED = new Set(["admin", "yonetim", "dugunos", "destek", "panel", "isletme", "giris", "kayit", "api", "test", "demo", "resmi", "official"]);

/** Kullanıcının yazdığı adresi doğrular ve normalize eder. Geçersizse null. */
export function normalizeSiteSlug(input: string): string | null {
  const s = slugify(input).slice(0, 60).replace(/-+$/g, "");
  if (s.length < 4) return null;
  if (RESERVED.has(s) || s.startsWith("demo-") || s.split("-").some((p) => p === "dugunos" || p === "admin" || p === "yonetim")) return null;
  return s;
}

/** "Elif" + "Ahmet" → "elif-ahmet" önerisi */
export function suggestSiteSlug(names: string[], weddingDate?: string | null): string {
  const base = slugify(names.filter(Boolean).join(" ")) || "dugunumuz";
  const year = weddingDate?.slice(0, 4);
  return year ? `${base}-${year}` : base;
}

/**
 * "19:00 Nikâh" satırlarını gün akışına çevirir. Saat biçimi HH:MM olmalı; boş satırlar atlanır.
 * En fazla 12 madde, her madde 80 karakter.
 */
export function parseProgramme(text: string): { items: { time: string; label: string }[]; errors: number[] } {
  const items: { time: string; label: string }[] = [];
  const errors: number[] = [];
  text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .forEach((line, i) => {
      if (!line) return;
      const m = line.match(/^([01]?\d|2[0-3])[:.]([0-5]\d)\s*[-–—]?\s*(.+)$/);
      if (!m || !m[3].trim()) {
        errors.push(i + 1);
        return;
      }
      items.push({ time: `${m[1].padStart(2, "0")}:${m[2]}`, label: m[3].trim().slice(0, 80) });
    });
  items.sort((a, b) => a.time.localeCompare(b.time));
  return { items: items.slice(0, 12), errors };
}

export const programmeToText = (p: { time: string; label: string }[]) => p.map((x) => `${x.time} ${x.label}`).join("\n");

/** Misafir yanıtını sınırlar: katılacak kişi sayısı davet edilen kişi sayısını aşamaz. */
export function clampAttending(status: RsvpStatus, requested: number | null | undefined, invitedPartySize: number): number | null {
  if (status === "no") return 0;
  if (status === "pending") return null;
  const n = Number.isFinite(requested) && requested ? Math.trunc(requested) : invitedPartySize;
  return Math.min(Math.max(n, 1), Math.max(invitedPartySize, 1));
}

/** LCV son tarihi geçti mi (son gün dahil yanıt verilebilir). today: "YYYY-MM-DD" */
export const rsvpClosed = (deadline: string | null | undefined, today: string) => !!deadline && today > deadline;

export type RsvpGuest = { rsvpStatus: string; partySize: number; attendingCount: number | null; side?: string | null; inviteViewedAt?: Date | null };

/** Misafir listesi özeti: davet edilen kişi, gelecek kişi (beyan edilen sayı), yanıt oranı. */
export function summarizeRsvp(list: RsvpGuest[]) {
  const out = { invitedPeople: 0, invitedHouseholds: list.length, yesPeople: 0, maybePeople: 0, noHouseholds: 0, pendingHouseholds: 0, viewedHouseholds: 0, responseRate: 0 };
  for (const g of list) {
    out.invitedPeople += g.partySize;
    if (g.inviteViewedAt) out.viewedHouseholds++;
    if (g.rsvpStatus === "yes") out.yesPeople += g.attendingCount ?? g.partySize;
    else if (g.rsvpStatus === "maybe") out.maybePeople += g.attendingCount ?? g.partySize;
    else if (g.rsvpStatus === "no") out.noHouseholds++;
    else out.pendingHouseholds++;
  }
  out.responseRate = list.length ? Math.round(((list.length - out.pendingHouseholds) / list.length) * 100) : 0;
  return out;
}

/** WhatsApp paylaşım bağlantısı (ücretsiz; mesaj kullanıcının kendi telefonundan gönderilir). */
export function whatsappShareUrl(text: string, phone?: string | null) {
  const digits = (phone ?? "").replace(/\D/g, "");
  let to = "";
  if (digits.length === 10 && digits.startsWith("5")) to = `90${digits}`;
  else if (digits.length === 11 && digits.startsWith("05")) to = `9${digits}`;
  else if (digits.length === 12 && digits.startsWith("905")) to = digits;
  return `https://wa.me/${to}?text=${encodeURIComponent(text)}`;
}

export function inviteMessage(opts: { guestName: string; coupleTitle: string; link: string }) {
  return `Merhaba ${opts.guestName}, ${opts.coupleTitle} düğününe davetlisiniz. Davetiyeniz ve katılım yanıtınız için: ${opts.link}`;
}

/** Misafir bağlantısı anahtarı biçimi (32 hex). Geçersiz biçimde veritabanına sorgu atılmaz. */
export const isTokenShape = (t: string) => /^[a-f0-9]{32}$/.test(t);

/** Gelinin/damadın adı gibi kişisel bilgiler sayfada yalnızca çiftin yazdığı başlıkla görünür; şablon başlık. */
export function defaultTitle(names: string[]) {
  const n = names.filter(Boolean);
  return n.length >= 2 ? `${n[0]} & ${n[1]}` : n[0] ? `${n[0]}'in Düğünü` : "Düğünümüz";
}

/** Düğüne kalan gün (bugün = 0). Geçmişse negatif. */
export function daysUntil(dateISO: string | null | undefined, todayISO: string): number | null {
  if (!dateISO) return null;
  const a = Date.parse(`${dateISO}T12:00:00Z`);
  const b = Date.parse(`${todayISO}T12:00:00Z`);
  return Math.round((a - b) / 86_400_000);
}

const icsEscape = (v: string) => v.replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/**
 * Takvim dosyası (RFC 5545). Saat varsa Türkiye saatiyle (UTC+3, yaz saati yok) 5 saatlik etkinlik,
 * yoksa tüm gün etkinliği üretir.
 */
export function buildIcs(o: { uid: string; title: string; date: string; time?: string | null; location?: string; now?: Date }) {
  const stamp = (o.now ?? new Date()).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//DugunOS//Davetiye//TR", "CALSCALE:GREGORIAN", "BEGIN:VEVENT", `UID:${o.uid}`, `DTSTAMP:${stamp}`];
  if (o.time && /^\d{2}:\d{2}$/.test(o.time)) {
    const start = new Date(`${o.date}T${o.time}:00+03:00`);
    const end = new Date(start.getTime() + 5 * 3600_000);
    const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    lines.push(`DTSTART:${f(start)}`, `DTEND:${f(end)}`);
  } else {
    const d = o.date.replace(/-/g, "");
    const next = new Date(Date.parse(`${o.date}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10).replace(/-/g, "");
    lines.push(`DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${next}`);
  }
  lines.push(`SUMMARY:${icsEscape(o.title)}`);
  if (o.location) lines.push(`LOCATION:${icsEscape(o.location)}`);
  lines.push("END:VEVENT", "END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}
