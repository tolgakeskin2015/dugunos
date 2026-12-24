/**
 * Ziyaret ve üyelik kaynağı: ziyaretçinin hangi paylaşım, reklam ya da bağlantıyla geldiğini belirler.
 * Yalnızca günlük toplamlar tutulur; IP, çerez kimliği ya da kişi bilgisi saklanmaz.
 */
import type { SocialPlatform } from "./social";

export type TrafficMedium = "reklam" | "sosyal" | "arama" | "eposta" | "davet" | "baglanti" | "dogrudan" | "bilinmiyor";
export const MEDIUM_LABELS: Record<TrafficMedium, string> = {
  reklam: "Reklam",
  sosyal: "Sosyal medya",
  arama: "Arama",
  eposta: "E-posta",
  davet: "Davet",
  baglanti: "Başka site",
  dogrudan: "Doğrudan",
  bilinmiyor: "Bilinmiyor",
};

/** Bilinen kaynaklar. Burada olmayan site adları olduğu gibi gösterilir. */
export const SOURCE_LABELS: Record<string, string> = {
  google: "Google",
  bing: "Bing",
  yandex: "Yandex",
  duckduckgo: "DuckDuckGo",
  yahoo: "Yahoo",
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  youtube: "YouTube",
  x: "X",
  pinterest: "Pinterest",
  linkedin: "LinkedIn",
  whatsapp: "WhatsApp",
  telegram: "Telegram",
  "yapay-zeka": "Yapay zekâ asistanları",
  eposta: "E-posta",
  davetiye: "Çiftlerin davetiyeleri",
  "firma-davet": "Firma davetleri",
  "es-davet": "Eş ve aile davetleri",
  "firma-baglantisi": "Firmaların müşteri bağlantıları",
  dogrudan: "Doğrudan giriş",
  bilinmiyor: "Bilinmiyor",
  diger: "Diğer",
};
export const sourceLabel = (s: string) => SOURCE_LABELS[s] ?? s;

/** Takip bağlantısı oluştururken seçilebilen kanallar */
export const LINK_CHANNELS = ["instagram", "facebook", "tiktok", "youtube", "x", "google", "whatsapp", "pinterest", "linkedin", "eposta", "diger"] as const;
export type LinkChannel = (typeof LINK_CHANNELS)[number];

/** Tarayıcının bildirdiği ham bilgi. Sunucu hepsini yeniden denetler. */
export type RawSource = {
  /** Takip kodu (?k=) */
  k?: string;
  us?: string;
  um?: string;
  uc?: string;
  /** Google Ads tıklaması (gclid, gbraid, wbraid) */
  g?: boolean;
  /** Yönlendiren sitenin adı */
  r?: string;
  /** İlk açılan sayfa */
  p?: string;
};
export type Classified = { source: string; medium: TrafficMedium; campaign: string; landing: string };

