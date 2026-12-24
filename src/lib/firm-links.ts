/**
 * Firmanın profilinde paylaştığı bağlantılar: Instagram, Facebook, TikTok, YouTube, Google yorumları ve kendi sitesi.
 * Her bağlantı yalnızca kendi platformunun profil adresi olabilir; mesajlaşma, kısaltılmış ve ilan sitesi adresleri kabul edilmez.
 * Bu dosya hem kaydederken hem gösterirken kullanılır, böylece elle bozulmuş ya da eski bir kayıt sayfaya çıkmaz.
 */
import { withHttps } from "./url";

export const FIRM_LINK_KINDS = ["instagram", "facebook", "tiktok", "youtube", "google", "website"] as const;
export type FirmLinkKind = (typeof FIRM_LINK_KINDS)[number];
export type FirmLinks = Partial<Record<FirmLinkKind, string>>;

export const FIRM_LINKS: Record<FirmLinkKind, { label: string; field: string; placeholder: string; hint?: string }> = {
  instagram: { label: "Instagram", field: "Instagram", placeholder: "@firmaniz" },
  facebook: { label: "Facebook", field: "Facebook", placeholder: "facebook.com/firmaniz" },
  tiktok: { label: "TikTok", field: "TikTok", placeholder: "@firmaniz" },
  youtube: { label: "YouTube", field: "YouTube kanalı", placeholder: "@kanaliniz" },
  google: { label: "Google yorumları", field: "Google yorumları", placeholder: "maps.app.goo.gl/…", hint: "Google Haritalar'da firmanızı açın, Paylaş'a basıp bağlantıyı kopyalayın." },
  website: { label: "Web sitesi", field: "Web sitesi", placeholder: "firmaniz.com" },
};
export const isFirmLinkKind = (v: unknown): v is FirmLinkKind => typeof v === "string" && (FIRM_LINK_KINDS as readonly string[]).includes(v);

export type ParsedLink = { url: string } | { error: string };
const MAX_LENGTH = 255;

const is = (host: string, ...domains: string[]) => domains.some((d) => host === d || host.endsWith(`.${d}`));
const GOOGLE = /^(?:www\.|maps\.|search\.)?google\.(?:com|[a-z]{2}|com?\.[a-z]{2})$/;

const MESSAGING = ["whatsapp.com", "wa.me", "wa.link", "t.me", "telegram.me", "telegram.org", "m.me", "messenger.com", "signal.me"];
const SHORTENERS = ["bit.ly", "bitly.com", "tinyurl.com", "t.co", "cutt.ly", "is.gd", "v.gd", "rb.gy", "goo.gl", "ow.ly", "shorturl.at", "s.id", "t.ly", "buff.ly", "rebrand.ly", "share.google", "g.co"];
const LINK_PAGES = ["linktr.ee", "linkin.bio", "lnk.bio", "bio.link", "beacons.ai", "taplink.cc", "taplink.at", "campsite.bio", "allmylinks.com", "bio.site", "solo.to", "msha.ke", "linkpop.com", "carrd.co"];
const LISTINGS = ["dugun.com", "dugunbuketi.com", "duguno.com", "armut.com", "sahibinden.com", "letgo.com", "dolap.com", "hepsiemlak.com", "emlakjet.com", "dugunfirmalari.com", "theknot.com", "weddingwire.com", "bodas.net", "matrimonio.com", "mariages.net", "bridebook.com", "zankyou.com", "hitched.co.uk"];
const SOCIAL_FIELDS: [string[], string][] = [
  [["instagram.com", "instagr.am"], "Instagram"],
  [["facebook.com", "fb.com", "fb.me"], "Facebook"],
  [["tiktok.com"], "TikTok"],
  [["youtube.com", "youtu.be"], "YouTube"],
];

function toUrl(raw: string): URL | null {
  try {
    const u = new URL(String(withHttps(raw)));
    if ((u.protocol !== "https:" && u.protocol !== "http:") || u.username || u.password || u.port) return null;
    u.hostname = u.hostname.replace(/\.$/, "");
    return u;
  } catch {
    return null;
  }
}
/** "@firma" ya da "firma" yazılmışsa kullanıcı adı; adres yazılmışsa null */
function bareHandle(raw: string, re: RegExp): string | null {
  const h = raw.replace(/^@\s*/, "");
  // "firma.com" bir kullanıcı adı da olabilir; @ yazılmadıysa ve alan adına benziyorsa adres sayılır
  if (!raw.startsWith("@") && /\.(?:com|net|org|tr|co|me|am|be|ly|io|app)$/i.test(h)) return null;
  return re.test(h) ? h : null;
}
const segments = (u: URL) => u.pathname.split("/").filter(Boolean);

