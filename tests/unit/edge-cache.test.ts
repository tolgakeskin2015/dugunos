import { describe, expect, it } from "vitest";
import { canonicalHostRedirect, FRESH_SECONDS, isCacheable, isPageRequest, WARM_PATHS, warmPages, withDeadline, withEdgeCache, withMediaCache, type EdgeCache } from "../../cloudflare/edge-cache";

function memCache(): EdgeCache & { size: () => number } {
  const m = new Map<string, Response>();
  return {
    async match(k) { const r = m.get(k.url); return r?.clone(); },
    async put(k, r) { m.set(k.url, new Response(await r.arrayBuffer(), r)); },
    size: () => m.size,
  };
}
const html = (body: string, extra: Record<string, string> = {}) =>
  new Response(body, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "private, no-cache, no-store, max-age=0, must-revalidate", ...extra } });

function ctx() {
  const jobs: Promise<unknown>[] = [];
  return { waitUntil: (p: Promise<unknown>) => void jobs.push(p), flush: () => Promise.all(jobs) };
}

describe("kenar önbelleği", () => {
  it("oturumlu, panel ve POST isteklerini önbelleğe almaz", () => {
    expect(isCacheable(new Request("https://dugunos.com/kategoriler"))).toBe(true);
    expect(isCacheable(new Request("https://dugunos.com/kategoriler", { headers: { cookie: "dos_cookie_pref=x" } }))).toBe(true);
    expect(isCacheable(new Request("https://dugunos.com/kategoriler", { headers: { cookie: "a=1; dos_session=abc" } }))).toBe(false);
    expect(isCacheable(new Request("https://dugunos.com/d/xyz", { headers: { cookie: "dos_dv_12345678=1" } }))).toBe(false);
    expect(isCacheable(new Request("https://dugunos.com/firma/a", { headers: { cookie: "dos_biz=1" } }))).toBe(false);
    expect(isCacheable(new Request("https://dugunos.com/panel"))).toBe(false);
    expect(isCacheable(new Request("https://dugunos.com/hosgeldin/ABCD2345"))).toBe(false);
    expect(isCacheable(new Request("https://dugunos.com/kayit/cift?davet=ABCD2345"))).toBe(false);
    expect(isCacheable(new Request("https://dugunos.com/isletme/takvim"))).toBe(false);
    expect(isCacheable(new Request("https://dugunos.com/api/health"))).toBe(false);
    expect(isCacheable(new Request("https://dugunos.com/giris/dogrulama"))).toBe(false);
    expect(isCacheable(new Request("https://dugunos.com/", { method: "POST", body: "x" }))).toBe(false);
  });

  it("giriş ve kayıt formlarını yalnızca kişiye özel bilgi taşımadığında önbelleğe alır", () => {
    const ok = (path: string, cookie = "") => isCacheable(new Request(`https://dugunos.com${path}`, { headers: { cookie } }));
    expect(ok("/giris")).toBe(true);
    expect(ok("/kayit/isletme?utm_source=x&_rsc=1")).toBe(true);
    expect(ok("/kayit/isletme?davet=ABC")).toBe(false);
    expect(ok("/giris?next=/panel")).toBe(false);
    expect(ok("/giris", "dos_session=abc")).toBe(false);
    expect(ok("/davet/abc")).toBe(false);
    // "/isletme" paneli kapalı, adı benzeyen tanıtım sayfası açık
    expect(ok("/isletme")).toBe(false);
    expect(ok("/isletmeler-icin")).toBe(true);
    expect(ok("/sifre-sifirla/abc")).toBe(false);
  });

  it("ısıtma: bir sayfa açılmasa da diğerleri denenir ve hepsi önbelleğe alınabilir sayfalardır", async () => {
    const seen: string[] = [];
    await warmPages("https://dugunos.com", async (url) => {
      seen.push(url);
      if (seen.length === 1) throw new Error("ağ");
      return new Response("ok");
    });
    expect(seen).toHaveLength(WARM_PATHS.length);
    expect(seen.every((u) => isCacheable(new Request(u)))).toBe(true);
  });

  it("yeni yayında eski yayının sayfasını göstermez", async () => {
    const cache = memCache();
    const c = ctx();
    const req = () => new Request("https://dugunos.com/rehber");
    await withEdgeCache(req(), c, cache, async () => html("eski"), 1000, "v1");
    await c.flush();
    expect(await (await withEdgeCache(req(), ctx(), cache, async () => html("yeni"), 2000, "v1")).text()).toBe("eski");
    expect(await (await withEdgeCache(req(), ctx(), cache, async () => html("yeni"), 2000, "v2")).text()).toBe("yeni");
  });

  it("ilk istekte üretir, sonra önbellekten verir, süre dolunca eskisini verip arka planda yeniler", async () => {
    const cache = memCache();
    let n = 0;
    const origin = async () => html(`sayfa ${++n}`);
    const req = () => new Request("https://dugunos.com/kategoriler");
    const t0 = 1_000_000;

    const c1 = ctx();
    const r1 = await withEdgeCache(req(), c1, cache, origin, t0);
    expect(await r1.text()).toBe("sayfa 1");
    expect(r1.headers.get("x-dos-cache")).toBe("MISS");
    expect(r1.headers.get("cache-control")).toContain("no-store");
    await c1.flush();

    const c2 = ctx();
    const r2 = await withEdgeCache(req(), c2, cache, origin, t0 + 1000);
    expect(r2.headers.get("x-dos-cache")).toBe("HIT");
    expect(await r2.text()).toBe("sayfa 1");
    expect(n).toBe(1);

    const c3 = ctx();
    const r3 = await withEdgeCache(req(), c3, cache, origin, t0 + (FRESH_SECONDS + 1) * 1000);
    expect(r3.headers.get("x-dos-cache")).toBe("STALE");
    expect(await r3.text()).toBe("sayfa 1");
    await c3.flush();
    expect(n).toBe(2);

    const r4 = await withEdgeCache(req(), ctx(), cache, origin, t0 + (FRESH_SECONDS + 2) * 1000);
    expect(await r4.text()).toBe("sayfa 2");
  });

  it("hata, yönlendirme ve çerez yazan yanıtları saklamaz", async () => {
    const cache = memCache();
    const c = ctx();
    await withEdgeCache(new Request("https://dugunos.com/a"), c, cache, async () => new Response("yok", { status: 404, headers: { "content-type": "text/html" } }));
    await withEdgeCache(new Request("https://dugunos.com/b"), c, cache, async () => html("x", { "set-cookie": "k=v" }));
    await withEdgeCache(new Request("https://dugunos.com/c"), c, cache, async () => new Response(null, { status: 307, headers: { location: "/" } }));
    await c.flush();
    expect(cache.size()).toBe(0);
  });

  it("RSC gezinti yanıtını sayfa HTML'inden ayrı saklar", async () => {
    const cache = memCache();
    const c = ctx();
    await withEdgeCache(new Request("https://dugunos.com/x"), c, cache, async () => html("<html>"));
    await withEdgeCache(new Request("https://dugunos.com/x", { headers: { rsc: "1" } }), c, cache, async () => new Response("rsc", { status: 200, headers: { "content-type": "text/x-component", "cache-control": "private, no-cache, no-store, max-age=0, must-revalidate" } }));
    await c.flush();
    expect(cache.size()).toBe(2);
    const r = await withEdgeCache(new Request("https://dugunos.com/x", { headers: { rsc: "1" } }), ctx(), cache, async () => html("yeni"));
    expect(await r.text()).toBe("rsc");
  });
});

