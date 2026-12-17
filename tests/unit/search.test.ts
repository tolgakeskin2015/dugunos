import { describe, expect, it } from "vitest";
import { parseSearchParams, searchHref } from "@/lib/search";

const today = new Date("2027-01-10T10:00:00Z");

describe("arama filtreleri", () => {
  it("geçerli filtreleri okur, geçersizleri yok sayar", () => {
    const f = parseSearchParams({ kategori: "dugun-salonlari", il: "34", ilce: "12", tarih: "2027-06-20", misafir: "300", fiyat: "1.500", puan: "4", sirala: "puan", q: " Kristal " }, today);
    expect(f).toMatchObject({ kategori: "dugun-salonlari", il: "34", ilce: 12, tarih: "2027-06-20", misafir: 300, fiyat: 150_000, puan: 4, sirala: "puan", q: "Kristal", sayfa: 1 });
    const bad = parseSearchParams({ kategori: "'; drop", il: "../x", tarih: "2026-01-01", misafir: "-5", puan: "9", sirala: "hack", sayfa: "0" }, today);
    expect(bad).toMatchObject({ kategori: undefined, il: undefined, tarih: undefined, misafir: undefined, puan: undefined, sirala: "onerilen", sayfa: 1 });
  });
  it("adres çubuğuna geri yazar ve filtre kaldırır", () => {
    const f = parseSearchParams({ kategori: "gelinlik", il: "istanbul", fiyat: "20000" }, today);
    expect(searchHref(f)).toBe("/ara?kategori=gelinlik&il=istanbul&fiyat=20000");
    expect(searchHref(f, { fiyat: undefined })).toBe("/ara?kategori=gelinlik&il=istanbul");
    expect(searchHref(f, { sayfa: 2 })).toContain("sayfa=2");
  });
});
