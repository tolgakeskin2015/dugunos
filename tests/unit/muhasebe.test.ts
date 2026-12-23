import { describe, expect, it } from "vitest";
import { invoiceTotals, isValidTckn, isValidVkn, nextOccurrence, vatInside } from "@/lib/accounting";

describe("muhasebe hesapları", () => {
  it("fatura toplamı ve KDV satır satır yuvarlanır", () => {
    expect(invoiceTotals([{ title: "a", quantity: 3, unitPrice: 33_33, vatRate: 20 }, { title: "b", quantity: 1, unitPrice: 10_05, vatRate: 10 }])).toEqual({ net: 110_04, vat: 20_00 + 1_01, total: 131_05 });
    expect(vatInside(120_00, 20)).toBe(20_00);
    expect(vatInside(120_00, 0)).toBe(0);
  });
  it("vergi ve T.C. kimlik numarası denetim basamağıyla doğrulanır", () => {
    expect(isValidVkn("1234567890")).toBe(true);
    expect(isValidVkn("1234567891")).toBe(false);
    expect(isValidTckn("10000000146")).toBe(true);
    expect(isValidTckn("10000000147")).toBe(false);
  });
  it("ayın 31'i kısa aylarda son güne iner ve sonra 31'e döner", () => {
    expect(nextOccurrence("2027-01-31", 1, 31)).toBe("2027-02-28");
    expect(nextOccurrence("2027-02-28", 1, 31)).toBe("2027-03-31");
    expect(nextOccurrence("2028-02-29", 12, 29)).toBe("2029-02-28");
  });
});