describe("tek adres ve herkese açık görsel önbelleği", () => {
  it("www adresini yol ve sorguyu koruyarak 301 ile ana alan adına yönlendirir", () => {
    const r = canonicalHostRedirect(new Request("https://www.dugunos.com/kategori/gelinlik?sayfa=2"));
    expect(r?.status).toBe(301);
    expect(r?.headers.get("location")).toBe("https://dugunos.com/kategori/gelinlik?sayfa=2");
    expect(canonicalHostRedirect(new Request("https://dugunos.com/"))).toBeNull();
    const plain = canonicalHostRedirect(new Request("http://dugunos.com/rehber?sayfa=2"));
    expect(plain?.status).toBe(301);
    expect(plain?.headers.get("location")).toBe("https://dugunos.com/rehber?sayfa=2");
    expect(canonicalHostRedirect(new Request("http://localhost:3000/"))).toBeNull();
  });

  it("yalnızca public işaretli görselleri saklar; özel dosyaları asla saklamaz", async () => {
    const cache = memCache();
    const id = "0f8fad5b-d9cb-469f-a165-70867728950e";
    let n = 0;
    const pub = async () => new Response(`img${++n}`, { status: 200, headers: { "content-type": "image/webp", "cache-control": "public, max-age=86400" } });
    const c = ctx();
    const a = await withMediaCache(new Request(`https://dugunos.com/api/v1/media/${id}`), c, cache, pub);
    await c.flush();
    expect(a?.headers.get("x-dos-cache")).toBe("MISS");
    const b = await withMediaCache(new Request(`https://dugunos.com/api/v1/media/${id}`, { headers: { cookie: "dos_session=x" } }), c, cache, pub);
    expect(await b?.text()).toBe("img1");
    expect(b?.headers.get("x-dos-cache")).toBe("HIT");

    const priv = memCache();
    const p = async () => new Response("gizli", { status: 200, headers: { "content-type": "application/pdf", "cache-control": "private, no-store" } });
    await withMediaCache(new Request(`https://dugunos.com/api/v1/media/${id}`), c, priv, p);
    await c.flush();
    expect(priv.size()).toBe(0);
    expect(await withMediaCache(new Request("https://dugunos.com/api/health"), c, priv, p)).toBeNull();
  });
});

