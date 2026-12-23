import { describe, expect, it } from "vitest";
import { isStorable, withEdgeCache, withoutTracking, type EdgeCache } from "../../cloudflare/edge-cache";
import { reportText } from "@/lib/daily-report";
import { classify, cleanLanding, cleanTarget, isBot, isCountedPath, isLinkCode, parsePostCode, postCode, tagCaption } from "@/lib/traffic";

const src = (raw: Parameters<typeof classify>[0], userAgent?: string) => {
  const c = classify(raw, { userAgent });
  return `${c.source}/${c.medium}`;
};

describe("ziyaret kaynağı", () => {
  it("arama, sosyal medya, reklam ve doğrudan girişi ayırır", () => {
    expect(src({ r: "www.google.com.tr", p: "/" })).toBe("google/arama");
    expect(src({ r: "www.google.com", g: true, p: "/" })).toBe("google/reklam");
    expect(src({ r: "l.instagram.com", p: "/" })).toBe("instagram/sosyal");
    expect(src({ r: "com.instagram.android", p: "/" })).toBe("instagram/sosyal");
    expect(src({ us: "ig", um: "cpc", uc: "Ocak", p: "/" })).toBe("instagram/reklam");
    expect(src({ us: "facebook", um: "paid_social", p: "/" })).toBe("facebook/reklam");
    expect(src({ r: "mail.google.com", p: "/" })).toBe("eposta/eposta");
    expect(src({ us: "chatgpt.com", p: "/" })).toBe("yapay-zeka/baglanti");
    expect(src({ r: "gemini.google.com", p: "/" })).toBe("yapay-zeka/baglanti");
    expect(src({ r: "ornek.com", p: "/" })).toBe("ornek.com/baglanti");
    expect(src({ p: "/" })).toBe("dogrudan/dogrudan");
    expect(src({ p: "/" }, "Mozilla/5.0 (iPhone) Instagram 300.0")).toBe("instagram/sosyal");
  });

  it("davet ve davetiye sayfalarının gizli adresini saklamaz", () => {
    expect(classify({ p: "/dugun/elif-can/gizli-kod" })).toMatchObject({ source: "davetiye", medium: "davet", landing: "/dugun" });
    expect(cleanLanding("/d/ABC123")).toBe("/d");
    expect(cleanLanding("/davet/uzun-anahtar")).toBe("/davet");
    expect(cleanLanding("/sifre-sifirla/uzun-anahtar")).toBe("/sifre-sifirla");
    expect(cleanLanding("/rehber/nikah?x=1#y")).toBe("/rehber/nikah");
    expect(cleanLanding("/Garip <script>")).toBe("/diger");
    expect(cleanLanding("https://x.com")).toBe("");
  });

  it("panel sayfalarını saymaz, benzer adlı açık sayfaları sayar", () => {
    expect(isCountedPath("/isletme/takvim")).toBe(false);
    expect(isCountedPath("/yonetim")).toBe(false);
    expect(isCountedPath("/isletmeler-icin")).toBe(true);
    expect(isCountedPath("/kayit/isletme")).toBe(true);
  });

  it("botları ayıklar", () => {
    expect(isBot("Mozilla/5.0 (compatible; Googlebot/2.1)")).toBe(true);
    expect(isBot("")).toBe(true);
    expect(isBot("Mozilla/5.0 (Windows NT 10.0) Chrome/140 Safari/537.36")).toBe(false);
  });
});

