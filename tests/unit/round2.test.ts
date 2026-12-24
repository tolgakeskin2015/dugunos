import { describe, expect, it } from "vitest";
import { cleanAttributes, cleanStyleTags, matchScore } from "@/lib/styles";
import { describeGift, summarizeGifts, thankYouText } from "@/lib/gifts";
import { findOverlaps, fromMinutes, sortPlan, starterItems, toMinutes } from "@/lib/day-plan";
import { parseSearchParams } from "@/lib/search";

const vendor = { id: "v", styleTags: ["bohem", "rustik"], cityId: 34, servesCity: false, capacity: 300, priceFrom: 150000, priceUnit: "kisi", rating: 4.8, reviewCount: 12 };

describe("stil etiketleri ve eşleşme", () => {
  it("yalnızca tanımlı etiketleri ve en fazla 5 tanesini kabul eder", () => {
    expect(cleanStyleTags(["bohem", "uydurma", "bohem", "modern"])).toEqual(["bohem", "modern"]);
    expect(cleanStyleTags(["klasik", "modern", "minimalist", "bohem", "rustik", "sahil"])).toHaveLength(5);
  });
  it("gelinlik niteliklerinde bilinmeyen grup ve seçenekleri atar", () => {
    expect(cleanAttributes({ yaka: ["v", "xx"], kol: [], hack: ["1"] })).toEqual({ yaka: ["v"] });
  });
  it("tarz, bölge, kapasite, bütçe ve puan puanı oluşturur; gerekçe döner", () => {
    const r = matchScore({ styles: ["bohem", "rustik"], cityId: 34, guestCount: 250, budgetPerGuest: 200000 }, vendor);
    expect(r.score).toBe(99); // 50 tarz + 20 bölge + 10 kapasite + 10 bütçe + 9 puan
    expect(r.reasons.join(" ")).toMatch(/Bohem/);
    expect(r.reasons).toContain("Bölgenizde hizmet veriyor");
  });
  it("kapasite yetmiyorsa ve tarz tutmuyorsa düşük puan", () => {
    const r = matchScore({ styles: ["luks"], cityId: 6, guestCount: 500 }, { ...vendor, rating: null, reviewCount: 0 });
    expect(r.score).toBe(0);
  });
  it("aramada geçersiz stil ve nitelik değerleri yok sayılır", () => {
    const f = parseSearchParams({ stil: "bohem", yaka: "v", etek: "olmayan", kol: "uzun" });
    expect(f).toMatchObject({ stil: "bohem", yaka: "v", kol: "uzun" });
    expect(f.etek).toBeUndefined();
    expect(parseSearchParams({ stil: "x" }).stil).toBeUndefined();
  });
});

describe("takı & hediye defteri", () => {
  const rows = [
    { kind: "altin", goldType: "ceyrek", quantity: 3, amount: null, currency: "TRY", thankedAt: null },
    { kind: "altin", goldType: "ceyrek", quantity: 2, amount: null, currency: "TRY", thankedAt: new Date() },
    { kind: "altin", goldType: "bilezik", quantity: null, amount: null, currency: "TRY", thankedAt: null },
    { kind: "para", goldType: null, quantity: null, amount: 250000, currency: "TRY", thankedAt: null },
    { kind: "para", goldType: null, quantity: null, amount: 10000, currency: "EUR", thankedAt: null },
    { kind: "hediye", goldType: null, quantity: null, amount: null, currency: "TRY", thankedAt: null },
  ];
  it("altını adet, parayı birim bazında toplar; teşekkür sayısını verir", () => {
    const t = summarizeGifts(rows);
    expect(t.gold).toEqual({ ceyrek: 5, bilezik: 1 });
    expect(t.cash).toEqual({ TRY: 250000, EUR: 10000 });
    expect(t).toMatchObject({ total: 6, thanked: 1, pending: 5, items: 1 });
  });
  it("açıklama ve teşekkür metni tutar içermez", () => {
    expect(describeGift({ kind: "altin", goldType: "ceyrek", quantity: 3, description: null })).toBe("3 adet çeyrek altın");
    const msg = thankYouText("Ayşe Yılmaz", "para", "Elif & Can");
    expect(msg).toMatch(/^Sevgili Ayşe,/);
    expect(msg).not.toMatch(/\d/);
  });
});