function instagram(raw: string): ParsedLink {
  const re = /^(?!\.)(?!.*\.\.)[a-z0-9._]{1,30}(?<!\.)$/i;
  const error = "Instagram kullanıcı adınızı yazın (ör. @firmaniz).";
  let handle = bareHandle(raw, re);
  if (!handle) {
    const u = toUrl(raw);
    if (!u || !is(u.hostname, "instagram.com", "instagr.am")) return { error };
    const [a, b] = segments(u);
    if (a && /^(p|reel|reels|tv|stories|explore|s|share)$/i.test(a)) return { error: "Bu bir gönderi bağlantısı. Profilinizin bağlantısını ya da kullanıcı adınızı yazın." };
    handle = a === "_u" ? b : a;
    if (!handle || !re.test(handle) || /^(accounts|direct|about|developer|legal|web|www|l)$/i.test(handle)) return { error };
  }
  return { url: `https://www.instagram.com/${handle.toLowerCase()}/` };
}

function facebook(raw: string): ParsedLink {
  const re = /^[a-z0-9.-]{3,80}$/i;
  const error = "Facebook sayfanızın adresini yazın (ör. facebook.com/firmaniz).";
  const handle = bareHandle(raw, re);
  if (handle) return { url: `https://www.facebook.com/${handle}` };
  const u = toUrl(raw);
  if (!u || !is(u.hostname, "facebook.com", "fb.com") || /^(l|lm|developers|business|apps)\./.test(u.hostname)) return { error };
  const [a, b, c] = segments(u);
  if (!a) return { error };
  const base = "https://www.facebook.com";
  const id = u.searchParams.get("id") ?? "";
  if (/^profile\.php$/i.test(a)) return /^\d{5,20}$/.test(id) ? { url: `${base}/profile.php?id=${id}` } : { error };
  if (/^(people|pages)$/i.test(a)) return b && c && /^\d{5,20}$/.test(c) ? { url: `${base}/${a.toLowerCase()}/${b}/${c}` } : { error };
  // Telefon uygulamasının "Bağlantıyı kopyala" ile verdiği sayfa adresi
  if (/^share$/i.test(a)) return b && !c && /^[a-z0-9]{6,40}$/i.test(b) ? { url: `${base}/share/${b}/` } : { error: "Bu bir gönderi bağlantısı. Sayfanızın adresini yazın." };
  if (/^p$/i.test(a)) return b && /\d{5,20}$/.test(b) ? { url: `${base}/p/${b}` } : { error };
  if (/^(groups|events|watch|reel|reels|story\.php|permalink\.php|photo|photo\.php|photos|videos|marketplace|sharer|sharer\.php|sharer|login|login\.php|l\.php|dialog|plugins|hashtag|help|gaming|messages|flx)$/i.test(a)) return { error: "Bu adres bir sayfa değil. Facebook sayfanızın adresini yazın." };
  return re.test(a) ? { url: `${base}/${a}` } : { error };
}

function tiktok(raw: string): ParsedLink {
  const re = /^[a-z0-9._]{2,24}$/i;
  const error = "TikTok kullanıcı adınızı yazın (ör. @firmaniz).";
  let handle = bareHandle(raw, re);
  if (!handle) {
    const u = toUrl(raw);
    if (!u || !is(u.hostname, "tiktok.com")) return { error };
    const [a, b] = segments(u);
    if (/^(vm|vt)\./.test(u.hostname) || a === "t") return { error: "Kısa bağlantı yerine TikTok kullanıcı adınızı yazın (ör. @firmaniz)." };
    if (b === "video" || b === "photo") return { error: "Bu bir video bağlantısı. Kullanıcı adınızı yazın (ör. @firmaniz)." };
    handle = a?.startsWith("@") ? a.slice(1) : null;
    if (!handle || !re.test(handle)) return { error };
  }
  return { url: `https://www.tiktok.com/@${handle.toLowerCase()}` };
}

