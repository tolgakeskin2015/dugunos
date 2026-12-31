/**
 * Firma davet sistemi — sunucu ve istemcide ortak, saf yardımcılar.
 * Görsel davetiye tasarımları: src/server/vendor-invite-image.tsx
 */

export const INVITE_DESIGNS = {
  foto: { label: "Fotoğraflı", hint: "Üstte firmanın kategorisine göre düğün fotoğrafı (varsayılan)" },
  murdum: { label: "Mürdüm Premium", hint: "Koyu zemin, WhatsApp'ta dikkat çeker" },
  pudra: { label: "Zarif Pudra", hint: "Açık zemin, davetiye kartı görünümü" },
} as const;
export type InviteDesign = keyof typeof INVITE_DESIGNS;
export const isInviteDesign = (v: unknown): v is InviteDesign => typeof v === "string" && v in INVITE_DESIGNS;

export const INVITE_SIZES = {
  kare: { w: 1080, h: 1080, label: "Kare (WhatsApp, Instagram gönderisi)" },
  dikey: { w: 1080, h: 1920, label: "Dikey (Instagram ve WhatsApp durum)" },
} as const;
export type InviteSize = keyof typeof INVITE_SIZES;
export const isInviteSize = (v: unknown): v is InviteSize => typeof v === "string" && v in INVITE_SIZES;

/** "Firma neden DüğünOS'u seçmeli" — görsel ve e-postada aynı 5 madde. Yalnızca var olan özellikler. */
export const INVITE_BENEFITS = [
  { title: "Tamamen ücretsiz:", text: "profil ve yönetim paneli" },
  { title: "Hazır müşteri:", text: "çiftler tarih ve bütçeyle teklif ister" },
  { title: "Tek panel:", text: "takvim, ödeme, personel, stok" },
  { title: "Adil sıralama:", text: "parayla öne geçme yok" },
  { title: "Google'da görünün:", text: "il ve ilçe sayfalarında" },
] as const;

export type InviteSource = "admin" | "couple" | "business";
export const inviteSource = (v: string): InviteSource => (v === "couple" || v === "business" ? v : "admin");

export type InviteView = {
  code: string;
  source: InviteSource;
  businessName: string;
  contactName?: string | null;
  categoryName?: string | null;
  cityName?: string | null;
  districtName?: string | null;
  coupleName?: string | null;
  /** source = business: davet eden firmanın adı */
  inviterName?: string | null;
  /** Rehberdeki firmadan bir çift gerçekten teklif istedi ve talep hâlâ açık */
  requested?: boolean;
  design: InviteDesign;
};

/** Kod: karışması kolay harfler (0/O, 1/I/L) olmadan 8 karakter. */
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
export function newInviteCode(len = 8) {
  const bytes = new Uint8Array(len);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join("");
}
export const isInviteCode = (v: string) => /^[2-9A-HJKMNP-Z]{8}$/.test(v);

export const SAMPLE_CODE = "ornek";
export const SAMPLE_INVITE: InviteView = {
  code: SAMPLE_CODE,
  source: "admin",
  businessName: "Örnek Düğün Salonu",
  categoryName: "Düğün salonu",
  cityName: "İstanbul",
  districtName: "Kadıköy",
  design: "foto",
};

export function invitePlace(v: Pick<InviteView, "cityName" | "districtName">) {
  if (v.districtName && v.cityName) return `${v.districtName}, ${v.cityName}`;
  return v.cityName ?? v.districtName ?? null;
}

const trLower = (s: string) => s.toLocaleLowerCase("tr-TR");

