import { describe, expect, it } from "vitest";
import { parseSentence } from "@/lib/sentence-search";
import { draftBid } from "@/lib/bid-draft";
import { matchGuides } from "@/lib/guide-match";
import { GUIDES } from "@/content/rehber";

const dict = {
  categories: [
    { slug: "dugun-mekanlari", name: "Düğün Salonu" },
    { slug: "dugun-salonlari", name: "Düğün salonu" },
    { slug: "kir-dugunu", name: "Kır düğünü" },
    { slug: "fotografci", name: "Fotoğrafçı" },
    { slug: "fotograf-ve-video", name: "Fotoğraf & Video" },
    { slug: "nisan-salonu", name: "Nişan salonu" },
    { slug: "gelinlik", name: "Gelinlik" },
  ],
  cities: [
    { id: 34, slug: "istanbul", name: "İstanbul" },
    { id: 35, slug: "izmir", name: "İzmir" },
    { id: 65, slug: "van", name: "Van" },
  ],
  districts: [
    { id: 1, name: "Kadıköy", cityId: 34 },
    { id: 2, name: "Merkez", cityId: 65 },
    { id: 3, name: "Bornova", cityId: 35 },
    { id: 4, name: "Erciş", cityId: 65 },
  ],
};
const today = new Date("2027-01-10T10:00:00Z");

describe("cümleyle arama", () => {
  it("ilçe, kişi, bütçe ve tarzı okur", () => {
    const r = parseSentence("Kadıköy'de 150 kişilik bahçeli mekân, 300 bin TL", dict, today);
    expect(r).toMatchObject({ kategori: "dugun-mekanlari", il: "istanbul", ilce: 1, misafir: 150, fiyat: 300_000_00, stil: "rustik" });
  });
  it("kişi başı fiyatı, tarihi ve il adını okur", () => {
    const r = parseSentence("İzmir'de 12 Haziran için düğün salonu, kişi başı 900 TL", dict, today);
    expect(r).toMatchObject({ kategori: "dugun-salonlari", il: "izmir", tarih: "2027-06-12", fiyat: 900_00 });
    expect(r.ilce).toBeUndefined();
  });
  it("'kişilik' kelimesini bütçe sanmaz, tanımadığını uydurmaz", () => {
    const r = parseSentence("200 kişilik bir şey arıyoruz", dict, today);
    expect(r).toMatchObject({ misafir: 200 });
    expect(r.fiyat).toBeUndefined();
    expect(r.kategori).toBeUndefined();
    expect(r.il).toBeUndefined();
  });
  it("nişan salonunu ay adıyla karıştırmaz; geçmiş tarihi seneye taşır", () => {
    const r = parseSentence("Van Erciş nişan salonu 5 ocak", dict, today);
    expect(r).toMatchObject({ kategori: "nisan-salonu", il: "van", ilce: 4, tarih: "2028-01-05" });
  });
  it("1,5 milyon ve 250.000 tl tutarlarını okur", () => {
    expect(parseSentence("fotoğrafçı 1,5 milyon", dict, today).fiyat).toBe(1_500_000_00);
    expect(parseSentence("gelinlik 250.000 tl", dict, today).fiyat).toBe(250_000_00);
  });
});

describe("akıllı teklif taslağı", () => {
  const base = { couple: "Ayşe & Mehmet", business: "Kristal Salon", eventDate: "12 Haziran 2027", categoryId: "c1" };
  it("kişi başı fiyatı misafir sayısıyla çarpar, teklif usulü hizmeti almaz", () => {
    const d = draftBid({
      ...base,
      guestCount: 300,
      services: [
        { name: "Yemekli paket", pricingModel: "per_person", basePrice: 900_00, minGuests: 100, maxGuests: 500, categoryId: "c1" },
        { name: "Özel dekor", pricingModel: "quote", basePrice: null, minGuests: null, maxGuests: null, categoryId: "c1" },
        { name: "Küçük salon", pricingModel: "per_person", basePrice: 700_00, minGuests: null, maxGuests: 120, categoryId: "c1" },
      ],
    })!;
    expect(d.lines).toMatch(/^Yemekli paket \(kişi başı .*900.* × 300 kişi\) \| 270\.000$/);
    expect(d.total).toBe(270_000_00);
    expect(d.message).toContain("Ayşe & Mehmet");
    expect(d.message).toContain("300 kişilik");
  });
  it("fiyatlı hizmet yoksa taslak üretmez", () => {
    expect(draftBid({ ...base, guestCount: null, services: [{ name: "X", pricingModel: "quote", basePrice: null, minGuests: null, maxGuests: null, categoryId: "c1" }] })).toBeNull();
  });
});

describe("rehberden cevap bulma", () => {
  it("nikâh belgeleri sorusuna ilgili yazıları getirir", () => {
    const r = matchGuides("Nikah için hangi belgeler gerekli?", GUIDES);
    expect(r.length).toBeGreaterThan(0);
    expect(r.slice(0, 3).some((g) => /nik[aâ]h/i.test(g.title))).toBe(true);
  });
  it("anlamsız soruya sonuç uydurmaz", () => {
    expect(matchGuides("qwxz zzqq", GUIDES)).toEqual([]);
  });
});

import { vendorGaps, weeklyFocus } from "@/lib/assistant";

describe("akıllı asistan kuralları", () => {
  it("geciken ve yaklaşan adımları ayırır, tamamlananı almaz", () => {
    const r = weeklyFocus(
      [
        { id: "1", title: "Eski", status: "todo", dueDate: "2027-01-01" },
        { id: "2", title: "Yakın", status: "todo", dueDate: "2027-01-15" },
        { id: "3", title: "Uzak", status: "todo", dueDate: "2027-03-01" },
        { id: "4", title: "Bitti", status: "done", dueDate: "2027-01-12" },
      ],
      "2027-01-10",
    );
    expect(r.overdue.map((t) => t.id)).toEqual(["1"]);
    expect(r.soon.map((t) => t.id)).toEqual(["2"]);
  });
  it("bütçesi ayrılıp firması girilmemiş kalemleri bulur", () => {
    expect(vendorGaps([{ key: "salon", name: "Düğün salonu", allocated: 100, used: 0 }, { key: "foto_video", name: "Foto", allocated: 100, used: 50 }, { key: "diger", name: "Diğer", allocated: 10, used: 0 }])).toEqual([{ name: "Düğün salonu", kategori: "dugun-mekanlari" }]);
  });
  it("hizmet tanımı yoksa profildeki başlayan fiyatı kullanır", () => {
    const d = draftBid({ services: [], categoryId: "c1", guestCount: 200, couple: "A", business: "B", eventDate: null, startingPrice: { amount: 1000_00, unit: "kisi" } })!;
    expect(d.total).toBe(200_000_00);
    expect(d.used).toEqual(["Başlangıç paketimiz"]);
  });
});

describe("yer adı ekleri", () => {
  const d2 = { ...dict, districts: [...dict.districts, { id: 9, name: "Bor", cityId: 51 }, { id: 10, name: "Bahçe", cityId: 80 }], cities: [...dict.cities, { id: 51, slug: "nigde", name: "Niğde" }, { id: 80, slug: "osmaniye", name: "Osmaniye" }] };
  it("kısa ilçe adını uzun kelimenin başıyla karıştırmaz", () => {
    expect(parseSentence("Bornova'da kır düğünü", d2, today)).toMatchObject({ il: "izmir", ilce: 3 });
    expect(parseSentence("Kadıköy bahçeli mekan", d2, today)).toMatchObject({ il: "istanbul", ilce: 1, stil: "rustik" });
  });
});
