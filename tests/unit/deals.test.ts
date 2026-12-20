import { describe, expect, it } from "vitest";
import { dealBadge, dealEndsLabel, fillTemplate, isDealLive, rejectBreakdown } from "@/lib/deals";

describe("kampanyalar ve hazır yanıtlar", () => {
  it("kampanya etiketi", () => {
    expect(dealBadge("percent", 15)).toBe("%15 indirim");
    expect(dealBadge("amount", 500_000)).toMatch(/5\.000/);
    expect(dealBadge("gift", null)).toBe("Hediye");
  });
  it("yayın aralığı başlangıç ve bitiş günlerini kapsar", () => {
    const d = { status: "active", validFrom: "2027-01-01", validUntil: "2027-01-31" };
    expect(isDealLive(d, "2027-01-01")).toBe(true);
    expect(isDealLive(d, "2027-01-31")).toBe(true);
    expect(isDealLive(d, "2027-02-01")).toBe(false);
    expect(isDealLive({ ...d, status: "paused" }, "2027-01-10")).toBe(false);
  });
  it("son günler uyarısı", () => {
    expect(dealEndsLabel("2027-01-31", "2027-01-31")).toBe("Bugün sona eriyor");
    expect(dealEndsLabel("2027-01-31", "2027-01-29")).toBe("Son 3 gün");
    expect(dealEndsLabel("2027-03-31", "2027-01-29")).toBeNull();
  });
  it("şablon alanları doldurulur, eksik değer okunur kalır", () => {
    expect(fillTemplate("Merhaba {cift}, {tarih} için {misafir} kişi. {firma}", { cift: "Elif & Ahmet", tarih: "12 Haziran 2027", misafir: 300, firma: "Salon" })).toBe("Merhaba Elif & Ahmet, 12 Haziran 2027 için 300 kişi. Salon");
    expect(fillTemplate("{tarih} / {misafir}", {})).toBe("düğün tarihiniz / misafir sayınız");
  });
  it("ret nedenleri dağılımı", () => {
    const r = rejectBreakdown([{ rejectReason: "price" }, { rejectReason: "price" }, { rejectReason: null }, { rejectReason: "date" }]);
    expect(r[0]).toMatchObject({ key: "price", count: 2, pct: 50 });
    expect(r.find((x) => x.key === "unspecified")?.count).toBe(1);
  });
});
