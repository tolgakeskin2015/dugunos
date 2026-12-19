import { describe, expect, it } from "vitest";
import cities from "@/db/seed/cities.json";
import { cityMarriage, districtMarriage } from "@/lib/tuik";
import { yerelRehber, type RehberGirdi } from "@/lib/yerel-rehber";
import { ek } from "@/lib/tr-ek";

type C = { name: string; slug: string; region: string; districts: { name: string; slug: string }[] };
const bos = { salon: [], gelinlik: [], kuafor: [], fotograf: [] };

function girdiler(c: C): RehberGirdi[] {
  const m = cityMarriage(c.slug)!;
  const names = new Map(c.districts.map((d) => [d.slug, d.name]));
  const dig = (ex?: string) => m.topDistricts.filter((x) => x.slug !== ex).map((x) => ({ ...x, name: names.get(x.slug)! }));
  const base = { cityName: c.name, citySlug: c.slug, region: c.region, m, firms: {}, firmTotal: 0, prices: bos, ilceSayisi: c.districts.length };
  return [
    { ...base, kind: "city", name: c.name, slug: c.slug, digerIlceler: dig() },
    ...c.districts.map((d) => ({ ...base, kind: "district" as const, name: d.name, slug: d.slug, d: districtMarriage(c.slug, d.slug), digerIlceler: dig(d.slug) })),
  ];
}
const metin = (g: RehberGirdi) => {
  const r = yerelRehber(g);
  return [...r.bolumler.flatMap((b) => [b.baslik, ...b.paragraflar, ...(b.maddeler ?? [])]), ...r.sss.flatMap((f) => [f.s, f.c])].join(" ");
};
const shingles = (t: string) => {
  const w = t.toLocaleLowerCase("tr").replace(/[^\p{L}\p{N} ]/gu, " ").split(/\s+/).filter(Boolean);
  return new Set(w.slice(0, -4).map((_, i) => w.slice(i, i + 5).join(" ")));
};
const jac = (a: Set<string>, b: Set<string>) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i); };

describe("Türkçe ekler", () => {
  it("ünlü uyumu ve ünsüz benzeşmesi", () => {
    expect(ek("Kadıköy", "de")).toBe("Kadıköy'de");
    expect(ek("İstanbul", "de")).toBe("İstanbul'da");
    expect(ek("Erciş", "de")).toBe("Erciş'te");
    expect(ek("Kars", "den")).toBe("Kars'tan");
    expect(ek("Van", "in")).toBe("Van'ın");
    expect(ek("Yozgat", "in")).toBe("Yozgat'ın");
    expect(ek("Rize", "in")).toBe("Rize'nin");
    expect(ek("Ordu", "e")).toBe("Ordu'ya");
    expect(ek("Üsküdar", "e")).toBe("Üsküdar'a");
    expect(ek("Bolu", "in")).toBe("Bolu'nun");
    expect(ek("Ürgüp", "in")).toBe("Ürgüp'ün");
  });
});

describe("il ve ilçe düğün rehberi", () => {
  const all = (cities as C[]).flatMap(girdiler);

  it("her il ve ilçe için eksiksiz, güçlü bir yazı kurulur", () => {
    expect(all.length).toBeGreaterThan(1000);
    for (const g of all) {
      const t = metin(g);
      expect(t, g.slug).not.toMatch(/undefined|NaN|null|\[object/);
      expect(t.split(/\s+/).length, g.slug).toBeGreaterThan(800);
      expect(t).toContain(g.name);
      const r = yerelRehber(g);
      expect(r.bolumler.length).toBeGreaterThanOrEqual(8);
      expect(r.sss.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("fiyat yalnızca işletme verisi varken yazılır", () => {
    const g = all.find((x) => x.slug === "kadikoy")!;
    expect(metin(g)).not.toMatch(/₺|TL\b/);
    const withPrice = { ...g, prices: { ...bos, salon: [{ unit: "kisi", firms: 4, min: 50000, median: 80000, max: 120000 }] } };
    expect(metin(withPrice)).toMatch(/4 düğün salonu işletmesinin/);
  });

  it("aynı ildeki ilçe yazıları birbirinin kopyası değildir", () => {
    for (const il of ["istanbul", "yozgat", "van", "antalya"]) {
      const c = (cities as C[]).find((x) => x.slug === il)!;
      const sh = girdiler(c).slice(1).map((g) => shingles(metin(g)));
      const v: number[] = [];
      for (let i = 0; i < sh.length; i++) for (let j = i + 1; j < sh.length; j++) v.push(jac(sh[i], sh[j]));
      const ort = v.reduce((a, b) => a + b, 0) / v.length;
      expect(ort, il).toBeLessThan(0.35);
    }
  });
});