/** Görsel ve mesajlardaki metinler (tek kaynak). */
export function inviteCopy(v: InviteView) {
  const place = invitePlace(v);
  const area = v.districtName ?? v.cityName;
  const meta = [v.categoryName, place].filter(Boolean).join(" · ");
  if (v.source === "couple" && v.coupleName) {
    return {
      badge: "MÜŞTERİNİZDEN DAVET",
      kicker: `${v.coupleName} sizi davet ediyor`,
      meta,
      message: `Müşteriniz ${v.coupleName}, düğün hazırlığını DüğünOS'ta sizinle birlikte yönetmek istiyor.`,
      highlight: "Size ücretsiz bir profil ayırdık.",
      cta: "Profilinizi ücretsiz açın",
    };
  }
  if (v.source === "business" && v.inviterName) {
    return {
      badge: "İŞ ORTAĞINIZDAN DAVET",
      kicker: `${v.inviterName} sizi davet ediyor`,
      meta,
      message: `${v.inviterName}, DüğünOS'ta da sizinle birlikte çalışmak ve çiftlere birbirinizi önermek istiyor.`,
      highlight: "Size ücretsiz bir profil ayırdık.",
      cta: "Profilinizi ücretsiz açın",
    };
  }
  if (v.requested) {
    return {
      badge: "TEKLİF TALEBİ",
      kicker: "Bir çift sizden teklif istiyor",
      meta,
      message: "Düğün hazırlığı yapan bir çift, DüğünOS'taki firma kaydınızdan sizden fiyat teklifi istedi.",
      highlight: "Hesabınız onaylanınca talep panelinizde açılır.",
      cta: "Hesabınızı ücretsiz açın",
    };
  }
  const who = v.categoryName ? `${trLower(v.categoryName)} firmalarını` : "sizin gibi firmaları";
  return {
    badge: "ÖZEL DAVET",
    kicker: "Sizi DüğünOS'a davet ediyoruz",
    meta,
    message: area ? `${area} bölgesinde düğün hazırlığı yapan çiftler ${who} arıyor.` : `Düğün hazırlığı yapan çiftler ${who} arıyor.`,
    highlight: "DüğünOS'ta yeriniz ücretsiz olarak hazır.",
    cta: "Profilinizi ücretsiz açın",
  };
}

export function inviteUrl(appUrl: string, code: string) {
  return `${appUrl.replace(/\/$/, "")}/d/${code}`;
}
/** Görselde yazan kısa bağlantı (https:// olmadan). */
export const inviteShortLink = (appUrl: string, code: string) => inviteUrl(appUrl, code).replace(/^https?:\/\/(www\.)?/, "");

/** WhatsApp / e-posta düz metni. */
export function inviteMessage(v: InviteView, url: string) {
  const c = inviteCopy(v);
  const hello = v.contactName ? `Merhaba ${v.contactName},` : `Merhaba ${v.businessName} ekibi,`;
  const lines = [
    hello,
    "",
    v.source === "couple" && v.coupleName
      ? `Müşteriniz ${v.coupleName}, düğün hazırlıklarını DüğünOS'ta sizinle birlikte yönetmek istiyor.`
      : v.source === "business" && v.inviterName
        ? `${v.inviterName} olarak düğün firmalarını çiftlerle buluşturan DüğünOS'u kullanıyoruz. Siz de katılın, profillerimizde birbirimizi "birlikte çalıştığımız firmalar" arasında gösterelim.`
      : v.requested
        ? `${c.message} ${c.highlight}`
      : `DüğünOS, Türkiye'nin yeni düğün planlama platformu. ${c.message}`,
    "",
    "Neden DüğünOS?",
    ...INVITE_BENEFITS.map((b) => `• ${b.title} ${b.text}`),
    "",
    `Profilinizi ücretsiz açmak için: ${url}`,
  ];
  return lines.join("\n");
}

/** Türkiye cep/sabit numarasını wa.me biçimine çevirir (90XXXXXXXXXX). Geçersizse null. */
export function normalizePhone(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("0090")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = "9" + d;
  if (d.length === 10 && /^[2-5]/.test(d)) d = "90" + d;
  return /^90[2-5]\d{9}$/.test(d) ? d : null;
}

/** 905321234567 → 0532 123 45 67 */
export function formatPhone(raw: string | null | undefined) {
  const p = normalizePhone(raw);
  if (!p) return raw ?? "";
  const d = "0" + p.slice(2);
  return `${d.slice(0, 4)} ${d.slice(4, 7)} ${d.slice(7, 9)} ${d.slice(9)}`;
}

