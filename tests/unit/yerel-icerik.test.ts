import { describe, expect, it } from "vitest";
import { CATEGORY_TREE } from "@/db/seed/categories";
import { KATEGORI_YEREL, POPULER_KATEGORILER, kategoriYerel, nikahSss, yerlestir } from "@/content/yerel";
import { priceStats, unitFromPricingModel } from "@/lib/price-stats";
import { categoryFaq, placeFaq } from "@/lib/geo-faq";

const allSlugs = new Set(CATEGORY_TREE.flatMap((g) => [g.slug, ...g.children.map((c) => c.slug)]));

function texts(c: (typeof KATEGORI_YEREL)[string]) {
  return [c.baslik, c.ozet, c.zaman, ...c.dikkat, ...c.fiyat, ...c.sorular, ...c.sss.flatMap((f) => [f.s, f.c])];
}

describe("il/ilçe kategori içerikleri", () => {
  it("her ana ve alt kategori için içerik bulunur", () => {
    for (const g of CATEGORY_TREE) {
      expect(kategoriYerel(g.slug), g.slug).not.toBeNull();
      for (const c of g.children) expect(kategoriYerel(c.slug, g.slug), c.slug).not.toBeNull();
    }
  });

  it("rakam, yüzde, para birimi veya uydurma istatistik içermez", () => {
    for (const [slug, c] of Object.entries(KATEGORI_YEREL)) {
      for (const t of texts(c)) {
        expect(t, `${slug}: ${t}`).not.toMatch(/\d|%|₺|\bTL\b|\blira\b/i);
      }
    }
  });

  it("ilgili ve popüler bağlantılar gerçek kategorilere gider", () => {
    for (const [slug, c] of Object.entries(KATEGORI_YEREL)) {
      expect(allSlugs.has(slug), slug).toBe(true);
      for (const r of c.ilgili) expect(allSlugs.has(r), `${slug} → ${r}`).toBe(true);
    }
    for (const s of POPULER_KATEGORILER) expect(allSlugs.has(s), s).toBe(true);
  });

  it("yer tutucu ek gerektirmeden doldurulur", () => {
    for (const c of Object.values(KATEGORI_YEREL)) {
      expect(c.ozet).toContain("{yer}");
      expect(c.ozet).not.toMatch(/\{yer\}['’]/);
    }
    expect(yerlestir("{yer} bölgesinde", "Kadıköy, İstanbul")).toBe("Kadıköy, İstanbul bölgesinde");
  });

  it("nikâh SSS yere göre doldurulur ve belediyeye özgü bilgi uydurmaz", () => {
    const f = nikahSss("Kadıköy, İstanbul");
    expect(f[0].s).toContain("Kadıköy, İstanbul");
    for (const x of f) expect(x.c).not.toMatch(/₺|\bTL\b|saat \d|\d{2}:\d{2}/);
  });
});

describe("fiyat aralığı", () => {
  it("her işletmeyi en düşük fiyatıyla bir kez sayar, eşik altındaki birimleri gizler", () => {
    const s = priceStats([
      { businessId: "a", amount: 500_00, unit: "kisi" },
      { businessId: "a", amount: 400_00, unit: "kisi" },
      { businessId: "b", amount: 600_00, unit: "kisi" },
      { businessId: "c", amount: 900_00, unit: "kisi" },
      { businessId: "d", amount: 10_000_00, unit: "paket" },
      { businessId: "e", amount: 0, unit: "paket" },
      { businessId: "f", amount: 1, unit: "bilinmeyen" },
    ]);
    expect(s).toEqual([{ unit: "kisi", firms: 3, min: 400_00, median: 600_00, max: 900_00 }]);
  });

  it("çift sayıda işletmede ortanca iki ortadaki değerin ortalamasıdır", () => {
    const s = priceStats(["a", "b", "c", "d"].map((id, i) => ({ businessId: id, amount: (i + 1) * 100, unit: "paket" })));
    expect(s[0].median).toBe(250);
  });

  it("teklif usulü hizmetler birime çevrilmez", () => {
    expect(unitFromPricingModel("per_person")).toBe("kisi");
    expect(unitFromPricingModel("quote")).toBeNull();
  });
});

describe("gerçek veriye dayalı SSS", () => {
  it("fiyat verisi yoksa rakam vermez, varsa yalnızca girdideki rakamları kullanır", () => {
    const none = categoryFaq({ place: "Van", title: "Düğün Salonları", firmCount: 0, prices: [], priceFactors: ["Tarih."], extra: [] });
    expect(none[0].c).not.toMatch(/\d/);
    expect(none.some((f) => f.s.includes("kaç işletme"))).toBe(false);

    const withP = categoryFaq({ place: "Van", title: "Düğün Salonları", firmCount: 4, prices: [{ unit: "kisi", firms: 3, min: 400_00, median: 600_00, max: 900_00 }], priceFactors: [], extra: [] });
    expect(withP[0].c).toContain("3 işletme");
    expect(withP[0].c).toMatch(/400/);
    expect(withP[1].c).toContain("4 doğrulanmış");
  });

  it("il/ilçe SSS işletme yoksa sayı iddiası içermez", () => {
    expect(placeFaq({ place: "Hakkari", firmTotal: 0, topCategories: [] }).some((f) => /\d/.test(f.c))).toBe(false);
  });
});
