import { describe, expect, it } from "vitest";
import { afterCoupleSignup, safeNext } from "@/lib/url";

describe("kayıttan sonra dönülecek sayfa", () => {
  it("firmadan gelen yeni çift önce planını oluşturur, sonra firmaya döner", () => {
    expect(afterCoupleSignup("/firma/ornek#teklif-al")).toBe("/panel/baslangic?next=%2Ffirma%2Fornek%23teklif-al");
  });
  it("davet ve hazır plan bağlantıları olduğu gibi açılır", () => {
    expect(afterCoupleSignup("/davet/abc")).toBe("/davet/abc");
    expect(afterCoupleSignup("/panel/baslangic?il=34")).toBe("/panel/baslangic?il=34");
    expect(afterCoupleSignup("")).toBe("/panel/baslangic");
  });
  it("site dışına yönlendirme kabul edilmez", () => {
    for (const x of ["//kotu.example", "/\\kotu.example", "https://kotu.example", null]) expect(safeNext(x, "/panel")).toBe("/panel");
    expect(afterCoupleSignup("//kotu.example")).toBe("/panel/baslangic");
  });
});
