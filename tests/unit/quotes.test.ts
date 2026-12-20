import { describe, expect, it } from "vitest";
import { compareBids, maskContactInfo, parseBidLines } from "@/lib/quotes";

describe("teklif yardımcıları", () => {
  it("iletişim bilgisini gizler", () => {
    const r = maskContactInfo("Bizi 0532 123 45 67'den ya da info@salon.com, www.salon.com üzerinden arayın");
    expect(r.masked).toBe(true);
    expect(r.text).not.toMatch(/0532|info@|www\./);
    expect(maskContactInfo("300 kişilik salonumuz 14 Haziran'da müsait").masked).toBe(false);
  });
  it("kalem satırlarını kuruşa çevirir", () => {
    const r = parseBidLines("Salon kirası | 120.000\nYemek (900 × 300) | 270.000,50\n\n");
    expect(r.error).toBeUndefined();
    expect(r.items).toEqual([
      { description: "Salon kirası", amount: 12_000_000 },
      { description: "Yemek (900 × 300)", amount: 27_000_050 },
    ]);
    expect(parseBidLines("Sadece açıklama").error).toBeTruthy();
    expect(parseBidLines("Salon | on bin").error).toBeTruthy();
  });
  it("karşılaştırmada geçerli en düşük teklif işaretlenir", () => {
    const now = new Date("2027-01-01");
    const out = compareBids(
      [
        { id: "a", totalAmount: 500, status: "submitted", validUntil: new Date("2027-02-01") },
        { id: "b", totalAmount: 300, status: "submitted", validUntil: new Date("2026-12-01") },
        { id: "c", totalAmount: 400, status: "submitted", validUntil: null },
        { id: "d", totalAmount: 100, status: "rejected", validUntil: null },
      ],
      now,
    );
    expect(out.map((b) => b.id)).toEqual(["c", "a", "d", "b"]);
    expect(out.find((b) => b.lowest)?.id).toBe("c");
    expect(compareBids([{ id: "x", totalAmount: 1, status: "submitted", validUntil: null }]).some((b) => b.lowest)).toBe(false);
  });
});