describe("düğün günü akışı", () => {
  it("saat dönüşümleri ve gece yarısı sarması", () => {
    expect(toMinutes("20:30")).toBe(1230);
    expect(fromMinutes(-30)).toBe("23:30");
    expect(fromMinutes(1470)).toBe("00:30");
  });
  it("örnek akış tören saatine göre kayar", () => {
    const items = starterItems("19:00");
    expect(items.find((i) => i.title.startsWith("Nikâh"))?.startTime).toBe("19:00");
    expect(items[0].startTime).toBe("08:00");
    expect(starterItems(null).find((i) => i.title.startsWith("Nikâh"))?.startTime).toBe("20:00");
  });
  it("aynı firmanın çakışan görevlerini bulur", () => {
    const base = { day: null, businessId: "f1" };
    const o = findOverlaps([
      { id: "a", startTime: "10:00", endTime: "12:00", ...base },
      { id: "b", startTime: "11:30", endTime: "13:00", ...base },
      { id: "c", startTime: "13:00", endTime: "14:00", ...base },
      { id: "d", startTime: "11:00", endTime: "12:00", day: null, businessId: "f2" },
    ]);
    expect([...o].sort()).toEqual(["a", "b"]);
  });
  it("günsüz maddeler düğün gününe göre sıralanır", () => {
    const s = sortPlan([{ day: "2027-06-21", startTime: "09:00" }, { day: null, startTime: "20:00" }, { day: "2027-06-19", startTime: "21:00" }], "2027-06-20");
    expect(s.map((x) => x.day)).toEqual(["2027-06-19", null, "2027-06-21"]);
    const night = sortPlan([{ day: null, startTime: "00:30" }, { day: null, startTime: "20:00" }, { day: null, startTime: "08:00" }], null);
    expect(night.map((x) => x.startTime)).toEqual(["08:00", "20:00", "00:30"]);
  });
});

import { stageSuggestions } from "@/lib/suggestions";
describe("düğün takvimine göre öneriler", () => {
  const base = { dayPlanItems: 0, photoSharing: false, giftRecords: 0, hasRealWedding: false, isPartner: true, canWeddingDay: true };
  it("yaklaşırken akış ve fotoğraf, sonrasında defter ve hikâye önerilir", () => {
    expect(stageSuggestions({ ...base, daysToWedding: 200 })).toHaveLength(0);
    expect(stageSuggestions({ ...base, daysToWedding: 45 }).map((x) => x.href)).toEqual(["/panel/dugun-gunu"]);
    expect(stageSuggestions({ ...base, daysToWedding: 10 }).map((x) => x.href)).toEqual(["/panel/dugun-gunu", "/panel/fotograflar"]);
    expect(stageSuggestions({ ...base, daysToWedding: -3 }).map((x) => x.href)).toEqual(["/panel/hediye-defteri", "/panel/gercek-dugunumuz"]);
    expect(stageSuggestions({ ...base, daysToWedding: -3, isPartner: false })).toHaveLength(0);
    expect(stageSuggestions({ ...base, daysToWedding: null })).toHaveLength(0);
  });
});

describe("gece yarısını geçen program ve davetiye takvimi", () => {
  it("23:00 başlayıp 01:00 biten madde çakışmada doğru sayılır", () => {
    const base = { day: null, businessId: "f1" };
    const o = findOverlaps([
      { id: "a", startTime: "23:00", endTime: "01:00", ...base },
      { id: "b", startTime: "00:30", endTime: "02:00", ...base },
      { id: "c", startTime: "20:00", endTime: "22:00", ...base },
    ]);
    expect([...o].sort()).toEqual(["a", "b"]);
  });
});
