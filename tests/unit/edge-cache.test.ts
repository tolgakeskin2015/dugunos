import { describe, expect, it } from "vitest";
import { FRESH_SECONDS, isCacheable, withEdgeCache, type EdgeCache } from "../../cloudflare/edge-cache";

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
    expect(isCacheable(new Request("https://dugunos.com/isletme/takvim"))).toBe(false);
    expect(isCacheable(new Request("https://dugunos.com/api/health"))).toBe(false);
    expect(isCacheable(new Request("https://dugunos.com/giris"))).toBe(false);
    expect(isCacheable(new Request("https://dugunos.com/", { method: "POST", body: "x" }))).toBe(false);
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
