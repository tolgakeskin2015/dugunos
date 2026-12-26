import { describe, expect, it } from "vitest";
import cities from "@/db/seed/cities.json";
import { IL_NOTLARI } from "@/content/yerel/notlar/iller";
import { ILCE_NOTLARI } from "@/content/yerel/notlar/ilceler";
import { evlenmeTablosu } from "@/lib/tuik";

type C = { slug: string; districts: { slug: string }[] };
const iller = new Map((cities as C[]).map((c) => [c.slug, new Set(c.districts.map((d) => d.slug))]));

describe("il ve ilçe notları", () => {
  it("her ilin notu ve en az üç çekim yeri vardır", () => {
    expect(new Set(Object.keys(IL_NOTLARI))).toEqual(new Set(iller.keys()));
    for (const [il, n] of Object.entries(IL_NOTLARI)) {
      expect(n.yerler.length, il).toBeGreaterThanOrEqual(3);
      expect(n.ozet.length, il).toBeGreaterThan(120);
    }
  });
  it("ilçe notları var olan ilçelere ait, benzersiz ve rakamsızdır", () => {
    const hepsi: string[] = [];
    for (const [il, ilceler] of Object.entries(ILCE_NOTLARI))
      for (const [ilce, not] of Object.entries(ilceler)) {
        expect(iller.get(il)?.has(ilce), `${il}/${ilce}`).toBe(true);
        expect(not, `${il}/${ilce}`).not.toMatch(/\d|₺|%/);
        hepsi.push(not);
      }
    expect(new Set(hepsi).size).toBe(hepsi.length);
  });
});

describe("düğün istatistikleri", () => {
  it("81 ili içerir ve il toplamı Türkiye toplamını aşmaz", () => {
    const { iller: s, ilceler, turkiye } = evlenmeTablosu();
    expect(s).toHaveLength(81);
    expect(ilceler.length).toBeGreaterThan(960);
    expect(s[0].y2025).toBeGreaterThanOrEqual(s[80].y2025);
    expect(s.reduce((a, x) => a + x.y2025, 0)).toBeLessThanOrEqual(turkiye.y2025);
  });
});
