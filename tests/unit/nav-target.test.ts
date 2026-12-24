import { describe, expect, it } from "vitest";
import { opensPage } from "../../src/lib/nav-target";

describe("yükleniyor göstergesi", () => {
  const here = "https://dugunos.com/ara?il=6";
  it("başka sayfaya giden bağlantıda çıkar", () => {
    expect(opensPage("/kategoriler", here)).toBe(true);
    expect(opensPage("/ara?il=34", here)).toBe(true);
    expect(opensPage("/firma/abc#yorumlar", here)).toBe(true);
  });
  it("sayfayı değiştirmeyen bağlantıda çıkmaz", () => {
    for (const h of ["#ust", "/ara?il=6#liste", "/api/v1/hesap/verilerim", "/yonetim/muhasebe/dokum.csv", "tel:+905551112233", "mailto:a@b.co", "https://wa.me/90555", "http://["]) expect(opensPage(h, here)).toBe(false);
  });
});
