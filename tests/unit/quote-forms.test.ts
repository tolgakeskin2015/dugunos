import { describe, expect, it } from "vitest";
import { CATEGORY_TREE } from "@/db/seed/categories";
import { QUOTE_FORMS, bidFields, briefText, formOf, peopleText, quoteFormFor, quoteFormForBusiness, quoteRows, readQuoteValues, requestSummary, reservationSpan } from "@/lib/quote-forms";
import { PACKAGE_KINDS } from "@/lib/package-kinds";
import { draftBid } from "@/lib/bid-draft";
import { fillTemplate } from "@/lib/deals";
import { readBidRows, toBidLine } from "@/lib/quotes";

const cats = CATEGORY_TREE.flatMap((g) => [{ slug: g.slug, moduleKey: g.moduleKey }, ...g.children.map((c) => ({ slug: c.slug, moduleKey: g.moduleKey }))]);
const form = (x: Record<string, string | string[]>) => {
  const fd = new FormData();
  for (const [k, v] of Object.entries(x)) for (const y of [v].flat()) fd.append(k, y);
  return fd;
};

describe("iş koluna özel teklif formları", () => {
  it("her kategorinin kendi formu vardır; hiçbiri genel forma düşmez", () => {
    for (const c of cats) expect(quoteFormFor(c).key, c.slug).not.toBe("genel");
    for (const k of Object.keys(PACKAGE_KINDS)) expect(quoteFormForBusiness(k, null)).toBeTruthy();
    expect(quoteFormFor({ slug: "sonradan-eklenen", moduleKey: null }).key).toBe("genel");
  });
  it("davetli sayısı yalnızca anlamlı olduğu hizmetlerde sorulur; düğün salonu dili başka mesleğe sızmaz", () => {
    const guests = Object.values(QUOTE_FORMS).filter((f) => f.people?.guests).map((f) => f.key).sort();
    expect(guests).toEqual(["catering", "ikram", "muzik", "organizasyon", "pasta", "salon", "sesisik"]);
    for (const f of Object.values(QUOTE_FORMS)) {
      if (f.key === "salon") continue;
      expect(JSON.stringify(f.bid.lines), f.key).not.toMatch(/Salon kirası|Salon süsleme/);
    }
    expect(JSON.stringify(QUOTE_FORMS.balayi)).not.toMatch(/davetli|menü|300/i);
  });
  it("alan anahtarları her formda tektir ve seçenekli alanların seçeneği vardır", () => {
    for (const f of Object.values(QUOTE_FORMS))
      for (const list of [f.fields, bidFields(f)]) {
        expect(new Set(list.map((x) => x.key)).size, f.key).toBe(list.length);
        for (const x of list) if (x.type === "select" || x.type === "multi") expect(x.options!.length, `${f.key}.${x.key}`).toBeGreaterThan(1);
        expect(list.some((x) => x.brief), f.key).toBe(true);
      }
  });
  it("gönderilen değerler tanıma göre süzülür", () => {
    const r = readQuoteValues(QUOTE_FORMS.balayi.fields, form({ q_destinasyon: "Maldivler", q_gece: "7", q_otel: "9 yıldız", q_hack: "x" }), "q_");
    expect(r.values).toEqual({ destinasyon: "Maldivler", gece: "7" });
    expect(Object.keys(r.errors)).toEqual(["q_otel"]);
    const m = readQuoteValues(QUOTE_FORMS.kuyumcu.fields, form({ q_urun: ["Alyans", "Uydurma", "Alyans"] }), "q_");
    expect(m.values).toEqual({ urun: ["Alyans"] });
    expect(readQuoteValues(bidFields(QUOTE_FORMS.balayi), form({ b_dahil: "Transfer\n\n Vize ", b_gidis: "yarın" }), "b_")).toEqual({ values: { dahil: ["Transfer", "Vize"] }, errors: { b_gidis: expect.any(String) } });
  });
  it("eski balayı talebindeki 300 kişi gösterilmez, eski salon talebindeki gösterilir", () => {
    const old = { eventDate: "2027-06-12", dateFlex: "exact", guestCount: 300 };
    const balayi = { slug: "balayi", moduleKey: "balayi" };
    expect(requestSummary(formOf({}, balayi), old, {})).toBe("12 Haziran 2027");
    expect(requestSummary(formOf({}, { slug: "dugun-salonlari", moduleKey: "salon" }), old, {})).toBe("12 Haziran 2027 · 300 davetli");
    const d = { form: "balayi", values: { destinasyon: "Maldivler", gece: "7" } };
    expect(requestSummary(formOf(d, balayi), { ...old, guestCount: 2 }, d)).toBe("Gidiş 12 Haziran 2027 · 2 yolcu · Maldivler · 7 gece");
    expect(peopleText(QUOTE_FORMS.davetiye, 300, {})).toBeNull();
    expect(quoteRows(QUOTE_FORMS.balayi.fields, null)).toEqual([]);
    expect(briefText(QUOTE_FORMS.salon.fields, {})).toBe("");
  });
  it("kabul edilen teklifin takvim kaydı: balayı gece sayısı kadar, düğün akşam altı saat", () => {
    const b = reservationSpan(QUOTE_FORMS.balayi, "2027-06-14", [{ values: { gidis: "2027-06-15", gece: "5" } }, { values: { gece: "7" } }]);
    expect(b.startsAt.toISOString()).toBe("2027-06-15T06:00:00.000Z");
    expect(b.endsAt.toISOString()).toBe("2027-06-20T15:00:00.000Z");
    const w = reservationSpan(QUOTE_FORMS.salon, "2027-06-14", [{}, undefined]);
    expect(w.startsAt.toISOString()).toBe("2027-06-14T15:00:00.000Z");
    expect(w.endsAt.getTime() - w.startsAt.getTime()).toBe(6 * 3600_000);
  });
  it("kalemler miktar × birim fiyat olarak yazılır ve düzenlemede geri açılır", () => {
    const r = readBidRows(form({ desc_0: "Kişi başı paket", qty_0: "2", price_0: "45.000", desc_1: "Vize", qty_1: "", price_1: "1.500,50", desc_2: "", qty_2: "1", price_2: "" }));
    expect(r.items).toEqual([{ description: "Kişi başı paket (2 × 45.000 ₺)", amount: 90_000_00 }, { description: "Vize", amount: 1_500_50 }]);
    expect(r.items.map(toBidLine)).toEqual([{ description: "Kişi başı paket", quantity: "2", price: "45.000" }, { description: "Vize", quantity: "1", price: "1.500,5" }]);
    expect(toBidLine({ description: "Yemek (kişi başı 900 ₺ × 300)", amount: 270_000_00 })).toEqual({ description: "Yemek (kişi başı 900 ₺ × 300)", quantity: "1", price: "270.000" });
    expect(readBidRows(form({ desc_0: "", price_0: "5" })).fieldErrors).toHaveProperty("desc_0");
  });
  it("taslak ve hazır yanıt hizmete uyar", () => {
    const d = draftBid({ services: [], categoryId: "c", guestCount: null, quantity: 200, couple: "A", business: "B", eventDate: null, startingPrice: { amount: 45_00, unit: "adet" } })!;
    expect(d.total).toBe(9_000_00);
    expect(d.rows).toEqual([{ description: "Başlangıç paketimiz", quantity: "200", price: "45" }]);
    expect(fillTemplate("{tarih} için {misafir} kişilik organizasyonunuz", { misafir: null, tarihYok: "gidiş tarihiniz" })).toBe("gidiş tarihiniz için organizasyonunuz");
  });
});