export function whatsappLink(phone: string | null | undefined, text: string) {
  const p = normalizePhone(phone);
  return `https://wa.me/${p ?? ""}?text=${encodeURIComponent(text)}`;
}

export const normalizeEmail = (raw: string | null | undefined) => {
  const e = raw?.trim().toLowerCase();
  return e && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) ? e : null;
};

/** Dosya adı: firma-adi-davetiye-kare.png */
export function inviteFileName(businessName: string, size: InviteSize) {
  const slug = trLower(businessName)
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
    .slice(0, 60);
  return `${slug || "firma"}-davetiye-${size}.png`;
}

// ───────── Toplu yükleme (CSV / yapıştırma) ─────────

export type InviteRow = { businessName: string; contactName?: string; email?: string; phone?: string; category?: string; city?: string; district?: string };

const HEADER_ALIASES: Record<string, keyof InviteRow> = {
  firma: "businessName", "firma adı": "businessName", "firma adi": "businessName", isletme: "businessName", "işletme": "businessName", ad: "businessName",
  yetkili: "contactName", "yetkili adı": "contactName", "yetkili adi": "contactName", kisi: "contactName", "kişi": "contactName",
  eposta: "email", "e-posta": "email", email: "email", mail: "email",
  telefon: "phone", tel: "phone", gsm: "phone", whatsapp: "phone",
  kategori: "category", sektor: "category", "sektör": "category",
  il: "city", sehir: "city", "şehir": "city",
  ilce: "district", "ilçe": "district",
};
const ORDER: (keyof InviteRow)[] = ["businessName", "contactName", "email", "phone", "category", "city", "district"];

function splitLine(line: string, sep: string) {
  const out: string[] = [];
  let cur = "";
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (q) {
      if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') q = false;
      else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === sep) { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out.map((c) => c.trim());
}

/**
 * Excel'den kopyalanan (sekme), ; ya da , ayırıcılı listeyi okur.
 * İlk satır başlıksa (firma, yetkili, e-posta, telefon, kategori, il, ilçe) sütunlar ona göre eşlenir;
 * değilse bu sırada kabul edilir.
 */
export function parseInviteRows(input: string, max = 500): { rows: InviteRow[]; errors: string[] } {
  const lines = input.replace(/^\uFEFF/, "").split(/\r?\n/).filter((l) => l.trim());
  if (!lines.length) return { rows: [], errors: [] };
  const sep = lines[0].includes("\t") ? "\t" : lines[0].includes(";") ? ";" : ",";
  const first = splitLine(lines[0], sep).map((h) => trLower(h));
  const isHeader = first.some((h) => h in HEADER_ALIASES && HEADER_ALIASES[h] === "businessName");
  const cols: (keyof InviteRow | null)[] = isHeader ? first.map((h) => HEADER_ALIASES[h] ?? null) : ORDER;
  const rows: InviteRow[] = [];
  const errors: string[] = [];
  lines.slice(isHeader ? 1 : 0).forEach((line, i) => {
    const cells = splitLine(line, sep);
    const r: Partial<InviteRow> = {};
    cols.forEach((k, j) => {
      if (k && cells[j]) r[k] = cells[j].slice(0, 200);
    });
    const n = i + (isHeader ? 2 : 1);
    if (!r.businessName) return void errors.push(`${n}. satır: firma adı boş.`);
    if (r.email && !normalizeEmail(r.email)) return void errors.push(`${n}. satır: e-posta geçersiz (${r.email}).`);
    if (rows.length >= max) return void errors.push(`${n}. satır: tek seferde en fazla ${max} firma eklenebilir.`);
    rows.push(r as InviteRow);
  });
  return { rows, errors };
}

/** Türkçe karakter ve büyük/küçük harf farkı gözetmeden eşleştirme anahtarı. */
export const matchKey = (s: string) =>
  trLower(s)
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u").replace(/â/g, "a").replace(/î/g, "i").replace(/û/g, "u")
    .replace(/[^a-z0-9]/g, "");
