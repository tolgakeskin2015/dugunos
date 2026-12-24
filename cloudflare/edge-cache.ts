/**
 * Giriş yapmamış ziyaretçiler için kenar önbelleği (Cloudflare Cache API, ücretsiz).
 *
 * Neden: Tüm herkese açık sayfalar her istekte sunucuda yeniden üretiliyor ve her seferinde
 * Frankfurt'taki veritabanına yeni bağlantı açılıyordu (0,3–2 sn; yoğunlukta 10 sn üzeri).
 * Burada oturumsuz GET isteklerinin yanıtı Cloudflare'in o şehirdeki veri merkezinde saklanır:
 * - FRESH_SECONDS içinde gelen istekler doğrudan önbellekten döner;
 * - sonrasında eski kopya hemen gösterilir ve sayfa arka planda yenilenir (stale-while-revalidate);
 * - STALE_SECONDS geçince kopya silinir, istek normal şekilde üretilir.
 * Oturum, aktif işletme veya düğün sitesi erişim çerezi olan istekler hiç önbelleğe girmez.
 */
import { SHRINK_HEADER, variantWidth } from "../src/lib/media-variants";
import type { Shrink } from "./media-variants";

export const FRESH_SECONDS = 120;
export const STALE_SECONDS = 60 * 60 * 24;
const STORED_AT = "x-dos-stored-at";

/** Kişiye özel veya işlem yapan yollar: asla önbelleğe alınmaz. */
const BYPASS_PREFIXES = [
  "/api/",
  "/panel",
  "/isletme",
  "/yonetim",
  "/dugun/",
  "/d/",
  "/akis/",
  "/secim/",
  "/sarki/",
  "/ozet/",
  "/randevu/",
  "/plan",
  "/giris",
  "/kayit",
  "/davet",
  "/sifre-sifirla",
  "/sifremi-unuttum",
  "/e-posta-dogrula",
  "/abonelikten-cik",
  "/_next/",
];

/** Yasaklı yolların altında olsa da herkese aynı görünen formlar. Adreste kişiye özel bilgi (davet kodu gibi) varsa saklanmaz. */
const SHARED_FORMS = new Set(["/giris", "/kayit", "/kayit/cift", "/kayit/isletme", "/sifremi-unuttum"]);
const isSharedForm = (url: URL) => SHARED_FORMS.has(url.pathname) && [...url.searchParams.keys()].every((k) => k === "_rsc" || TRACKING_PARAM.test(k));

/** Bu çerezlerden biri varsa sayfa kişiye özeldir (dos_cookie_pref yalnızca çerez tercihidir, sayfayı değiştirmez). */
const PRIVATE_COOKIE = /(?:^|;\s*)(dos_session|dos_biz|dos_dv_[^=]*)=/;

/** Next.js istemci gezintisi (RSC) yanıtlarını değiştiren başlıklar: önbellek anahtarına eklenir. */
const VARY_HEADERS = ["rsc", "next-router-prefetch", "next-router-segment-prefetch", "next-router-state-tree", "next-url"];

export function isCacheable(req: Request): boolean {
  if (req.method !== "GET") return false;
  const url = new URL(req.url);
  const path = url.pathname;
  if (!isSharedForm(url) && BYPASS_PREFIXES.some((p) => `${path}/`.startsWith(p.endsWith("/") ? p : `${p}/`))) return false;
  if (PRIVATE_COOKIE.test(req.headers.get("cookie") ?? "")) return false;
  if (req.headers.get("authorization")) return false;
  // Sunucu işlemleri (Server Actions) POST'tur; yine de başlık varsa geç.
  if (req.headers.get("next-action")) return false;
  return true;
}

/**
 * Ziyaret kaynağını taşıyan parametreler (takip kodu, reklam tıklama kimlikleri). Yalnızca tarayıcıda okunur,
 * sayfayı değiştirmez; her tıklamada farklı oldukları için ayıklanmazsa reklamdan gelen herkes yavaş yoldan geçer.
 */
