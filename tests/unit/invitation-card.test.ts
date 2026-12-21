import { describe, expect, it } from "vitest";
import { PRODUCTS, defaultProductInput, productLayout, type ProductKey } from "@/lib/print-products";
import { CARD_H, CARD_TEMPLATES, CARD_W, cardDesignSchema, cardFileName, cardLayout, contrast, defaultCardDesign, isPhotoTemplate, jpegToPdf, parseCardDesign, readable, switchTemplate, textWidth, wrapText, type TemplateKey } from "@/lib/invitation-card";

const src = { names: ["Elif ", " Ahmet"], weddingDate: "2027-06-12", weddingTime: "19:00", venueName: "Deniz Salonu", place: "Kadıköy, İstanbul" };

describe("davetiye tasarım aracı", () => {
  it("başlangıç tasarımı çiftin bilgileriyle dolar, bilgi uydurmaz", () => {
    const d = defaultCardDesign("zarif", src);
    expect(d.name1).toBe("Elif");
    expect(d.name2).toBe("Ahmet");
    expect(d.dateText).toBe("12 Haziran 2027 Cumartesi");
    expect(d.timeText).toBe("Saat 19:00");
    expect(d.address).toBe("Kadıköy, İstanbul");
    expect(d.familyLeft).toBe("");
    const empty = defaultCardDesign("modern", { names: [] });
    expect(empty.dateText).toBe("");
    expect(empty.venue).toBe("");
    expect(cardDesignSchema.safeParse(d).success).toBe(true);
  });

  it("şablon değişince renk/yazı tipi değişir, yazılar korunur; özel başlık korunur", () => {
    const d = { ...defaultCardDesign("zarif", src), message: "Özel metin" };
    const g = switchTemplate(d, "gece");
    expect(g.colors).toEqual(CARD_TEMPLATES.gece.colors);
    expect(g.message).toBe("Özel metin");
    expect(g.heading).toBe(CARD_TEMPLATES.gece.heading);
    expect(switchTemplate({ ...d, heading: "Söz veriyoruz" }, "modern").heading).toBe("Söz veriyoruz");
  });

  it("geçersiz renk, şablon ve uzun metin reddedilir", () => {
    const d = defaultCardDesign("botanik", src);
    expect(parseCardDesign({ ...d, colors: { ...d.colors, bg: "red" } })).toBeNull();
    expect(parseCardDesign({ ...d, template: "yok" })).toBeNull();
    expect(parseCardDesign({ ...d, message: "a".repeat(301) })).toBeNull();
    expect(parseCardDesign(null)).toBeNull();
  });

  it("metin satırlara bölünür ve genişliği aşmaz", () => {
    const lines = wrapText("Hayatımızın en özel gününde sizleri de aramızda görmekten mutluluk duyarız.", "cormorant", 29, 400);
    expect(lines.length).toBeGreaterThan(1);
    for (const l of lines) expect(textWidth(l, "cormorant", 29)).toBeLessThanOrEqual(400);
    expect(wrapText("Birinci\nİkinci", "montserrat", 20, 900)).toEqual(["Birinci", "İkinci"]);
  });

  it("her şablonda içerik kart sınırları içinde kalır, uzun metinlerde küçülür", () => {
    const long = { ...defaultCardDesign("zarif", src), familyLeft: "Ayşe – Mehmet Yılmaz", familyRight: "Fatma – Ali Demir", message: "Çok uzun bir davet metni ".repeat(11).trim(), footer: "Katılımınızı bildirmenizi rica ederiz.", address: "Caferağa Mah. Moda Cad. No: 1 Kadıköy / İstanbul", qr: true };
    const qr = { size: 21, data: Array.from({ length: 441 }, (_, i) => i % 3 === 0) };
    for (const k of Object.keys(CARD_TEMPLATES) as TemplateKey[]) {
      const l = cardLayout(switchTemplate(long, k), { qr, guestName: "Zeynep Kaya" });
      const texts = l.ops.filter((o) => o.k === "text");
      expect(texts.some((o) => o.text === "Sayın Zeynep Kaya")).toBe(true);
      for (const o of texts) {
        expect(o.y).toBeGreaterThan(0);
        expect(o.y).toBeLessThan(CARD_H);
        expect(textWidth(o.text, o.font, o.size, o.ls)).toBeLessThanOrEqual(CARD_W);
      }
    }
  });

  it("tüm şablonlarda yazı ve vurgu rengi zeminde okunaklıdır; çizim her seferinde aynıdır", () => {
    for (const k of Object.keys(CARD_TEMPLATES) as TemplateKey[]) {
      const c = CARD_TEMPLATES[k].colors;
      expect(contrast(c.ink, c.bg), k).toBeGreaterThan(4.5);
      expect(contrast(readable(c.accent, c.bg), c.bg), k).toBeGreaterThanOrEqual(4.5);
      const d = defaultCardDesign(k, src);
      expect(cardLayout(d)).toEqual(cardLayout(d));
      for (const pr of Object.keys(PRODUCTS) as ProductKey[]) {
        const l = productLayout(pr, d, defaultProductInput("2027-06-12"));
        // Basılı ürünlerde fotoğraf alanı ya da "fotoğraf ekleyin" yazısı kalmaz
        expect(l.ops.some((o) => o.k === "image" || (o.k === "text" && o.text.includes("Fotoğraf"))), `${k}/${pr}`).toBe(false);
      }
    }
  });

  it("fotoğraflı şablon fotoğrafı alanı dolduracak biçimde kırpar; eski kayıtlar yeni alanlar olmadan da açılır", () => {
    for (const k of (Object.keys(CARD_TEMPLATES) as TemplateKey[]).filter(isPhotoTemplate)) {
      const l = cardLayout(defaultCardDesign(k, src), { photo: { src: "/x.jpg", w: 1600, h: 900, fx: 1, fy: 0 } });
      const im = l.ops.find((o) => o.k === "image")!;
      expect(im.k === "image" && Math.abs(im.w / im.h - 1600 / 900) < 0.01, k).toBe(true);
    }
    const { photo, envelope, ...old } = defaultCardDesign("zarif", src);
    expect([photo, envelope]).toEqual([null, true]);
    expect(parseCardDesign(old)).toMatchObject({ template: "zarif", photo: null, envelope: true });
  });

  it("karekod yalnızca seçildiğinde ve matris varsa çizilir; misafir satırı ayarla kapanır", () => {
    const d = defaultCardDesign("modern", src);
    const qr = { size: 21, data: Array(441).fill(true) };
    const has = (l: ReturnType<typeof cardLayout>) => l.ops.some((o) => o.k === "text" && o.text.includes("okutun"));
    expect(has(cardLayout(d, { qr }))).toBe(false);
    expect(has(cardLayout({ ...d, qr: true }, { qr }))).toBe(true);
    expect(has(cardLayout({ ...d, qr: true }))).toBe(false);
    const noGreet = cardLayout({ ...d, greetGuest: false }, { guestName: "Ali" });
    expect(noGreet.ops.some((o) => o.k === "text" && o.text.startsWith("Sayın"))).toBe(false);
  });

  it("PDF geçerli yapıda ve xref ofsetleri doğru", () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
    const pdf = jpegToPdf(jpeg, { w: 2000, h: 2800 });
    const text = new TextDecoder("latin1").decode(pdf);
    expect(text.startsWith("%PDF-1.4")).toBe(true);
    expect(text.trimEnd().endsWith("%%EOF")).toBe(true);
    expect(text).toContain("/MediaBox [0 0 360 504]");
    const startxref = Number(text.match(/startxref\n(\d+)/)![1]);
    expect(text.slice(startxref, startxref + 4)).toBe("xref");
    const offs = [...text.slice(startxref).matchAll(/^(\d{10}) 00000 n $/gm)].map((m) => Number(m[1]));
    offs.forEach((o, i) => expect(text.slice(o, o + 8)).toBe(`${i + 1} 0 obj\n`.slice(0, 8)));
  });

  it("dosya adı Türkçe karakterden arındırılır", () => {
    expect(cardFileName({ name1: "Şule", name2: "Çağrı" }, "pdf")).toBe("sule-cagri-davetiye.pdf");
    expect(cardFileName({ name1: "", name2: "" }, "png")).toBe("dugun-davetiye.png");
  });
});
