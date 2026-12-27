import { describe, expect, it } from "vitest";
import cities from "@/db/seed/cities.json";
import GUIDE_MAP from "@/content/rehber-harita.json";
import { IL_ADETLERI } from "@/content/yerel/notlar/adetler";
import { REHBERLI_HIZMETLER } from "@/lib/seo-geo";
import { cityMarriage } from "@/lib/tuik";
import { adetRehberi, hizmetRehberi } from "@/lib/yerel-hizmet";
import type { YerelRehber } from "@/lib/yerel-rehber";

type C = { name: string; slug: string; region: string; districts: { slug: string; name: string }[] };
const iller = cities as C[];
const adlar = (c: C) => new Map(c.districts.map((d) => [d.slug, d.name]));
const metin = (g: YerelRehber) => g.bolumler.flatMap((b) => [b.baslik, ...b.paragraflar, ...(b.maddeler ?? [])]).join(" ");
const uret = (h: (typeof REHBERLI_HIZMETLER)[number]) => iller.map((c) => hizmetRehberi({ hizmet: h, il: c.name, slug: c.slug, region: c.region, m: cityMarriage(c.slug)!, ilceAdlari: adlar(c) })!);

function benzerlik(a: string, b: string) {
  const p = (s: string) => {
    const w = s.toLocaleLowerCase("tr").split(/\s+/);
    return new Set(w.slice(4).map((_, i) => w.slice(i, i + 5).join(" ")));
  };
  const x = p(a), y = p(b);
  const ortak = [...x].filter((k) => y.has(k)).length;
  return ortak / (x.size + y.size - ortak);
}

describe("il + hizmet rehberleri", () => {
  it("81 ilin adet notu vardır; notlar rakamsız ve birbirinden farklıdır", () => {
    expect(new Set(Object.keys(IL_ADETLERI))).toEqual(new Set(iller.map((c) => c.slug)));
    const hepsi = Object.values(IL_ADETLERI).map((a) => a.adet);
    expect(new Set(hepsi).size).toBe(81);
    for (const a of Object.values(IL_ADETLERI)) expect(`${a.yemek} ${a.oyun} ${a.adet}`).not.toMatch(/\d|₺|%/);
  });
  it.each([...REHBERLI_HIZMETLER])("%s: her ilde dolu, fiyat yazmaz, illerin ortalama benzerliği düşüktür", (h) => {
    const m = uret(h).map(metin);
    for (const t of m) {
      expect(t.split(/\s+/).length).toBeGreaterThan(220);
      expect(t).not.toMatch(/₺|\bTL\b|undefined|NaN/);
    }
    let top = 0, n = 0;
    for (let i = 0; i < m.length; i += 4) for (let j = i + 1; j < m.length; j += 3) { top += benzerlik(m[i], m[j]); n++; }
    expect(top / n).toBeLessThan(0.45);
  });
  it("rehber yazısı bağlantıları var olan yazılara gider", () => {
    const var_ = new Set((GUIDE_MAP as unknown as string[][]).map((x) => `/rehber/${x[0]}`));
    const hepsi = [...REHBERLI_HIZMETLER.flatMap(uret), ...iller.map((c) => adetRehberi({ il: c.name, slug: c.slug, region: c.region, m: cityMarriage(c.slug)!, ilceAdlari: adlar(c) })!)];
    for (const g of hepsi) for (const b of g.bolumler) for (const l of b.baglantilar ?? []) if (l.href.startsWith("/rehber/")) expect(var_.has(l.href), l.href).toBe(true);
  });
});