const TRACKING_PARAM = /^(k|utm_[a-z_]+|gclid|gbraid|wbraid|gad_[a-z]+|fbclid|ttclid|igshid|igsh|msclkid|yclid|srsltid)$/;
export function withoutTracking(req: Request): Request {
  const url = new URL(req.url);
  const extra = [...url.searchParams.keys()].filter((k) => TRACKING_PARAM.test(k));
  if (!extra.length) return req;
  for (const k of extra) url.searchParams.delete(k);
  return new Request(url.toString(), req);
}

async function sha256(s: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Önbellek anahtarı: yayın sürümü + tam adres + RSC başlıkları + telefon uygulaması mı (Cache API yalnızca GET Request anahtarı kabul eder).
 * Sürüm şarttır: eski yayının HTML'i, yeni yayında artık bulunmayan CSS/JS dosyalarını çağırır ve sayfa biçimsiz görünür.
 */
export async function cacheKey(req: Request, version = ""): Promise<Request> {
  const url = new URL(req.url);
  const parts = VARY_HEADERS.map((h) => `${h}=${req.headers.get(h) ?? ""}`).join("&") + `&v=${version}${/DugunOSApp\//.test(req.headers.get("user-agent") ?? "") ? "&app=1" : ""}`;
  url.searchParams.set("__dos_v", (await sha256(parts)).slice(0, 24));
  return new Request(url.toString(), { method: "GET" });
}

/** Yalnızca başarılı, çerez yazmayan ve kendini "önbelleğe alma" diye işaretlemeyen yanıtlar saklanır. */
export function isStorable(res: Response): boolean {
  if (res.status !== 200) return false;
  if (res.headers.has("set-cookie")) return false;
  const type = res.headers.get("content-type") ?? "";
  if (!/text\/html|text\/x-component/.test(type)) return false;
  // Next yalnızca dinamik sayfalarda "private, no-cache, no-store" yazar; route handler'ların açık no-store'u korunur.
  const cc = res.headers.get("cache-control") ?? "";
  if (/no-store/.test(cc) && !/private, no-cache, no-store, max-age=0, must-revalidate/.test(cc)) return false;
  return true;
}

function forStorage(res: Response, now: number): Response {
  const headers = new Headers(res.headers);
  headers.set("cache-control", `public, max-age=${STALE_SECONDS}`);
  headers.set(STORED_AT, String(now));
  headers.delete("set-cookie");
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

/** Tarayıcıya giden kopya: tarayıcı saklamasın (giriş yapınca eski "Giriş Yap" düğmesi görünmesin). */
function forClient(res: Response, state: "HIT" | "STALE" | "MISS"): Response {
  const headers = new Headers(res.headers);
  headers.set("cache-control", "private, no-cache, no-store, max-age=0, must-revalidate");
  headers.delete(STORED_AT);
  headers.set("x-dos-cache", state);
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers });
}

/**
 * Beş dakikada bir açılan sayfalar (worker.ts → scheduled): ziyaretçi az olduğunda da Worker uyanık ve
 * bu sayfalar önbellekte hazır kalır; günün ilk ziyaretçisi beklemez.
 */
export const WARM_PATHS = ["/", "/kategoriler", "/ara", "/rehber", "/ciftler-icin", "/isletmeler-icin", "/giris", "/kayit", "/kayit/cift", "/kayit/isletme"];

/** İsteği genel adresten yapar ki sayfa, ziyaretçilerin kullandığı merkezde (placement) hazırlansın. */
export async function warmPages(origin: string, fetcher: (url: string) => Promise<Response>): Promise<void> {
  for (const path of WARM_PATHS) {
    try {
      const res = await fetcher(new URL(path, origin).toString());
      await res.body?.cancel();
      if (!res.ok) console.error(`[isitma] ${path} ${res.status}`);
    } catch {
      console.error(`[isitma] ${path} açılamadı`);
    }
  }
}

export type EdgeCache = { match(key: Request): Promise<Response | undefined>; put(key: Request, res: Response): Promise<void> };
type Ctx = { waitUntil(p: Promise<unknown>): void };

