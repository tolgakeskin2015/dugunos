import { describe, expect, it } from "vitest";
import { DEFAULT_REMINDER, NIKAH_DOCS, PROVA_KINDS, TROUSSEAU_STARTER, buildAppointmentsIcs, fillReminder, nikahWarnings, reminderQueue, suggestDate, summarizeTrousseau, trousseauShareText } from "@/lib/couple-tools";
import { PRODUCTS, parseMenu, parseNameLines, productCards, productLayout, sheetFor, sheetPositions, type ProductKey } from "@/lib/print-products";
import { CARD_W, defaultCardDesign, imagesToPdf, textWidth } from "@/lib/invitation-card";

describe("çeyiz listesi", () => {
  it("özet: tamamlanan, harcanan ve kategoriler", () => {
    const s = summarizeTrousseau([
      { status: "bought", quantity: 1, amount: 150000, side: "gelin", category: "Mutfak" },
      { status: "gift", quantity: 1, amount: 99900, side: "ortak", category: "Mutfak" },
      { status: "needed", quantity: 2, amount: 50000, side: "damat", category: "Banyo" },
      { status: "needed", quantity: 1, amount: null, side: "ortak", category: "Banyo" },
    ]);
    expect(s).toMatchObject({ total: 4, done: 2, needed: 2, spent: 150000, planned: 50000, percent: 50 });
    expect(s.byCategory.Mutfak).toEqual({ total: 2, done: 2 });
  });
  it("paylaşım metni tutar içermez, yalnızca alınacakları listeler", () => {
    const t = trousseauShareText([
      { category: "Banyo", name: "Havlu", quantity: 6, status: "needed" },
      { category: "Mutfak", name: "Tencere", quantity: 1, status: "bought" },
      { category: "Mutfak", name: "Tava", quantity: 1, status: "needed" },
    ]);
    expect(t).toContain("*Mutfak*\n- Tava");
    expect(t).toContain("- Havlu (6 adet)");
    expect(t).not.toContain("Tencere");
    expect(t.indexOf("Mutfak")).toBeLessThan(t.indexOf("Banyo"));
  });
  it("hazır listede fiyat veya marka yok", () => {
    for (const items of Object.values(TROUSSEAU_STARTER)) for (const i of items) expect(i).not.toMatch(/\d|₺|TL/);
  });
});

describe("nikâh ve prova randevuları", () => {
  it("önerilen tarih düğünden geriye sayılır, geçmişe düşmez", () => {
    expect(suggestDate("2027-06-12", 12, "2026-12-20")).toBe("2027-03-20");
    expect(suggestDate("2027-01-01", 12, "2026-12-20")).toBe("2026-12-20");
    expect(suggestDate(null, 6, "2026-12-20")).toBe("2026-12-20");
    expect(PROVA_KINDS.gelinlik_son.weeks).toBeLessThan(PROVA_KINDS.gelinlik_ilk.weeks);
  });
  it("6 ay kuralı ve sıralama uyarıları", () => {
    const base = { time: null, done: false };
    expect(nikahWarnings([], "2026-12-20")[0]).toContain("Nikâh töreni");
    const w = nikahWarnings(
      [
        { ...base, kind: "nikah", title: "Nikâh", date: "2027-09-01" },
        { ...base, kind: "saglik_raporu", title: "Rapor", date: "2027-01-10" },
        { ...base, kind: "basvuru", title: "Başvuru", date: "2027-08-01" },
      ],
      "2026-12-20",
    );
    expect(w.some((x) => x.includes("6 aydan fazla"))).toBe(true);
    expect(w.some((x) => x.includes("md. 42"))).toBe(false);
    expect(nikahWarnings([{ ...base, kind: "nikah", title: "N", date: "2027-05-01" }, { ...base, kind: "basvuru", title: "B", date: "2027-06-01" }], "2026-12-20").some((x) => x.includes("nikâhtan sonra"))).toBe(true);
    expect(NIKAH_DOCS.find((d) => d.key === "saglik")?.detail).toContain("aile hekimi".replace("aile hekimi", "Aile hekiminden"));
  });
  it("takvim dosyası hatırlatma içerir ve özel karakterleri kaçırır", () => {
    const ics = buildAppointmentsIcs(
      [
        { id: "a1", kind: "gelinlik_ilk", title: "Gelinlik, ilk prova", date: "2027-03-20", time: "14:30", place: "Moda; Kadıköy", done: false },
        { id: "a2", kind: "diger", title: "Ayakkabı", date: "2027-05-01", time: null, done: false },
      ],
      { calName: "Prova", now: new Date("2026-12-20T10:00:00Z") },
    );
    expect(ics).toContain("DTSTART:20270320T113000Z");
    expect(ics).toContain("SUMMARY:Gelinlik\\, ilk prova");
    expect(ics).toContain("LOCATION:Moda\\; Kadıköy");
    expect(ics).toContain("DTSTART;VALUE=DATE:20270501");
    expect(ics.match(/BEGIN:VALARM/g)).toHaveLength(3);
    expect(ics.endsWith("END:VCALENDAR\r\n")).toBe(true);
  });
});

