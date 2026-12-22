import { describe, expect, it } from "vitest";
import { JOB_SHEETS, cleanSheet } from "@/lib/job-sheets";
import { FOLLOW, formatCurrency, goldFromSettings, goldOrder, parseDecimal, pieceProgress, shortPassports, tripMoney } from "@/lib/order-calc";
import { PROFESSIONS } from "@/lib/profession";

describe("kuyumcu", () => {
  it("gram, güncel veya sabit fiyat ve işçilikten tutar çıkar; fiyatı olmayan ayar toplama girmez", () => {
    const gold = goldFromSettings({ goldPrices: { prices: { "14 ayar": 380000, "22 ayar": "x", "18 ayar": -5 }, updatedOn: "2027-01-02" } });
    expect(gold.prices).toEqual({ "14 ayar": 380000 });
    const o = goldOrder({ takilar: [{ ne: "Alyans", ayar: "14 ayar", gram: "4,5", iscilik: "1.500" }, { ne: "Bilezik", ayar: "22 ayar", gram: "10", gramFiyat: "6.000" }, { ne: "Kolye", ayar: "18 ayar", gram: "3" }] }, gold);
    expect(o.lines.map((x) => x.total)).toEqual([1710000 + 150000, 6000000, 0]);
    expect(o).toMatchObject({ grams: 17.5, missing: 1, total: 7860000 });
    expect([parseDecimal("4.5"), parseDecimal("4,5"), parseDecimal("4 gr")]).toEqual([4.5, 4.5, null]);
  });
  it("iade edilen ve bozdurulan emanet listeden düşer", () => {
    expect(FOLLOW.kuyumcu.items({ emanetler: [{ ne: "Bilezik", gram: "45,2", ayar: "22 ayar", durum: "" }, { ne: "Kolye", durum: "İade edildi" }, { ne: "Yüzük", durum: "Bozduruldu" }] })).toEqual([{ what: "Bilezik", day: "", note: "45,2 gr · 22 ayar" }]);
  });
});

describe("balayı ve çeyiz/mobilya", () => {
  it("döviz satışın TL karşılığı; farklı para birimleri toplanmaz", () => {
    const eur = { satis: "2.400", doviz: "EUR", kur: "45,20", odemeler: [{ kime: "Otel", tutar: "1.800", doviz: "EUR", durum: "Ödenecek" }, { kime: "Transfer", tutar: "100", doviz: "EUR", durum: "Ödendi" }] };
    expect(tripMoney(eur)).toMatchObject({ inTRY: 10848000, margin: 50000, payments: [{ currency: "EUR", total: 190000, open: 180000 }] });
    expect(tripMoney({ ...eur, odemeler: [...eur.odemeler, { kime: "Uçak", tutar: "20.000", doviz: "TL" }] }).margin).toBeNull();
    expect(formatCurrency(240050, "EUR")).toBe("2.400,50 €");
    expect(FOLLOW.balayi.items(eur).map((x) => x.what)).toEqual(["Otel"]);
  });
  it("dönüşten sonra 6 aydan az kalan pasaport uyarılır", () => {
    expect(shortPassports({ yolcular: [{ ad: "Elif", pasaport: "2027-11-30" }, { ad: "Can", pasaport: "2028-05-01" }, { ad: "Boş", pasaport: "" }] }, "2027-06-12").map((x) => x.name)).toEqual(["Elif"]);
  });
  it("parça durumu ve beklenen ürünler", () => {
    const d = { urunler: [{ ne: "Dolap", adet: "2", termin: "2027-05-01", durum: "Sipariş verildi", uretici: "Fabrika" }, { ne: "Yatak", durum: "Depoda" }, { ne: "Masa", durum: "Montajı yapıldı" }] };
    expect(pieceProgress(d)).toEqual({ total: 3, done: 1, depot: 1 });
    expect(FOLLOW.ev.items(d)).toEqual([{ what: "2 × Dolap", day: "2027-05-01", note: "Fabrika" }]);
  });
  it("föy temizliği: tarih ve seçim doğrulanır, uçuşlar güne göre sıralanır, gram hatası söylenir", () => {
    const rows = [{ tarih: "2027-06-20", saat: "08:00", yol: "Dönüş" }, { tarih: "2027-06-12", saat: "23:00", yol: "Gidiş" }];
    const r = cleanSheet(JOB_SHEETS.balayi, (k) => (k === "ulasim" ? JSON.stringify(rows) : k === "odemeler" ? JSON.stringify([{ kime: "Otel", doviz: "XXX", vade: "dün" }]) : ""));
    if (!("data" in r)) throw new Error();
    expect((r.data.ulasim as Record<string, string>[]).map((x) => x.yol)).toEqual(["Gidiş", "Dönüş"]);
    expect((r.data.odemeler as Record<string, string>[])[0]).toMatchObject({ doviz: "", vade: "" });
    expect(cleanSheet(JOB_SHEETS.kuyumcu, (k) => (k === "takilar" ? JSON.stringify([{ ne: "A", gram: "çok" }]) : ""))).toMatchObject({ field: "takilar" });
  });
  it("üç mesleğin menü adı var; paylaşılan alanlarda fiyat, üretici ve kişisel tarih açık değil", () => {
    for (const k of ["kuyumcu", "balayi", "ev"]) expect(PROFESSIONS[k].nav["/isletme/isler"]).toBeTruthy();
    for (const sheet of Object.values(JOB_SHEETS))
      for (const f of sheet.sections.flatMap((x) => x.fields).filter((x) => x.share)) {
        expect(f.internal).toBeFalsy();
        for (const c of f.columns ?? []) if (c.type === "money" || ["uretici", "dogum", "pasaport"].includes(c.key)) expect(c.internal).toBe(true);
      }
  });
});