export async function withEdgeCache(original: Request, ctx: Ctx, cache: EdgeCache, origin: (r: Request) => Promise<Response>, now = Date.now(), version = ""): Promise<Response> {
  if (!isCacheable(original)) return origin(original);
  const req = withoutTracking(original);
  const key = await cacheKey(req, version);

  const refresh = async (): Promise<Response> => {
    const res = await origin(req);
    if (!isStorable(res)) return res;
    const [a, b] = res.body ? res.body.tee() : [null, null];
    const toStore = forStorage(new Response(a, res), now);
    ctx.waitUntil(cache.put(key, toStore).catch(() => undefined));
    return new Response(b, res);
  };

  let hit: Response | undefined;
  try {
    hit = await cache.match(key);
  } catch {
    hit = undefined;
  }
  if (hit) {
    const storedAt = Number(hit.headers.get(STORED_AT) ?? 0);
    const age = (now - storedAt) / 1000;
    if (age < FRESH_SECONDS) return forClient(hit, "HIT");
    if (age < STALE_SECONDS) {
      ctx.waitUntil(refresh().then((r) => r.body?.cancel()).catch(() => undefined));
      return forClient(hit, "STALE");
    }
  }
  const res = await refresh();
  return isStorable(res) ? forClient(res, "MISS") : res;
}

/* ───────── Herkese açık yüklenen görseller (/api/v1/media/<id>) ───────── */

export const MEDIA_EDGE_SECONDS = 60 * 60 * 6;
const MEDIA_PATH = /^\/api\/v1\/media\/[0-9a-f-]{36}$/i;

/**
 * Firma galerisi, paket ve logo gibi herkese açık dosyalar her istekte veritabanı + depolama okuması yapıyordu.
 * Yalnızca uygulamanın "public" işaretlediği yanıtlar (Cache-Control: public) kenarda 6 saat saklanır;
 * özel dosyalar "private, no-store" döndüğü için hiç saklanmaz. Anahtar yalnızca adrestir (çerez fark etmez,
 * çünkü saklanan her yanıt zaten herkese açıktır).
 * ?w= ile istenen küçük kopya depoda yoksa uygulama aslını SHRINK_HEADER işaretiyle döner; kopya burada üretilir
 * ve kaydedilir. Üretilemezse ziyaretçi asıl fotoğrafı görür.
 */
export async function withMediaCache(req: Request, ctx: Ctx, cache: EdgeCache, origin: (r: Request) => Promise<Response>, variants?: { shrink: Shrink; save: (url: URL, id: string, w: number, body: ArrayBuffer) => Promise<unknown> }): Promise<Response | null> {
  if (req.method !== "GET") return null;
  const url = new URL(req.url);
  if (!MEDIA_PATH.test(url.pathname)) return null;
  const w = variantWidth(url.searchParams);
  const key = new Request(`${url.origin}${url.pathname}${w ? `?w=${w}` : ""}`, { method: "GET" });
  let hit: Response | undefined;
  try {
    hit = await cache.match(key);
  } catch {
    hit = undefined;
  }
  if (hit) {
    const headers = new Headers(hit.headers);
    headers.set("x-dos-cache", "HIT");
    return new Response(hit.body, { status: hit.status, headers });
  }
  let res = await origin(req);
  if (w && res.status === 200 && res.headers.has(SHRINK_HEADER)) res = await shrunkResponse(res, url, w, ctx, variants);
  const cc = res.headers.get("cache-control") ?? "";
  if (res.status !== 200 || !/^public/.test(cc) || res.headers.has("set-cookie") || !res.body) return res;
  const [a, b] = res.body.tee();
  const stored = new Headers(res.headers);
  stored.set("cache-control", `public, max-age=${MEDIA_EDGE_SECONDS}`);
  ctx.waitUntil(cache.put(key, new Response(a, { status: 200, headers: stored })).catch(() => undefined));
  const out = new Headers(res.headers);
  out.set("x-dos-cache", "MISS");
  return new Response(b, { status: 200, headers: out });
}

async function shrunkResponse(res: Response, url: URL, w: number, ctx: Ctx, variants: Parameters<typeof withMediaCache>[4]): Promise<Response> {
  const headers = new Headers(res.headers);
  headers.delete(SHRINK_HEADER);
  if (!variants) return new Response(res.body, { status: 200, headers });
  const original = await res.arrayBuffer();
  try {
    const out = await variants.shrink(original, w);
    if (out) {
      headers.set("content-type", out.type);
      headers.set("content-length", String(out.body.byteLength));
      ctx.waitUntil(variants.save(url, url.pathname.split("/").pop()!, w, out.body).catch((e) => console.error("[kopya] kaydedilemedi", e)));
      return new Response(out.body, { status: 200, headers });
    }
  } catch (e) {
    console.error(`[kopya] üretilemedi: ${url.pathname} w=${w}`, e);
  }
  return new Response(original, { status: 200, headers });
}

