import { describe, expect, it, vi } from "vitest";
import { withMediaCache, type EdgeCache } from "../../cloudflare/edge-cache";
import { imageInfo } from "../../cloudflare/media-variants";
import { mediaImg, SHRINK_HEADER, variantKeys, variantWidth } from "@/lib/media-variants";

const ID = "93b84a8f-9bc9-499f-b168-e79c440b4b57";
const memCache = () => {
  const m = new Map<string, Response>();
  const c: EdgeCache = { match: async (k) => m.get(k.url)?.clone(), put: async (k, r) => void m.set(k.url, new Response(await r.arrayBuffer(), r)) };
  return { c, m };
};
const ctx = () => {
  const jobs: Promise<unknown>[] = [];
  return { waitUntil: (p: Promise<unknown>) => void jobs.push(p), flush: () => Promise.all(jobs) };
};
const pending = (w: number) => new Response("ASIL-DOSYA", { headers: { "content-type": "image/png", "cache-control": "public, max-age=86400", [SHRINK_HEADER]: String(w) } });
const get = (q = "") => new Request(`https://dugunos.com/api/v1/media/${ID}${q}`);

describe("fotoğraf kopyaları", () => {
  it("yalnızca tanımlı genişlikleri kabul eder; belge ve videoda kopya anahtarı üretmez", () => {
    expect(variantWidth(new URLSearchParams("w=480"))).toBe(480);
    for (const q of ["w=481", "w=", "", "w=99999", "w=abc"]) expect(variantWidth(new URLSearchParams(q))).toBeNull();
    expect(variantKeys("public/2026/12/a.png")).toContain("public/2026/12/a.png.w480");
    expect(variantKeys("private/2026/12/a.pdf")).toEqual([]);
    expect(mediaImg("x", "50vw").srcSet).toContain("/api/v1/media/x?w=160 160w");
  });

  it("kopya yoksa üretir, kaydeder, önbelleğe alır; iç işareti ziyaretçiye göndermez", async () => {
    const { c, m } = memCache();
    const x = ctx();
    const origin = vi.fn(async () => pending(480));
    const save = vi.fn(async () => undefined);
    const v = { shrink: vi.fn(async () => ({ body: new TextEncoder().encode("kucuk").buffer as ArrayBuffer, type: "image/webp" })), save };
    const r = (await withMediaCache(get("?w=480"), x, c, origin, v))!;
    expect(await r.text()).toBe("kucuk");
    expect(r.headers.get("content-type")).toBe("image/webp");
    expect(r.headers.has(SHRINK_HEADER)).toBe(false);
    await x.flush();
    expect(save).toHaveBeenCalledWith(expect.any(URL), ID, 480, expect.any(ArrayBuffer));
    expect((await withMediaCache(get("?w=480"), x, c, origin, v))!.headers.get("x-dos-cache")).toBe("HIT");
    expect(origin).toHaveBeenCalledTimes(1);
    // Asıl dosya ayrı anahtardadır; tanımsız genişlik aslına düşer
    expect([...m.keys()]).toEqual([`https://dugunos.com/api/v1/media/${ID}?w=480`]);
  });

  it("küçültme başarısızsa ya da görsel çok büyükse asıl fotoğraf gösterilir ve kopya kaydedilmez", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    for (const shrink of [async () => null, async () => { throw new Error("bozuk"); }]) {
      const save = vi.fn(async () => undefined);
      const r = (await withMediaCache(get("?w=960"), ctx(), memCache().c, async () => pending(960), { shrink, save }))!;
      expect(r.status).toBe(200);
      expect(await r.text()).toBe("ASIL-DOSYA");
      expect(r.headers.has(SHRINK_HEADER)).toBe(false);
      expect(save).not.toHaveBeenCalled();
    }
  });

  it("dosyayı çözmeden boyutunu okur", () => {
    const png = new Uint8Array(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64"));
    expect(imageInfo(png)).toEqual({ type: "image/png", width: 1, height: 1 });
    const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 4, 0, 0, 0xff, 0xc0, 0, 11, 8, 0x03, 0xe8, 0x07, 0xd0, 1, 0, 0, 0]);
    expect(imageInfo(jpg)).toEqual({ type: "image/jpeg", width: 2000, height: 1000 });
    expect(imageInfo(new Uint8Array(40))).toBeNull();
  });
});
