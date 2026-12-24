import { describe, expect, it, vi } from "vitest";
import sharp from "sharp";
import { withMediaCache, type EdgeCache } from "../../cloudflare/edge-cache";
import { DISPLAY_WIDTHS, mediaImg, SHARE_WIDTH, variantKeys, variantWidth } from "@/lib/media-variants";
import { DISPLAY, makeCopies, SHARE } from "../../scripts/fotograf-kopyalari.mjs";

type Copy = { w: number; body: Buffer };
const ID = "93b84a8f-9bc9-499f-b168-e79c440b4b57";
const get = (q = "") => new Request(`https://dugunos.com/api/v1/media/${ID}${q}`);

describe("fotoğraf kopyaları", () => {
  it("yalnızca tanımlı genişlikleri kabul eder; belgede kopya anahtarı üretmez; betikle aynı genişlikler", () => {
    expect(variantWidth(new URLSearchParams("w=480"))).toBe(480);
    for (const q of ["w=481", "w=", "", "w=99999", "w=abc"]) expect(variantWidth(new URLSearchParams(q))).toBeNull();
    expect(variantKeys("public/2026/12/a.png")).toContain("public/2026/12/a.png.w480");
    expect(variantKeys("private/2026/12/a.pdf")).toEqual([]);
    expect(mediaImg("x", "50vw").srcSet).toContain("/api/v1/media/x?w=160 160w");
    expect(DISPLAY).toEqual([...DISPLAY_WIDTHS]);
    expect(SHARE).toBe(SHARE_WIDTH);
  });

  it("kenar önbelleği genişlikleri ayrı tutar, hazır olmayan kopyayı kısa saklar", async () => {
    const m = new Map<string, Response>();
    const cache: EdgeCache = { match: async (k) => m.get(k.url)?.clone(), put: async (k, r) => void m.set(k.url, new Response(await r.arrayBuffer(), r)) };
    const jobs: Promise<unknown>[] = [];
    const ctx = { waitUntil: (p: Promise<unknown>) => void jobs.push(p) };
    const origin = vi.fn(async (r: Request) => new Response(r.url, { headers: { "cache-control": `public, max-age=${r.url.includes("w=480") ? 300 : 86400}` } }));
    for (const q of ["", "?w=480", "?w=77"]) await (await withMediaCache(get(q), ctx, cache, origin))!.text();
    await Promise.all(jobs);
    expect([...m.values()].map((r) => r.headers.get("cache-control"))).toEqual(["public, max-age=21600", "public, max-age=300"]);
    expect((await withMediaCache(get("?w=480"), ctx, cache, origin))!.headers.get("x-dos-cache")).toBe("HIT");
    expect(origin).toHaveBeenCalledTimes(2); // tanımsız genişlik aslının kopyasından gelir
  });

  it("kopyalar doğru boyda ve yönde üretilir, büyütülmez; paylaşım kopyası beyaz zeminli JPEG'dir", async () => {
    const photo = await sharp({ create: { width: 1300, height: 900, channels: 3, background: "#884422" } }).jpeg().withMetadata({ orientation: 6 }).toBuffer();
    const r: { width: number; height: number; copies: Copy[] } = await makeCopies(sharp, photo);
    expect([r.width, r.height]).toEqual([900, 1300]);
    const sizes = await Promise.all(r.copies.map(async (c: Copy) => [c.w, (await sharp(c.body).metadata()).width]));
    expect(sizes).toEqual([[160, 160], [480, 480], [960, 900], [1600, 900], [1200, 900]]);
    const clear = await sharp({ create: { width: 200, height: 200, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).png().toBuffer();
    const share = (await makeCopies(sharp, clear)).copies.find((c: Copy) => c.w === SHARE)!.body;
    expect((await sharp(share).metadata()).format).toBe("jpeg");
    expect((await sharp(share).stats()).channels[0].min).toBeGreaterThan(250);
  });
});