const SEARCH: [RegExp, string][] = [
  [/(^|\.)google\.[a-z.]+$/, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)yandex\.[a-z.]+$/, "yandex"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/(^|\.)yahoo\.com$/, "yahoo"],
];
const SOCIAL: [RegExp, string][] = [
  [/(^|\.)instagram\.com$|^com\.instagram\./, "instagram"],
  [/(^|\.)facebook\.com$|(^|\.)fb\.(com|me)$|^com\.facebook\./, "facebook"],
  [/(^|\.)tiktok\.com$|^com\.zhiliaoapp\./, "tiktok"],
  [/(^|\.)youtube\.com$|(^|\.)youtu\.be$|^com\.google\.android\.youtube$/, "youtube"],
  [/(^|\.)(twitter|x)\.com$|^t\.co$/, "x"],
  [/(^|\.)pinterest\.[a-z.]+$|^pin\.it$/, "pinterest"],
  [/(^|\.)linkedin\.com$|^lnkd\.in$/, "linkedin"],
  [/(^|\.)whatsapp\.com$|^wa\.me$|^com\.whatsapp/, "whatsapp"],
  [/(^|\.)telegram\.org$|^t\.me$/, "telegram"],
];
const AI = /(^|\.)(chatgpt\.com|openai\.com|claude\.ai|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/;
const MAIL = /(^|\.)(mail\.google\.com|outlook\.(live|office)\.com|mail\.yahoo\.com|mail\.yandex\.[a-z.]+)$|^com\.google\.android\.gm$/;

/** Uygulama içi tarayıcılar yönlendiren site bildirmeyebilir; tarayıcı bilgisi kaynağı söyler. */
const IN_APP: [RegExp, string][] = [
  [/Instagram/i, "instagram"],
  [/FBAN|FBAV|FB_IAB/, "facebook"],
  [/musical_ly|BytedanceWebview|TikTok/i, "tiktok"],
  [/Pinterest/i, "pinterest"],
  [/LinkedInApp/i, "linkedin"],
];

const UTM_ALIAS: Record<string, string> = { ig: "instagram", insta: "instagram", fb: "facebook", meta: "facebook", yt: "youtube", tt: "tiktok", twitter: "x", adwords: "google", googleads: "google", "google-ads": "google", wa: "whatsapp", email: "eposta", mail: "eposta", newsletter: "eposta" };
const SOCIAL_KEYS = new Set(SOCIAL.map(([, k]) => k));
const SEARCH_KEYS = new Set(SEARCH.map(([, k]) => k));
const PAID = /^(cpc|ppc|cpm|cpv|paid|paid[-_ ]?social|paid[-_ ]?search|ads?|reklam|display|banner|retargeting)$/i;

const clean = (v: unknown, max: number) =>
  typeof v === "string"
    ? v.normalize("NFC").replace(/[^\p{L}\p{N} ._:+|()-]/gu, "").replace(/\s+/g, " ").trim().slice(0, max)
    : "";
const at = (path: string, prefix: string) => path === prefix || path.startsWith(`${prefix}/`);

/** Gizli anahtar ya da kişi bilgisi taşıyabilen adresler: yalnızca bölüm adı saklanır. */
const PRIVATE_SECTIONS: Record<string, string> = { "/dugun": "davetiye", "/d": "firma-davet", "/hosgeldin": "musteri-davet", "/davet": "es-davet", "/randevu": "firma-baglantisi", "/secim": "firma-baglantisi", "/sarki": "firma-baglantisi", "/ozet": "firma-baglantisi", "/akis": "firma-baglantisi" };
/** Zaten üye olanların döndüğü sayfalar ziyaret sayılmaz. */
const NOT_COUNTED = ["/panel", "/isletme", "/yonetim", "/giris", "/sifre-sifirla", "/sifremi-unuttum", "/e-posta-dogrula", "/abonelikten-cik"];
export const isCountedPath = (path: string) => !NOT_COUNTED.some((p) => at(path, p));

export function cleanLanding(path: unknown): string {
  if (typeof path !== "string" || !path.startsWith("/")) return "";
  const p = path.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
  const section = Object.keys(PRIVATE_SECTIONS).find((s) => at(p, s));
  if (section) return section;
  // Üye alanları ve tek kullanımlık bağlantılar (şifre sıfırlama gibi) hiç saklanmaz
  if (!isCountedPath(p)) return NOT_COUNTED.find((s) => at(p, s))!;
  return /^\/[a-z0-9/_-]*$/.test(p) && p.length <= 160 ? p : "/diger";
}

/** `k` kodu önceden bulunmuşsa `link` ile gelir; bulunamayan kod yok sayılır. */
export function classify(raw: RawSource, opts: { userAgent?: string; link?: { source: string; medium: TrafficMedium; campaign: string } | null } = {}): Classified {
  const landing = cleanLanding(raw.p);
  if (opts.link) return { ...opts.link, landing };
  const host = clean(raw.r, 120).toLowerCase().replace(/^www\./, "");
  const campaign = clean(raw.uc, 80);

  const us = clean(raw.us, 40).toLowerCase().replace(/ /g, "-");
  if (us) {
    const source = UTM_ALIAS[us] ?? us;
    const um = clean(raw.um, 40);
    const medium: TrafficMedium = PAID.test(um) || raw.g ? "reklam" : SOCIAL_KEYS.has(source) ? "sosyal" : source === "eposta" || /^e?-?mail$/i.test(um) ? "eposta" : SEARCH_KEYS.has(source) ? "arama" : "baglanti";
    return { source: AI.test(source) ? "yapay-zeka" : source, medium, campaign, landing };
  }
  if (raw.g) return { source: "google", medium: "reklam", campaign, landing };

  const section = PRIVATE_SECTIONS[landing];
  if (section) return { source: section, medium: section === "firma-baglantisi" ? "baglanti" : "davet", campaign: "", landing };

  if (host) {
    if (AI.test(host)) return { source: "yapay-zeka", medium: "baglanti", campaign, landing };
    if (MAIL.test(host)) return { source: "eposta", medium: "eposta", campaign, landing };
    const social = SOCIAL.find(([re]) => re.test(host));
    if (social) return { source: social[1], medium: "sosyal", campaign, landing };
    const search = SEARCH.find(([re]) => re.test(host));
    if (search) return { source: search[1], medium: "arama", campaign, landing };
    if (/^[a-z0-9.-]+\.[a-z]{2,}$/.test(host)) return { source: host.slice(0, 40), medium: "baglanti", campaign, landing };
  }
  const app = opts.userAgent ? IN_APP.find(([re]) => re.test(opts.userAgent!)) : undefined;
  if (app) return { source: app[1], medium: "sosyal", campaign, landing };
  return { source: "dogrudan", medium: "dogrudan", campaign: "", landing };
}

export const UNKNOWN_SOURCE: Classified = { source: "bilinmiyor", medium: "bilinmiyor", campaign: "", landing: "" };

/** Arama motoru tarayıcıları ve otomasyon araçları sayılmaz. */
export const isBot = (ua: string) => !ua || /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|facebookexternalhit|monitor|curl|wget|python|axios|node-fetch|okhttp/i.test(ua);

// ───────────── Takip kodları ─────────────

export const isLinkCode = (v: unknown): v is string => typeof v === "string" && /^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$/.test(v) && !v.startsWith("s-");

const POST_KEYS: Record<string, SocialPlatform> = { ig: "instagram", fb: "facebook", yt: "youtube", tt: "tiktok", x: "x" };
const postKey = (p: SocialPlatform) => Object.keys(POST_KEYS).find((k) => POST_KEYS[k] === p)!;
export const postCode = (platform: SocialPlatform, postId: string) => `s-${postKey(platform)}-${postId.slice(0, 8)}`;
export function parsePostCode(v: string): { platform: SocialPlatform; idPrefix: string } | null {
  const m = /^s-(ig|fb|yt|tt|x)-([0-9a-f]{8})$/.exec(v);
  return m ? { platform: POST_KEYS[m[1]], idPrefix: m[2] } : null;
}

/** Tablodaki kampanya alanı: takip bağlantısı "k:kod", sosyal medya gönderisi "p:ilk8hane", diğerleri utm_campaign metni. */
export const linkCampaign = (code: string) => `k:${code}`;
export const postCampaign = (idPrefix: string) => `p:${idPrefix}`;

/** Bağlantıların tıklanabildiği platformlar. Instagram ve TikTok metninde bağlantı tıklanmaz, bu yüzden metin sade kalır. */
const CLICKABLE = new Set<SocialPlatform>(["facebook", "youtube", "x"]);
/** Gönderi metnindeki dugunos.com adreslerine gönderinin takip kodunu ekler; böylece üye getiren gönderi bilinir. */
export function tagCaption(text: string, platform: SocialPlatform, postId: string, max = Infinity): string {
  if (!CLICKABLE.has(platform)) return text;
  const out = text.replace(/(?<![\p{L}\p{N}_@./-])(?:https?:\/\/)?(?:www\.)?dugunos\.com(\/[a-z0-9/_-]*)?(?![\p{L}\p{N}_/?#@%-]|\.[\p{L}\p{N}])/giu, (m, path: string | undefined) => (path && at(path, "/r") ? m : `https://dugunos.com${path ?? "/"}?k=${postCode(platform, postId)}`));
  // X bağlantıları sabit 23 karakter sayar
  return platform !== "x" && Array.from(out).length > max ? text : out;
}

/** Takip bağlantısının hedefi yalnızca kendi sitemizdeki bir sayfa olabilir. */
export function cleanTarget(v: string): string | null {
  const t = v.trim().replace(/^(https?:\/\/)?(www\.)?dugunos\.com/i, "") || "/";
  const path = t.split(/[?#]/)[0];
  return path.startsWith("/") && !path.startsWith("//") && /^\/[a-z0-9/_-]*$/.test(path) && path.length <= 160 && !at(path, "/r") && !at(path, "/api") ? path : null;
}
export const shortUrl = (origin: string, code: string) => `${origin.replace(/\/$/, "")}/r/${code}`;
export const taggedUrl = (origin: string, target: string, code: string) => `${origin.replace(/\/$/, "")}${target}?k=${code}`;
