import { parseTRYToKurus } from "@/lib/money";
import { endsNextDay } from "@/lib/venue";

/**
 * Excel / CSV aktarımı. Dosya firmanın tarayıcısında okunur (ek kütüphane yok): .xlsx bir zip içindeki XML'dir.
 * Sunucuya yalnızca eşleştirilen sütunların metinleri gider ve orada yeniden doğrulanır.
 */
export type ImportKind = "customers" | "reservations";
export type ImportRow = Record<string, string>;
export type ImportRowResult = { line: number; status: "added" | "skipped" | "error"; message: string };

export const IMPORT_FIELDS: Record<ImportKind, { key: string; label: string; required?: boolean; aliases: string[] }[]> = {
  customers: [
    { key: "name", label: "Ad soyad", required: true, aliases: ["ad soyad", "adı soyadı", "müşteri", "müşteri adı", "isim", "ad", "gelin", "çift"] },
    { key: "partner", label: "Eşinin adı", aliases: ["eşinin adı", "eş", "damat", "partner"] },
    { key: "phone", label: "Telefon", aliases: ["telefon", "tel", "gsm", "cep", "telefon no", "cep telefonu"] },
    { key: "email", label: "E-posta", aliases: ["e-posta", "eposta", "mail", "e-mail", "email"] },
    { key: "date", label: "Etkinlik tarihi", aliases: ["etkinlik tarihi", "tarih", "düğün tarihi"] },
    { key: "notes", label: "Not", aliases: ["not", "notlar", "açıklama"] },
  ],
  reservations: [
    { key: "name", label: "Müşteri adı", required: true, aliases: ["müşteri adı", "ad soyad", "adı soyadı", "müşteri", "isim", "ad", "gelin", "çift"] },
    { key: "date", label: "Tarih", required: true, aliases: ["tarih", "etkinlik tarihi", "düğün tarihi", "rezervasyon tarihi"] },
    { key: "start", label: "Başlangıç saati", aliases: ["başlangıç saati", "başlangıç", "saat"] },
    { key: "end", label: "Bitiş saati", aliases: ["bitiş saati", "bitiş"] },
    { key: "title", label: "İş / başlık", aliases: ["iş / başlık", "iş", "başlık", "etkinlik", "tür", "hizmet"] },
    { key: "partner", label: "Eşinin adı", aliases: ["eşinin adı", "eş", "damat", "partner"] },
    { key: "phone", label: "Telefon", aliases: ["telefon", "tel", "gsm", "cep", "telefon no", "cep telefonu"] },
    { key: "email", label: "E-posta", aliases: ["e-posta", "eposta", "mail", "e-mail", "email"] },
    { key: "resource", label: "Salon / ekip / kıyafet", aliases: ["salon / ekip / kıyafet", "salon", "ekip", "kaynak", "araç", "model"] },
    { key: "guests", label: "Kişi sayısı", aliases: ["kişi sayısı", "kişi", "davetli"] },
    { key: "total", label: "Toplam tutar", aliases: ["toplam tutar", "tutar", "toplam", "fiyat", "ücret", "anlaşılan tutar"] },
    { key: "paid", label: "Alınan ödeme", aliases: ["alınan ödeme", "alınan", "kapora", "ödenen", "tahsilat"] },
    { key: "paidOn", label: "Ödeme tarihi", aliases: ["ödeme tarihi", "kapora tarihi", "tahsilat tarihi"] },
    { key: "notes", label: "Not", aliases: ["not", "notlar", "açıklama"] },
  ],
};

const norm = (v: string) => v.toLocaleLowerCase("tr").replace(/\([^)]*\)/g, "").replace(/[*:.]/g, "").replace(/\s+/g, " ").trim();

/** Başlık satırına bakarak sütunları alanlara eşler: alan → sütun numarası. */
export function guessMapping(kind: ImportKind, header: string[]): Record<string, number> {
  const out: Record<string, number> = {};
  const used = new Set<number>();
  const h = header.map(norm);
  for (const exact of [true, false])
    for (const f of IMPORT_FIELDS[kind]) {
      if (f.key in out) continue;
      for (const a of f.aliases) {
        const i = h.findIndex((x, n) => !used.has(n) && x !== "" && (exact ? x === norm(a) : a.length > 3 && x.startsWith(norm(a))));
        if (i >= 0) {
          out[f.key] = i;
          used.add(i);
          break;
        }
      }
    }
  return out;
}