describe("takip kodları", () => {
  const id = "1a2b3c4d-0000-4000-8000-000000000000";
  it("gönderi metnindeki adreslere kod ekler, e-postaya ve başka sitelere dokunmaz", () => {
    const k = `?k=s-fb-1a2b3c4d`;
    expect(tagCaption("Ücretsiz: dugunos.com", "facebook", id)).toBe(`Ücretsiz: https://dugunos.com/${k}`);
    expect(tagCaption("Bakın: https://dugunos.com/rehber/nikah. Sevgiler", "facebook", id)).toBe(`Bakın: https://dugunos.com/rehber/nikah${k}. Sevgiler`);
    expect(tagCaption("Yazın dugunos.com.", "facebook", id)).toBe(`Yazın https://dugunos.com/${k}.`);
    for (const t of ["info@dugunos.com", "dugunos.com.tr", "dugunos.com/ara?il=34", "dugunos.com/r/facebook", "yenidugunos.com"]) expect(tagCaption(t, "facebook", id)).toBe(t);
  });
  it("bağlantının tıklanmadığı platformlarda metni değiştirmez", () => {
    expect(tagCaption("dugunos.com", "instagram", id)).toBe("dugunos.com");
    expect(tagCaption("dugunos.com", "tiktok", id)).toBe("dugunos.com");
  });
  it("sınırı aşacaksa metni olduğu gibi bırakır", () => {
    expect(tagCaption("dugunos.com", "facebook", id, 20)).toBe("dugunos.com");
  });
  it("kodu geri çözer", () => {
    expect(parsePostCode(postCode("youtube", id))).toEqual({ platform: "youtube", idPrefix: "1a2b3c4d" });
    expect(parsePostCode("s-zz-1a2b3c4d")).toBeNull();
    expect(isLinkCode("s-yt-1a2b3c4d")).toBe(false);
    expect(isLinkCode("ocak-reklami")).toBe(true);
  });
  it("hedef yalnızca kendi sitemiz olabilir", () => {
    expect(cleanTarget("https://dugunos.com/isletmeler-icin?x=1")).toBe("/isletmeler-icin");
    expect(cleanTarget("")).toBe("/");
    for (const t of ["https://kotu.com", "//kotu.com", "https://dugunos.com.kotu.com/x", "https://dugunos.com@kotu.com", "/r/baska", "/api/health"]) expect(cleanTarget(t)).toBeNull();
  });
});

describe("kenar önbelleği ve takip parametreleri", () => {
  it("reklam parametrelerini ayıklar, sayfayı değiştirenleri korur", () => {
    const u = (x: string) => withoutTracking(new Request(`https://dugunos.com${x}`, { headers: { accept: "text/html" } }));
    expect(u("/?k=a-b&utm_source=x&fbclid=1").url).toBe("https://dugunos.com/");
    expect(u("/ara?kategori=dj&gclid=1").url).toBe("https://dugunos.com/ara?kategori=dj");
    expect(u("/?k=a").headers.get("accept")).toBe("text/html");
  });
  it("reklamdan gelen ziyaretçi sade adresin saklanan sayfasını alır", async () => {
    const store = new Map<string, Response>();
    const cache: EdgeCache = { match: async (k) => store.get(k.url)?.clone(), put: async (k, r) => void store.set(k.url, r) };
    const waits: Promise<unknown>[] = [];
    const seen: string[] = [];
    const get = (path: string) =>
      withEdgeCache(new Request(`https://dugunos.com${path}`), { waitUntil: (p) => void waits.push(p) }, cache, async (r) => {
        seen.push(r.url);
        const res = new Response("sayfa", { headers: { "content-type": "text/html" } });
        expect(isStorable(res)).toBe(true);
        return res;
      });
    await (await get("/?gclid=1")).text();
    await Promise.all(waits);
    const second = await get("/?gclid=2");
    expect(second.headers.get("x-dos-cache")).toBe("HIT");
    expect(seen).toEqual(["https://dugunos.com/"]);
  });
});

it("özet metninde önce bekleyen işler yazar", () => {
  const t = reportText({ covers: "2026-12-22", sections: [{ key: "a", title: "Ziyaret", icon: "x", href: "/", lines: [{ text: "5 ziyaret." }] }], todos: [{ text: "2 işletme onay bekliyor.", href: "/" }] });
  expect(t).toBe("Sizi bekleyenler\n• 2 işletme onay bekliyor.\n\nZiyaret\n• 5 ziyaret.");
});