describe("LCV hatırlatma", () => {
  it("mesaj yer tutucuları doldurulur, bağlantı hiç kaybolmaz", () => {
    const m = fillReminder(DEFAULT_REMINDER, { guestName: "Ayşe", coupleTitle: "Elif & Ahmet", link: "https://x/dugun/a/b", deadlineText: "1 Haziran 2027" });
    expect(m).toContain("Merhaba Ayşe");
    expect(m).toContain("Son yanıt tarihi: 1 Haziran 2027.");
    expect(m).toContain("https://x/dugun/a/b");
    expect(fillReminder("Selam {isim}", { guestName: "Can", coupleTitle: "", link: "L" })).toBe("Selam Can L");
    expect(fillReminder("", { guestName: "Can", coupleTitle: "T", link: "L" })).toContain("L");
  });
  it("sıra: yalnızca yanıtsızlar, telefonu olan ve hatırlatılmamış önce", () => {
    const g = (id: string, rsvpStatus: string, phone: string | null, remindedAt: Date | null) => ({ id, rsvpStatus, phone, remindedAt, inviteViewedAt: null });
    const q = reminderQueue([g("a", "pending", null, null), g("b", "pending", "5551", new Date()), g("c", "yes", "5", null), g("d", "pending", "5552", null), g("e", "maybe", "5", null)], false);
    expect(q.map((x) => x.id)).toEqual(["d", "b", "a"]);
    expect(reminderQueue([g("e", "maybe", "5", null)], true)).toHaveLength(1);
  });
});

describe("basılı ürünler", () => {
  const d = defaultCardDesign("botanik", { names: ["Elif", "Ahmet"], weddingDate: "2027-06-12" });
  const input = { top: "Teşekkürler", line: "Mutluluğumuza ortak olduğunuz için", date: "12.06.2027", tables: "1\nAile masası\n\n3", names: "Ayşe Yılmaz | Masa 5\nMehmet Kaya\n", menu: "#Başlangıç\nÇorba\n\n#Ana yemek\nTandır\nPilav" };
  it("menü ve isim satırları ayrıştırılır", () => {
    expect(parseMenu(input.menu)).toEqual([{ title: "Başlangıç", items: ["Çorba"] }, { title: "Ana yemek", items: ["Tandır", "Pilav"] }]);
    expect(parseNameLines(input.names)).toEqual([{ name: "Ayşe Yılmaz", table: "Masa 5" }, { name: "Mehmet Kaya", table: null }]);
  });
  it("masa ve isimlikte satır başına kart; tüm ürünlerde yazı kart sınırında", () => {
    expect(productCards("masa", d, input)).toHaveLength(3);
    expect(productCards("isimlik", d, input)).toHaveLength(2);
    expect(productCards("isimlik", d, { ...input, names: "" })).toHaveLength(0);
    for (const p of Object.keys(PRODUCTS) as ProductKey[]) {
      for (const t of ["zarif", "gece", "modern", "bohem", "kemer", "botanik"] as const) {
        const l = productLayout(p, { ...d, template: t, nameFont: t === "modern" ? "cinzel" : d.nameFont }, { ...input, line: "Çok uzun bir teşekkür cümlesi ".repeat(4) }, { table: "Gelin tarafı aile masası", guest: { name: "Abdurrahman Çağlayangil", table: "Masa 12" } });
        expect(l.h).toBe(PRODUCTS[p].h);
        for (const o of l.ops) if (o.k === "text") {
          expect(o.y).toBeGreaterThan(0);
          expect(o.y).toBeLessThan(l.h);
          expect(textWidth(o.text, o.font, o.size, o.ls)).toBeLessThanOrEqual(CARD_W);
        }
      }
    }
    expect(productLayout("etiket", d, input).clip).toBe("circle");
  });
  it("baskı yerleşimi sayfaya sığar ve çakışmaz", () => {
    for (const p of Object.keys(PRODUCTS) as ProductKey[]) for (const mm of [40, 50, 60]) {
      const sh = sheetFor(p, mm);
      const pos = sheetPositions(sh);
      expect(pos).toHaveLength(sh.cols * sh.rows);
      for (const q of pos) {
        expect(q.x).toBeGreaterThanOrEqual(0);
        expect(q.y).toBeGreaterThanOrEqual(0);
        expect(q.x + sh.item.w).toBeLessThanOrEqual(sh.page.w + 0.001);
        expect(q.y + sh.item.h).toBeLessThanOrEqual(sh.page.h + 0.001);
      }
      for (let i = 1; i < pos.length; i++) expect(pos[i].x !== pos[i - 1].x || pos[i].y !== pos[i - 1].y).toBe(true);
    }
    expect(sheetFor("etiket", 50).cols * sheetFor("etiket", 50).rows).toBe(15);
  });
  it("çok sayfalı PDF: sayfa sayısı ve görsel paylaşımı", () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
    const pdf = new TextDecoder("latin1").decode(imagesToPdf([{ jpeg, px: { w: 10, h: 10 } }], [
      { w: 210, h: 297, guides: true, items: [{ img: 0, x: 10, y: 10, w: 50, h: 50 }, { img: 0, x: 70, y: 10, w: 50, h: 50 }] },
      { w: 210, h: 297, items: [{ img: 0, x: 10, y: 10, w: 50, h: 50 }] },
    ]));
    expect(pdf).toContain("/Count 2");
    expect(pdf.match(/\/Subtype \/Image/g)).toHaveLength(1);
    expect(pdf).toContain(" re S");
    const startxref = Number(pdf.match(/startxref\n(\d+)/)![1]);
    const offs = [...pdf.slice(startxref).matchAll(/^(\d{10}) 00000 n $/gm)].map((m) => Number(m[1]));
    offs.forEach((o, i) => expect(pdf.slice(o).startsWith(`${i + 1} 0 obj`)).toBe(true));
  });
});