const pad = (n: number | string) => String(n).padStart(2, "0");

/** 14.06.2027, 14/6/27, 2027-06-14 veya Excel gün sayısı → YYYY-MM-DD */
export function parseSheetDate(v: string): string | null {
  const t = v.trim();
  let y: number, m: number, d: number;
  let r = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ].*)?$/.exec(t);
  if (r) [y, m, d] = [Number(r[1]), Number(r[2]), Number(r[3])];
  else if ((r = /^(\d{1,2})[./-](\d{1,2})[./-](\d{4}|\d{2})(?:\s.*)?$/.exec(t))) [d, m, y] = [Number(r[1]), Number(r[2]), r[3].length === 2 ? 2000 + Number(r[3]) : Number(r[3])];
  else if (/^\d{5}(\.\d+)?$/.test(t)) {
    const x = new Date(Date.UTC(1899, 11, 30) + Math.floor(Number(t)) * 864e5);
    return x.toISOString().slice(0, 10);
  } else return null;
  const x = new Date(Date.UTC(y, m - 1, d));
  if (y < 1990 || y > 2100 || x.getUTCMonth() !== m - 1 || x.getUTCDate() !== d) return null;
  return `${y}-${pad(m)}-${pad(d)}`;
}

/** 19:30, 19.30, 1930 değil; Excel saat kesri (0,8125) → HH:MM */
export function parseSheetTime(v: string): string | null {
  const t = v.trim();
  const r = /^([01]?\d|2[0-3])[:.]([0-5]\d)(?::\d{2})?$/.exec(t);
  if (r) return `${pad(r[1])}:${r[2]}`;
  if (/^0?\.\d{3,}$/.test(t) || /^0\.\d+$/.test(t)) {
    const min = Math.min(1439, Math.round(Number(t) * 1440));
    return `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;
  }
  if (/^([01]?\d|2[0-3])$/.test(t)) return `${pad(t)}:00`;
  return null;
}

/** "150.000 TL", "150000", Excel'in ham sayısı "150000.5" → kuruş */
export function parseSheetMoney(v: string): number | null {
  const t = v.trim();
  // Excel ham sayıları noktalı ondalıkla yazar; binlik ayırıcıyla karışmaması için yalnızca 1-2 haneli ya da uzun kesir ondalık sayılır
  if (/^\d+\.\d{1,2}$/.test(t) || /^\d+\.\d{4,}$/.test(t)) return Math.round(Number(t) * 100);
  return parseTRYToKurus(t);
}

const digits = (p: string) => p.replace(/\D/g, "").replace(/^(00)?90(?=\d{10}$)/, "").replace(/^0(?=\d{10}$)/, "");

/** Aynı müşteriyi tanımak için anahtarlar: telefon, e-posta; ikisi de yoksa ad. */
export function importKey(c: { name: string; phone: string | null; email: string | null }): string[] {
  const k: string[] = [];
  const p = c.phone ? digits(c.phone) : "";
  if (p.length >= 7) k.push(`p:${p}`);
  if (c.email) k.push(`e:${c.email.toLowerCase()}`);
  if (!k.length) k.push(`n:${norm(c.name)}`);
  return k;
}

export type CleanRow = { name: string; partner: string | null; phone: string | null; email: string | null; date: string | null; notes: string | null; title: string | null; start: string | null; end: string | null; resource: string | null; guests: number | null; total: number | null; paid: number | null; paidOn: string | null; past: boolean };

/** Bir satırı doğrular. Hata metni kullanıcıya aynen gösterilir. */
export function cleanImportRow(kind: ImportKind, raw: ImportRow, today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date())): CleanRow | { error: string } {
  const g = (k: string, n: number) => (raw[k] ?? "").trim().slice(0, n) || null;
  const name = g("name", 200);
  if (!name || name.length < 2) return { error: "Müşteri adı boş" };
  let phone = g("phone", 32);
  if (phone && /^\d(\.\d+)?E\+?\d+$/i.test(phone)) phone = String(Number(phone));
  const email = g("email", 320)?.toLowerCase() ?? null;
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: `E-posta geçersiz: ${email}` };
  const rawDate = g("date", 40);
  const date = rawDate ? parseSheetDate(rawDate) : null;
  if (rawDate && !date) return { error: `Tarih anlaşılamadı: ${rawDate} (örnek: 14.06.2027)` };
  const row: CleanRow = { name, partner: g("partner", 200), phone, email, date, notes: g("notes", 2000), title: g("title", 200), start: null, end: null, resource: g("resource", 160), guests: null, total: null, paid: null, paidOn: null, past: !!date && date < today };
  if (kind === "customers") return row;
  if (!date) return { error: "Tarih boş" };
  const rs = g("start", 20);
  const re = g("end", 20);
  row.start = rs ? parseSheetTime(rs) : "12:00";
  if (!row.start) return { error: `Saat anlaşılamadı: ${rs}` };
  row.end = re ? parseSheetTime(re) : null;
  if (re && !row.end) return { error: `Saat anlaşılamadı: ${re}` };
  if (row.end === "00:00") row.end = "23:59";
  // Bitiş yazılmamışsa 3 saat varsayılır, gün sonunu geçmez
  row.end ??= Number(row.start.slice(0, 2)) >= 21 ? "23:59" : `${pad(Number(row.start.slice(0, 2)) + 3)}:${row.start.slice(3)}`;
  if (row.end <= row.start && !endsNextDay(row.start, row.end)) return { error: `Bitiş saati (${row.end}) başlangıçtan (${row.start}) önce` };
  for (const [k, label] of [["total", "Tutar"], ["paid", "Alınan ödeme"]] as const) {
    const v = g(k, 40);
    if (!v) continue;
    const m = parseSheetMoney(v);
    if (m === null) return { error: `${label} anlaşılamadı: ${v}` };
    row[k] = m || null;
  }
  const guests = g("guests", 20);
  if (guests) {
    const n = Number(guests.replace(/[^\d]/g, ""));
    if (!Number.isInteger(n) || n > 100000) return { error: `Kişi sayısı anlaşılamadı: ${guests}` };
    row.guests = n || null;
  }
  if (row.paid) {
    const po = g("paidOn", 40);
    row.paidOn = po ? parseSheetDate(po) : today;
    if (!row.paidOn) return { error: `Ödeme tarihi anlaşılamadı: ${po}` };
  }
  return row;
}

// ───────────── Dosya okuma ─────────────

/** ; , veya sekme ayraçlı metin (tırnaklı hücreler dahil). */
export function parseDelimited(text: string): string[][] {
  const t = text.replace(/^\uFEFF/, "");
  const first = t.split(/\r?\n/, 1)[0] ?? "";
  const sep = ["\t", ";", ","].map((c) => [c, first.split(c).length] as const).sort((a, b) => b[1] - a[1])[0][0];
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let q = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) {
      if (ch === '"' && t[i + 1] === '"') (cell += '"'), i++;
      else if (ch === '"') q = false;
      else cell += ch;
    } else if (ch === '"' && cell === "") q = true;
    else if (ch === sep) (row.push(cell), (cell = ""));
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && t[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  if (cell !== "" || row.length) (row.push(cell), rows.push(row));
  return tidy(rows);
}

const tidy = (rows: string[][]) => rows.map((r) => r.map((c) => (c ?? "").trim())).filter((r) => r.some((c) => c !== ""));

const MAX_XML = 40 * 1024 * 1024;

/** Zip içinden adı verilen dosyayı açar. */
async function unzip(buf: Uint8Array, wanted: (name: string) => boolean): Promise<Map<string, string>> {
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  let end = buf.length - 22;
  while (end >= 0 && dv.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error("zip");
  let p = dv.getUint32(end + 16, true);
  const n = dv.getUint16(end + 10, true);
  const out = new Map<string, string>();
  for (let i = 0; i < n; i++) {
    const method = dv.getUint16(p + 10, true);
    const size = dv.getUint32(p + 20, true);
    const full = dv.getUint32(p + 24, true);
    const nl = dv.getUint16(p + 28, true);
    const name = new TextDecoder().decode(buf.subarray(p + 46, p + 46 + nl));
    const local = dv.getUint32(p + 42, true);
    p += 46 + nl + dv.getUint16(p + 30, true) + dv.getUint16(p + 32, true);
    if (!wanted(name)) continue;
    if (full > MAX_XML) throw new Error("büyük");
    const at = local + 30 + dv.getUint16(local + 26, true) + dv.getUint16(local + 28, true);
    const data = buf.slice(at, at + size);
    const bytes = method === 0 ? data : new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
    out.set(name, new TextDecoder().decode(bytes));
  }
  return out;
}

const unxml = (v: string) => v.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(x?)([0-9a-f]+);/gi, (_, x, c) => String.fromCodePoint(parseInt(c, x ? 16 : 10))).replace(/&amp;/g, "&");
const texts = (xml: string) => [...xml.replace(/<rPh[\s\S]*?<\/rPh>/g, "").matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map((m) => unxml(m[1])).join("");

/** .xlsx dosyasının ilk sayfasını satır × hücre metinlerine çevirir. */
export async function parseXlsx(buf: Uint8Array): Promise<string[][]> {
  const files = await unzip(buf, (n) => /^xl\/(sharedStrings\.xml|workbook\.xml|_rels\/workbook\.xml\.rels|worksheets\/[^/]+\.xml)$/.test(n));
  // İlk sayfa: çalışma kitabındaki sıra, dosya adındaki numarayla aynı olmayabilir
  const rid = /<sheet\s[^>]*r:id="([^"]+)"/.exec(files.get("xl/workbook.xml") ?? "")?.[1];
  const rel = [...(files.get("xl/_rels/workbook.xml.rels") ?? "").matchAll(/<Relationship\s[^>]*>/g)].map((m) => m[0]).find((r) => r.includes(`Id="${rid}"`));
  const target = rel ? /Target="([^"]+)"/.exec(rel)?.[1]?.replace(/^\/?(xl\/)?/, "xl/") : undefined;
  const sheet = files.get(target ?? "") ?? files.get("xl/worksheets/sheet1.xml") ?? [...files].find(([n]) => n.startsWith("xl/worksheets/"))?.[1];
  if (!sheet) throw new Error("sayfa");
  const shared = [...(files.get("xl/sharedStrings.xml") ?? "").matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => texts(m[1]));
  const rows: string[][] = [];
  for (const r of sheet.matchAll(/<row\b[^>]*?(?:\/>|>([\s\S]*?)<\/row>)/g)) {
    const row: string[] = [];
    let next = 0;
    for (const c of (r[1] ?? "").matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const ref = /\br="([A-Z]+)\d+"/.exec(c[1])?.[1];
      const col = ref ? [...ref].reduce((a, ch) => a * 26 + ch.charCodeAt(0) - 64, 0) - 1 : next;
      next = col + 1;
      if (col > 200) continue;
      const type = /\bt="([^"]+)"/.exec(c[1])?.[1];
      const v = /<v>([\s\S]*?)<\/v>/.exec(c[2] ?? "")?.[1];
      while (row.length < col) row.push("");
      row[col] = type === "s" ? (shared[Number(v)] ?? "") : type === "inlineStr" ? texts(c[2] ?? "") : type === "e" ? "" : unxml(v ?? "");
    }
    rows.push(row);
  }
  return tidy(rows);
}

/** Türkçe Excel CSV'leri çoğu zaman windows-1254 kaydeder; UTF-8 değilse ona göre okunur. */
export function decodeText(buf: Uint8Array): string {
  if (buf[0] === 0xff && buf[1] === 0xfe) return new TextDecoder("utf-16le").decode(buf);
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(buf);
  } catch {
    return new TextDecoder("windows-1254").decode(buf);
  }
}