describe("istemci IP'si", () => {
  it("Cloudflare başlığını esas alır; sahte X-Forwarded-For ile hız sınırı atlatılamaz", async () => {
    const { clientIp } = await import("../../src/lib/request");
    expect(clientIp(new Headers({ "cf-connecting-ip": "203.0.113.7", "x-forwarded-for": "1.2.3.4, 203.0.113.7" }))).toBe("203.0.113.7");
    expect(clientIp(new Headers({ "x-forwarded-for": "1.2.3.4, 198.51.100.9" }))).toBe("198.51.100.9");
    expect(clientIp(new Headers())).toBe("unknown");
  });
});

describe("withDeadline", () => {
  const html = (path: string, extra: Record<string, string> = {}) => new Request(`https://dugunos.com${path}`, { headers: { accept: "text/html", ...extra } });
  const never = () => new Promise<Response>(() => {});

  it("cevap vermeyen sayfada kendini yenileyen 503 döner", async () => {
    const r = await withDeadline(html("/yonetim"), never, 20);
    expect(r.status).toBe(503);
    expect(r.headers.get("cache-control")).toBe("no-store");
    expect(await r.text()).toContain("yeniden");
  });

  it("RSC isteği de sınıra girer; zamanında gelen cevap aynen döner", async () => {
    const r1 = await withDeadline(new Request("https://dugunos.com/yonetim", { headers: { rsc: "1" } }), never, 20);
    expect(r1.status).toBe(503);
    const r2 = await withDeadline(html("/yonetim"), async () => new Response("ok"), 20);
    expect(await r2.text()).toBe("ok");
  });

  it("API, dosya ve POST istekleri sınırsızdır", () => {
    expect(isPageRequest(html("/api/v1/media/x"))).toBe(false);
    expect(isPageRequest(html("/icons/icon-192.png"))).toBe(false);
    expect(isPageRequest(new Request("https://dugunos.com/yonetim", { method: "POST", headers: { accept: "text/html" } }))).toBe(false);
    expect(isPageRequest(new Request("https://dugunos.com/yonetim", { headers: { accept: "*/*" } }))).toBe(false);
    expect(isPageRequest(html("/yonetim/firma-davetleri"))).toBe(true);
  });
});