function youtube(raw: string): ParsedLink {
  const re = /^[\p{L}\p{N}._·-]{3,30}$/u;
  const error = "YouTube kanal adınızı yazın (ör. @kanaliniz).";
  const handle = bareHandle(raw, re);
  if (handle) return { url: `https://www.youtube.com/@${encodeURIComponent(handle)}` };
  const u = toUrl(raw);
  if (!u || !is(u.hostname, "youtube.com", "youtu.be")) return { error };
  const [a, b] = segments(u);
  if (is(u.hostname, "youtu.be") || /^(watch|shorts|live|embed|playlist)$/.test(a ?? "")) return { error: "Bu bir video bağlantısı. Videolarınızı aşağıdaki Video galerisi bölümüne ekleyin, buraya kanalınızı yazın." };
  let name = "";
  try {
    name = decodeURIComponent(a ?? "");
  } catch {}
  if (name.startsWith("@") && re.test(name.slice(1))) return { url: `https://www.youtube.com/@${encodeURIComponent(name.slice(1))}` };
  if (a === "channel" && /^UC[A-Za-z0-9_-]{22}$/.test(b ?? "")) return { url: `https://www.youtube.com/channel/${b}` };
  if ((a === "c" || a === "user") && /^[A-Za-z0-9_.%-]{1,100}$/.test(b ?? "")) return { url: `https://www.youtube.com/${a}/${b}` };
  return { error };
}

/** Google'da işletme sayfasını açan adresler. Başka siteye yönlendiren Google adresleri (google.com/url gibi) kabul edilmez. */
function google(raw: string): ParsedLink {
  const error = "Google Haritalar'da firmanızı açıp Paylaş ile kopyaladığınız bağlantıyı yapıştırın.";
  const u = toUrl(raw);
  if (!u) return { error };
  const h = u.hostname;
  const path = u.pathname;
  if (h === "maps.app.goo.gl") return /^\/[A-Za-z0-9_-]{6,40}$/.test(path) ? { url: `https://${h}${path}` } : { error };
  if (h === "goo.gl") return /^\/maps\/[A-Za-z0-9_-]{4,40}$/.test(path) ? { url: `https://${h}${path}` } : { error };
  if (h === "g.page") return /^\/[A-Za-z0-9_./-]{2,120}$/.test(path) ? { url: `https://${h}${path}` } : { error };
  if (h === "g.co") return /^\/kgs\/[A-Za-z0-9_-]{4,40}$/.test(path) ? { url: `https://${h}${path}` } : { error };
  if (!GOOGLE.test(h)) return { error };
  const keep = (...keys: string[]) => {
    const q = new URLSearchParams();
    for (const k of keys) if (u.searchParams.get(k)) q.set(k, u.searchParams.get(k)!);
    return q.size ? `?${q}` : "";
  };
  if (/^\/local\/(reviews|writereview)$/.test(path)) return u.searchParams.get("placeid") ? { url: `https://search.google.com${path}${keep("placeid")}` } : { error };
  if (h.startsWith("maps.") || path === "/maps" || path.startsWith("/maps/")) {
    const place = /^\/maps\/(?:place|search)\/[^/]+/.exec(path);
    const query = keep("cid", "q", "query", "query_place_id", "ftid", "api");
    if (!place && !query) return { error };
    if (!place) return { url: `https://${h}${path}${query}` };
    const full = `https://${h}${path}${query}`;
    if (full.length <= MAX_LENGTH) return { url: full };
    // Uzun yer adresinde görünüm ayrıntıları atılır; yeri belirleyen "!1s0x…:0x…" kimliği korunur
    const ref = /!1s(0x[0-9a-f]+:0x[0-9a-f]+)/i.exec(path)?.[1];
    return { url: `https://${h}${place[0]}${ref ? `/data=!4m2!3m1!1s${ref}` : ""}` };
  }
  if (path === "/search") return u.searchParams.get("q") || u.searchParams.get("kgmid") ? { url: `https://www.google.com/search${keep("q", "kgmid", "ludocid")}${/^#lrd=[0-9a-fx:,]+$/i.test(u.hash) ? u.hash : ""}` } : { error };
  return { error };
}

