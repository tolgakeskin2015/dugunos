import { describe, expect, it } from "vitest";
import cities from "@/db/seed/cities.json";
import data from "@/content/yerel/tuik-evlilik.json";
import { cityMarriage, districtMarriage, pctChange } from "@/lib/tuik";

type Il = { y2024: number; y2025: number; aylar: number[]; ilce: Record<string, [number, number, number, number]> };
const iller = (data as unknown as { iller: Record<string, Il> }).iller;

describe("TÜİK evlenme verisi", () => {
  it("81 ilin ve tüm ilçelerin verisi sitenin adresleriyle eşleşir", () => {
    expect(Object.keys(iller)).toHaveLength(81);
    for (const c of cities as { slug: string; districts: { slug: string }[] }[]) {
      expect(iller[c.slug], c.slug).toBeTruthy();
      for (const d of c.districts) expect(iller[c.slug].ilce[d.slug], `${c.slug}/${d.slug}`).toBeTruthy();
    }
  });

  it("il toplamları TÜİK'in Türkiye toplamıyla tutarlıdır", () => {
    const sum = Object.values(iller).reduce((a, c) => a + c.y2025, 0);
    expect(sum).toBe(552237);
    expect(Object.values(iller).reduce((a, c) => a + c.y2024, 0)).toBe(569983);
  });

  it("ilçe nüfusları TÜİK ADNKS 2025 Türkiye toplamına eşittir", () => {
    const all = Object.values(iller).flatMap((c) => Object.values(c.ilce));
    expect(all.reduce((a, v) => a + v[2], 0)).toBe(86092168);
    expect(all.reduce((a, v) => a + v[3], 0)).toBe(5536693);
    for (const v of all) expect(v[3]).toBeLessThanOrEqual(v[2]);
  });

  it("türetilen değerler doğru hesaplanır", () => {
    const ist = cityMarriage("istanbul")!;
    expect(ist.rank).toBe(1);
    expect(ist.topMonths).toHaveLength(3);
    const k = districtMarriage("istanbul", "kadikoy")!;
    expect(k.y2025).toBe(3422);
    expect(k.rankInCity).toBeGreaterThan(0);
    expect(k.nufus).toBe(458573);
    expect(k.beldeKoyPct).toBe(0);
    expect(k.rate).toBe(7.5);
    expect(ist.trRate).toBe(6.4);
    expect(pctChange(100, 90)).toBe(-10);
    expect(pctChange(0, 5)).toBeNull();
    expect(cityMarriage("olmayan-il")).toBeNull();
  });
});
