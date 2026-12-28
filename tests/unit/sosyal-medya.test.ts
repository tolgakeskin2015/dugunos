import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { READY_POSTS } from "@/content/sosyal";
import { DESIGNS } from "@/content/sosyal/tasarimlar";
import { SOCIAL_PLATFORMS, captionFor, captionLength, captionProblems, dateToTrLocal, nextFreeSlot, parseSocialSettings, postView, trLocalToDate } from "@/lib/social";

describe("sosyal medya: saatler", () => {
  const slots = [{ day: 1, time: "20:30" }, { day: 3, time: "20:30" }];
  it("Türkiye saatini doğru çevirir", () => {
    expect(trLocalToDate("2027-01-05T20:30")!.toISOString()).toBe("2027-01-05T17:30:00.000Z");
    expect(dateToTrLocal(new Date("2027-01-05T22:30:00Z"))).toBe("2027-01-06T01:30");
    expect(trLocalToDate("yarın")).toBeNull();
  });
  it("ilk boş saati bulur, dolu ve çok yakın saatleri atlar", () => {
    const mon = new Date("2027-01-04T09:00:00Z"); // Pazartesi
    const first = nextFreeSlot(slots, [], mon)!;
    expect(dateToTrLocal(first)).toBe("2027-01-04T20:30");
    const second = nextFreeSlot(slots, [first], mon)!;
    expect(dateToTrLocal(second)).toBe("2027-01-06T20:30");
    expect(dateToTrLocal(nextFreeSlot(slots, [first, second], mon)!)).toBe("2027-01-11T20:30");
    expect(dateToTrLocal(nextFreeSlot(slots, [], new Date("2027-01-04T17:25:00Z"))!)).toBe("2027-01-06T20:30");
    expect(nextFreeSlot([], [], mon)).toBeNull();
  });
  it("bozuk ayarları güvenli hâle getirir", () => {
    expect(parseSocialSettings(null).mode).toBe("onay");
    expect(parseSocialSettings({ mode: "otomatik", slots: [{ day: 9, time: "20:30" }, { day: 2, time: "25:00" }, { day: 2, time: "09:15" }] })).toEqual({ mode: "otomatik", slots: [{ day: 2, time: "09:15" }] });
  });
});

describe("sosyal medya: metin ve durum", () => {
  it("platforma özel metin ve sınırlar", () => {
    expect(captionFor({ ortak: "a", x: " b " }, "x")).toBe("b");
    expect(captionFor({ ortak: "a", x: " " }, "x")).toBe("a");
    expect(captionLength("bak dugunos.com/rehber/cok-uzun-bir-adres-olsa-bile", "x")).toBe(4 + 23);
    expect(captionProblems({ ortak: "a".repeat(300) }, ["x", "instagram"])).toHaveProperty("x");
    expect(captionProblems({ ortak: Array.from({ length: 31 }, (_, i) => `#e${i}`).join(" ") }, ["instagram"])).toHaveProperty("instagram");
  });
  it("gönderi durumu", () => {
    const later = new Date(Date.now() + 1e7);
    const past = new Date(Date.now() - 1e7);
    const st = (...x: string[]) => x.map((status) => ({ status }));
    expect(postView({ status: "draft", scheduledAt: null }, [])).toBe("taslak");
    expect(postView({ status: "approved", scheduledAt: later }, st("planned", "manual"))).toBe("planli");
    expect(postView({ status: "approved", scheduledAt: past }, st("published", "manual"))).toBe("elle");
    expect(postView({ status: "approved", scheduledAt: past }, st("published", "failed"))).toBe("hata");
    expect(postView({ status: "approved", scheduledAt: past }, st("published"))).toBe("yayinda");
  });
});

describe("sosyal medya: hazır içerikler", () => {
  const pub = path.resolve("public");
  it("bütün tasarımlar üretilmiştir ve metinleri günceldir", () => {
    expect(READY_POSTS.map((p) => p.key)).toEqual(DESIGNS.map((d) => d.key));
    for (const d of DESIGNS) {
      const p = READY_POSTS.find((x) => x.key === d.key)!;
      expect(p.captions).toEqual(d.captions);
      expect(p.plan).toBe(d.plan);
      if (d.plan) expect(trLocalToDate(d.plan), d.key).not.toBeNull();
    }
  });
  it.each(READY_POSTS.map((p) => [p.key, p] as const))("%s paylaşılabilir", (_, p) => {
    expect(captionProblems(p.captions, p.platforms)).toEqual({});
    for (const k of p.platforms) expect(SOCIAL_PLATFORMS[k].kinds as readonly string[]).toContain(p.kind);
    if (p.platforms.includes("youtube")) expect(p.captions.youtubeTitle!.length).toBeLessThanOrEqual(100);
    // Uzun ve kısa tire ile yapay vurgu kullanılmaz
    expect(Object.values(p.captions).join(" ")).not.toMatch(/[—–]/);
    for (const m of p.media) {
      for (const u of [m.url!, ...(m.cover?.url ? [m.cover.url] : [])]) {
        const f = path.join(pub, u);
        expect(existsSync(f), u).toBe(true);
        // Instagram görsel sınırı 8 MB, Cloudflare dosya sınırı 25 MB
        expect(statSync(f).size).toBeLessThan((u.endsWith(".mp4") ? 25 : 8) * 1024 * 1024);
      }
    }
  });
});