function website(raw: string): ParsedLink {
  const error = "Geçerli bir web adresi girin (ör. firmaniz.com).";
  const u = toUrl(raw);
  if (!u) return { error };
  const h = u.hostname;
  // Alan adı olmalı: IP adresi ve yerel adlar kabul edilmez
  if (!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+(?:[a-z]{2,}|xn--[a-z0-9-]+)$/.test(h) || /\.(local|localhost|internal|invalid|test|example|lan|home|arpa|onion)$/.test(h)) return { error };
  if (is(h, "dugunos.com", "dugunos.com.tr")) return { error: "Buraya kendi sitenizi yazın; DüğünOS profiliniz zaten bu sayfa." };
  if (is(h, ...MESSAGING)) return { error: "Mesajlaşma bağlantısı eklenemez. Çiftler size telefonunuzdan ve DüğünOS mesajlarından ulaşır." };
  const social = SOCIAL_FIELDS.find(([d]) => is(h, ...d));
  if (social) return { error: `Bu bağlantıyı ${social[1]} alanına yazın.` };
  if (GOOGLE.test(h) || is(h, "maps.app.goo.gl", "g.page")) return { error: "Bu bağlantıyı Google yorumları alanına yazın." };
  if (is(h, ...SHORTENERS)) return { error: "Kısaltılmış bağlantı eklenemez. Sitenizin kendi adresini yazın." };
  if (is(h, ...LINK_PAGES)) return { error: "Bağlantı listesi sayfası eklenemez. Hesaplarınızı yukarıdaki alanlara ayrı ayrı yazın." };
  if (is(h, ...LISTINGS)) return { error: "Başka ilan sitelerindeki sayfalar eklenemez. Kendi sitenizin adresini yazın." };
  u.hash = "";
  for (const k of [...u.searchParams.keys()]) if (/^(utm_|fbclid$|gclid$|igsh)/i.test(k)) u.searchParams.delete(k);
  return { url: u.pathname === "/" && !u.search ? u.origin : u.href };
}

const PARSERS: Record<FirmLinkKind, (raw: string) => ParsedLink> = { instagram, facebook, tiktok, youtube, google, website };

/** Yazılan kullanıcı adını ya da adresi denetleyip düzgün adrese çevirir. */
export function parseFirmLink(kind: FirmLinkKind, raw: string): ParsedLink {
  const v = raw.trim();
  if (/\s/.test(v)) return { error: "Bağlantıda boşluk olmamalı." };
  const r = PARSERS[kind](v);
  if ("url" in r && r.url.length > MAX_LENGTH) return { error: kind === "google" ? "Bağlantı çok uzun. Google Haritalar'da Paylaş'a basıp kısa bağlantıyı kopyalayın." : "Bağlantı çok uzun." };
  return r;
}

/** Profilde gösterilecek bağlantılar: web sitesi kendi sütununda, diğerleri settings.links içinde durur. */
export function readFirmLinks(b: { website: string | null; settings: Record<string, unknown> | null | undefined }): { kind: FirmLinkKind; url: string }[] {
  const links = b.settings?.links;
  const saved: Record<string, unknown> = { ...(links && typeof links === "object" ? links : {}), website: b.website };
  return FIRM_LINK_KINDS.flatMap((kind) => {
    const v = saved[kind];
    if (typeof v !== "string" || !v) return [];
    const r = parseFirmLink(kind, v);
    return "url" in r ? [{ kind, url: r.url }] : [];
  });
}

/** Düzenleme alanında gösterilecek hali: telefonda sığsın diye "https://www." yazılmaz, kaydedince aynı adrese döner. */
export function firmLinkInput(kind: FirmLinkKind, url: string): string {
  if (kind === "instagram" || kind === "tiktok") return firmLinkText(kind, url);
  if (kind === "website") return url.replace(/^https:\/\//, "");
  let v = url;
  if (kind === "youtube") {
    try {
      v = decodeURIComponent(url);
    } catch {}
  }
  return v.replace(/^https:\/\/(www\.)?/, "");
}

/** Ekranda gösterilecek kısa ad: "@firma" ya da "firma.com" */
export function firmLinkText(kind: FirmLinkKind, url: string): string {
  if (kind === "google") return "Yorumları gör";
  let path = url;
  try {
    path = decodeURIComponent(url);
  } catch {}
  path = path.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  if (kind === "website") return path.split(/[/?]/)[0];
  const name = path.split("/").slice(1).join("/");
  if (kind === "instagram") return `@${name}`;
  if (kind === "facebook") return /^(share|people|pages|p|profile\.php)/.test(name) ? "Facebook sayfası" : name;
  return name.startsWith("@") ? name : "Kanalı aç";
}
