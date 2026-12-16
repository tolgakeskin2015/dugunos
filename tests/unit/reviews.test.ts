import { describe, expect, it } from "vitest";
import { maskAuthor, reservationReviewEligibility, reviewFlags, summarizeReviews } from "@/lib/reviews";

const now = new Date("2027-07-01T12:00:00Z");
const base = { status: "completed", coupleId: "c1", confirmedByCoupleAt: new Date("2027-01-01"), endsAt: new Date("2027-06-20"), businessStatus: "approved" };
const partner = { coupleId: "c1", role: "partner" };

describe("değerlendirme uygunluğu", () => {
  it("tamamlanmış ve çiftin onayladığı rezervasyon değerlendirilebilir", () => {
    expect(reservationReviewEligibility(base, partner, now).ok).toBe(true);
  });
  it("sahte yorum yollarını kapatır", () => {
    expect(reservationReviewEligibility({ ...base, coupleId: "baska" }, partner, now).ok).toBe(false);
    expect(reservationReviewEligibility({ ...base, coupleId: null }, partner, now).ok).toBe(false);
    expect(reservationReviewEligibility({ ...base, confirmedByCoupleAt: null }, partner, now).ok).toBe(false);
    expect(reservationReviewEligibility({ ...base, status: "confirmed" }, partner, now).ok).toBe(false);
    expect(reservationReviewEligibility({ ...base, status: "cancelled" }, partner, now).ok).toBe(false);
    expect(reservationReviewEligibility(base, { coupleId: "c1", role: "family" }, now).ok).toBe(false);
    expect(reservationReviewEligibility({ ...base, businessStatus: "suspended" }, partner, now).ok).toBe(false);
  });
  it("365 günden eski hizmet değerlendirilemez", () => {
    expect(reservationReviewEligibility(base, partner, new Date("2028-07-01")).ok).toBe(false);
  });
});

describe("otomatik uyarılar ve özet", () => {
  it("iletişim bilgisi ve bağlantıları işaretler", () => {
    expect(reviewFlags("Beni 0532 123 45 67 numarasından arayın")).toContain("telefon numarası");
    expect(reviewFlags("mail: a@b.com")).toContain("e-posta adresi");
    expect(reviewFlags("bakın www.ornek.com")).toContain("bağlantı");
    expect(reviewFlags("Çok güzel bir düğün oldu, ekip ilgiliydi.")).toEqual([]);
  });
  it("yazar adını maskeler", () => {
    expect(maskAuthor("Elif", "yılmaz")).toBe("Elif Y.");
    expect(maskAuthor("", "")).toBe("DüğünOS");
  });
  it("özet yalnızca gerçek veriden hesaplanır", () => {
    expect(summarizeReviews([])).toBeNull();
    const s = summarizeReviews([
      { rating: 5, criteria: { kalite: 5, iletisim: 4 }, recommend: true },
      { rating: 4, criteria: { kalite: 4 }, recommend: false },
    ])!;
    expect(s.count).toBe(2);
    expect(s.average).toBe(4.5);
    expect(s.criteria.kalite).toBe(4.5);
    expect(s.criteria.iletisim).toBe(4);
    expect(s.criteria.fiyat).toBeNull();
    expect(s.recommendPct).toBe(50);
    expect(s.distribution.find((d) => d.star === 5)?.count).toBe(1);
  });
});
