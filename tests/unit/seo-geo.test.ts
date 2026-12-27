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
  it("kategori sayfaları 3 firma eşiği olmadan noindex kalır; yerel metin tek başına yetmez", () => {
    expect(isGeoIndexable({ ...base, kind: "city-category", citySeo: true, firmCount: 2 })).toBe(false);
    expect(isGeoIndexable({ ...base, kind: "city-category", citySeo: true, firmCount: 3 })).toBe(true);
    expect(isGeoIndexable({ ...base, kind: "city-category", citySeo: true, firmCount: 0, hasLocalText: true })).toBe(false);
    expect(isGeoIndexable({ ...base, kind: "district-category", citySeo: true, districtSeo: false, firmCount: 10 })).toBe(false);
    expect(isGeoIndexable({ ...base, kind: "district-category", citySeo: true, districtSeo: true, firmCount: 3 })).toBe(true);
  });
  it("eşik 3'ün altına girilse bile 3 firmadan az sayfa indekslenmez", () => {
    expect(isGeoIndexable({ minFirms: 0, kind: "city-category", citySeo: true, firmCount: 0 })).toBe(false);
    expect(isGeoIndexable({ minFirms: 1, kind: "city-category", citySeo: true, firmCount: 2 })).toBe(false);
  });
  it("ile özgü rehberi olan il + hizmet sayfası firma beklemeden açılır; ilçe + hizmet sayfası beklemeye devam eder", () => {
    expect(isGeoIndexable({ ...base, kind: "city-category", citySeo: true, firmCount: 0, localGuide: true })).toBe(true);
    expect(isGeoIndexable({ ...base, kind: "city-category", citySeo: false, firmCount: 0, localGuide: true })).toBe(false);
    expect(isGeoIndexable({ ...base, kind: "district-category", citySeo: true, districtSeo: true, firmCount: 0, localGuide: true })).toBe(false);
  });
  it("yerel metin adresi", () => {
    expect(seoPath("istanbul")).toBe("istanbul");
    expect(seoPath("istanbul", "kadikoy", "gelinlik")).toBe("istanbul/kadikoy/gelinlik");
    expect(seoPath("istanbul", null, "gelinlik")).toBe("istanbul/gelinlik");
  });
});