/* ───────── Tek adres: www → dugunos.com ───────── */

/** www.dugunos.com isteklerini kalıcı (301) olarak ana alan adına yönlendirir; yol ve sorgu korunur. */
export function canonicalHostRedirect(req: Request, canonicalHost = "dugunos.com"): Response | null {
  const url = new URL(req.url);
  if (url.hostname !== `www.${canonicalHost}`) return null;
  url.hostname = canonicalHost;
  url.protocol = "https:";
  return new Response(null, { status: 301, headers: { location: url.toString(), "cache-control": "public, max-age=86400" } });
}

/* ───────── Takılan sayfa için süre sınırı ───────── */

export const PAGE_DEADLINE_MS = 20_000;

/** Sayfa (HTML) ve RSC isteği mi? API, medya ve dosyalar süre sınırına girmez. */
export function isPageRequest(req: Request): boolean {
  if (req.method !== "GET") return false;
  const path = new URL(req.url).pathname;
  if (path.startsWith("/api/") || path.startsWith("/_next/") || /\.[a-z0-9]{2,5}$/i.test(path)) return false;
  return req.headers.has("rsc") || (req.headers.get("accept") ?? "").includes("text/html");
}

const RETRY_PAGE = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Sayfa yükleniyor | DüğünOS</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#FAFAFC;color:#241B2B;font-family:system-ui,-apple-system,sans-serif;text-align:center;padding:24px}a,button{display:inline-block;margin-top:16px;border:0;border-radius:999px;background:#DC0052;color:#fff;font-weight:600;font-size:15px;padding:12px 24px;text-decoration:none}p{color:#6b6472;max-width:420px}.l{position:relative;width:96px;height:96px;margin:0 auto 20px;display:grid;place-items:center}.l img{width:56px;height:56px}.l i{position:absolute;inset:0;border:4px solid #FFE6F1;border-top-color:#DC0052;border-radius:50%;animation:d .9s linear infinite}@keyframes d{to{transform:rotate(360deg)}}</style></head>
<body><main><div class="l"><img src="/brand/brand-symbol.svg" alt=""><i></i></div><h1 style="font-size:22px">Sayfa beklenenden uzun sürdü</h1><p id="m">Birkaç saniye içinde otomatik olarak yeniden deneniyor…</p><button type="button" id="b">Şimdi yeniden dene</button></main>
<script>(function(){var k="dos_retry:"+location.pathname,n=+(sessionStorage.getItem(k)||0);document.getElementById("b").addEventListener("click",function(){location.reload()});if(n<2){sessionStorage.setItem(k,String(n+1));setTimeout(function(){location.reload()},1500)}else{sessionStorage.removeItem(k);document.getElementById("m").textContent="Bağlantı yavaş görünüyor. Lütfen biraz sonra tekrar deneyin."}})();</script></body></html>`;

/**
 * Sunucu bir sayfaya süre sınırı içinde cevap başlatmazsa sonsuza kadar beyaz ekran yerine
 * kendini yeniden deneyen kısa bir sayfa döner (503, önbelleğe alınmaz). RSC isteğinde 503
 * Next yönlendiricisini tam sayfa yüklemeye geçirir.
 */
export async function withDeadline(req: Request, origin: (r: Request) => Promise<Response>, ms = PAGE_DEADLINE_MS, onTimeout?: () => void): Promise<Response> {
  if (!isPageRequest(req)) return origin(req);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<Response>((resolve) => {
    timer = setTimeout(() => {
      console.error(`[deadline] ${ms} ms içinde cevap yok: ${new URL(req.url).pathname}`);
      onTimeout?.();
      resolve(new Response(RETRY_PAGE, { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "retry-after": "2" } }));
    }, ms);
  });
  try {
    return await Promise.race([origin(req), timeout]);
  } finally {
    clearTimeout(timer);
  }
}
