import { isDark, mix } from "./card-art";
import type { SiteArt } from "./card-decor";
import type { FontKey } from "./invitation-card";
import { slugify } from "./slug";

/** Düğün sitesi / online davetiye için saf yardımcılar (sunucu ve testlerde ortak). */

type Theme = {
  label: string;
  /** Zemin, bölüm bandı, vurgu, metin, başlık ve kart renkleri; sayfada CSS değişkeni olarak kullanılır */
  c: { bg: string; band: string; accent: string; ink: string; head: string; card: string; line: string };
  font: FontKey;
  art: SiteArt;
};

export const THEMES = {
  klasik: { label: "Klasik pudra", c: { bg: "#FFFBFA", band: "#FBEFF0", accent: "#B4476A", ink: "#3A2A33", head: "#4A1F36", card: "#FFFFFF", line: "#F0DFE2" }, font: "playfair", art: "gul" },
  romantik: { label: "Romantik güller", c: { bg: "#FFF9F7", band: "#FBECEA", accent: "#B5566B", ink: "#46303A", head: "#5A2B3C", card: "#FFFFFF", line: "#F1DEDC" }, font: "greatvibes", art: "gul" },
  okaliptus: { label: "Okaliptüs", c: { bg: "#FAFCF9", band: "#EDF3EE", accent: "#4F7663", ink: "#2F4038", head: "#28483B", card: "#FFFFFF", line: "#DCE7DF" }, font: "pinyon", art: "okaliptus" },
  zeytin: { label: "Ege zeytini", c: { bg: "#FBFAF3", band: "#F1EFDF", accent: "#6F6B2E", ink: "#3B4128", head: "#3F4722", card: "#FFFFFF", line: "#E6E2CC" }, font: "marcellus", art: "zeytin" },
  bohem: { label: "Bohem pampas", c: { bg: "#F9F3EB", band: "#F0E4D6", accent: "#9A5638", ink: "#4A3428", head: "#5B3623", card: "#FFFDFA", line: "#E8D9C8" }, font: "parisienne", art: "egrelti" },
  mavi: { label: "Tozlu mavi", c: { bg: "#FAFBFE", band: "#EAEFF8", accent: "#4B6399", ink: "#34405A", head: "#2D3D63", card: "#FFFFFF", line: "#DCE3F0" }, font: "alexbrush", art: "anemon" },
  modern: { label: "Modern", c: { bg: "#FFFFFF", band: "#F5F4F2", accent: "#7A6243", ink: "#262626", head: "#1C1C1C", card: "#FFFFFF", line: "#E8E6E2" }, font: "marcellus", art: "yok" },
  altin: { label: "Siyah altın", c: { bg: "#17171C", band: "#202027", accent: "#D9B36A", ink: "#EFE6D4", head: "#F5EBD6", card: "#222229", line: "#3A3830" }, font: "marcellus", art: "yaldiz" },
  gece: { label: "Yıldızlı gece", c: { bg: "#15213A", band: "#1C2A47", accent: "#E0C07E", ink: "#E9E6DF", head: "#F8F1E6", card: "#1E2C4A", line: "#33425F" }, font: "greatvibes", art: "yildiz" },
  zumrut: { label: "Zümrüt", c: { bg: "#103431", band: "#16403C", accent: "#DDB96F", ink: "#EAE6D8", head: "#F6EEDC", card: "#184541", line: "#2E5A55" }, font: "cormorant", art: "yaldiz" },
} as const satisfies Record<string, Theme>;
export type ThemeKey = keyof typeof THEMES;

export function themeOf(k: string | null | undefined) {
  const t: Theme = THEMES[(k ?? "klasik") as ThemeKey] ?? THEMES.klasik;
  return {
    ...t,
    dark: isDark(t.c.bg),
    /** Sayfanın kök öğesine verilir; alt bileşenler bu değişkenleri kullanır */
    vars: Object.fromEntries(Object.entries(t.c).map(([k, v]) => [`--w-${k}`, v])) as Record<string, string>,
    /** Form içeren bölümler koyu temada da açık renkli kâğıt üzerinde gösterilir (alanlar okunaklı kalsın) */
    paper: (isDark(t.c.bg) ? { "--w-card": "#FFFFFF", "--w-ink": "#2B2530", "--w-head": t.c.bg, "--w-accent": mix(t.c.accent, "#2A1A00", 0.5), "--w-line": "#E8E4EA", "--w-band": "#F7F5F2" } : {}) as Record<string, string>,
    bg: "bg-(--w-bg)",
    band: "bg-(--w-band)",
    accent: "text-(--w-accent)",
  };
}
/** Tema renkleriyle uyumlu ortak kutu ve başlık sınıfları */
export const WCARD = "rounded-3xl border border-(--w-line) bg-(--w-card)";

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
type IcsEvent = { uid: string; title: string; date: string; time?: string | null; location?: string };
export function buildIcs(o: IcsEvent & { now?: Date }) {
  return buildCalendar([o], o.now);
}
/** Birden çok etkinliği (kına, nikâh, düğün) tek takvim dosyasında verir. */
export function buildCalendar(events: IcsEvent[], now = new Date()) {
  const utc = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//DugunOS//Davetiye//TR", "CALSCALE:GREGORIAN"];
  for (const o of events) {
    lines.push("BEGIN:VEVENT", `UID:${o.uid}`, `DTSTAMP:${utc(now)}`);
    if (o.time && /^\d{2}:\d{2}$/.test(o.time)) {
      const start = new Date(`${o.date}T${o.time}:00+03:00`);
      lines.push(`DTSTART:${utc(start)}`, `DTEND:${utc(new Date(start.getTime() + 5 * 3600_000))}`);
    } else {
      const d = o.date.replace(/-/g, "");
      const next = new Date(Date.parse(`${o.date}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10).replace(/-/g, "");
      lines.push(`DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${next}`);
    }
    lines.push(`SUMMARY:${icsEscape(o.title)}`);
    if (o.location) lines.push(`LOCATION:${icsEscape(o.location)}`);
    lines.push("END:VEVENT");
  }
  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}
