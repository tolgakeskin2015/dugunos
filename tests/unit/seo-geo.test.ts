import { describe, expect, it } from "vitest";
import { isGeoIndexable, seoPath } from "@/lib/seo-geo";

describe("il/ilçe indeksleme kuralı", () => {
  const base = { minFirms: 3 };
  it("il SEO'su kapalıyken hiçbir sayfa indekslenmez", () => {
    for (const kind of ["city", "district", "city-category", "district-category"] as const)
      expect(isGeoIndexable({ ...base, kind, citySeo: false, districtSeo: true, firmCount: 99, hasLocalText: true })).toBe(false);
  });
  it("il ve ilçe ana sayfaları yalnızca anahtar açıkken indekslenir", () => {
    expect(isGeoIndexable({ ...base, kind: "city", citySeo: true })).toBe(true);
    expect(isGeoIndexable({ ...base, kind: "district", citySeo: true, districtSeo: false })).toBe(false);
    expect(isGeoIndexable({ ...base, kind: "district", citySeo: true, districtSeo: true })).toBe(true);
  });
  it("kategori sayfaları eşik ya da yerel metin olmadan noindex kalır", () => {
    expect(isGeoIndexable({ ...base, kind: "city-category", citySeo: true, firmCount: 2 })).toBe(false);
    expect(isGeoIndexable({ ...base, kind: "city-category", citySeo: true, firmCount: 3 })).toBe(true);
    expect(isGeoIndexable({ ...base, kind: "city-category", citySeo: true, firmCount: 0, hasLocalText: true })).toBe(true);
    expect(isGeoIndexable({ ...base, kind: "district-category", citySeo: true, districtSeo: false, firmCount: 10 })).toBe(false);
    expect(isGeoIndexable({ ...base, kind: "district-category", citySeo: true, districtSeo: true, firmCount: 3 })).toBe(true);
  });
  it("eşik 0 girilse bile boş kategori sayfası indekslenmez", () => {
    expect(isGeoIndexable({ minFirms: 0, kind: "city-category", citySeo: true, firmCount: 0 })).toBe(false);
  });
  it("yerel metin adresi", () => {
    expect(seoPath("istanbul")).toBe("istanbul");
    expect(seoPath("istanbul", "kadikoy", "gelinlik")).toBe("istanbul/kadikoy/gelinlik");
    expect(seoPath("istanbul", null, "gelinlik")).toBe("istanbul/gelinlik");
  });
});
