import { describe, expect, it } from "vitest";
import { blockedAttachment, formatAddress, hasRemoteImages, htmlToText, isReplySubject, mailFrameHtml, parseAddressList, replySubject, subjectKey } from "@/lib/mail-center";
import { correspondenceHtml } from "@/lib/mail-template";

describe("e-posta yardımcıları", () => {
  it("alıcı listesini çözer, yinelenen ve geçersiz adresleri ayırır", () => {
    const r = parseAddressList('"Kaya, Ayşe" <Ayse@Ornek.com>; veli@ornek.com, veli@ornek.com, bozuk@, x y@z.com');
    expect(r.list).toEqual([{ email: "ayse@ornek.com", name: "Kaya, Ayşe" }, { email: "veli@ornek.com" }]);
    expect(r.invalid).toEqual(["bozuk@", "x y@z.com"]);
  });
  it("ad alanından başlık enjekte edilemez", () => {
    expect(formatAddress({ email: "a@b.com", name: 'Ali"\r\nBcc: <kotu@x.com>' })).toBe('"Ali Bcc: kotu@x.com" <a@b.com>');
  });
  it("yanıt ön eklerini tanır", () => {
    expect(subjectKey("Ynt: RE: Fwd: Teklif İsteği")).toBe("teklif isteği");
    expect(replySubject("Re: Ynt: Merhaba")).toBe("Re: Merhaba");
    expect(isReplySubject("Rezervasyon: 12 Mayıs")).toBe(false);
  });
  it("zararlı ek türlerini engeller", () => {
    expect(blockedAttachment("fatura.pdf.exe")).toBe(true);
    expect(blockedAttachment("fatura.pdf")).toBe(false);
  });
  it("HTML iletiyi betiksiz ve uzak görselsiz hazırlar", () => {
    const html = `<meta http-equiv="refresh" content="0;url=https://kotu.com"><base href="https://kotu.com/"><script>alert(1)</script><a href="javascript:alert(1)">x</a><img src="cid:logo@1"><img src="https://izle.com/p.gif">`;
    const f = mailFrameHtml(html, { origin: "https://dugunos.com", images: false, cids: { "logo@1": "ek-1" } });
    expect(f).not.toMatch(/<script|javascript:|refresh|kotu\.com\/"/i);
    expect(f).toContain('src="https://dugunos.com/api/v1/eposta/ek/ek-1?satirici=1"');
    expect(f).toContain("default-src 'none'");
    expect(f).toMatch(/img-src data: https:\/\/dugunos\.com\/api\/v1\/eposta\/ek\/"/);
    expect(mailFrameHtml(html, { origin: "https://dugunos.com", images: true, cids: {} })).toContain("/ek/ https: http:\"");
    expect(hasRemoteImages(html)).toBe(true);
    expect(hasRemoteImages('<img src="cid:a">')).toBe(false);
  });
  it("HTML'den okunur metin çıkarır; giden gövdede HTML kaçışlanır", () => {
    expect(htmlToText("<style>a{}</style><p>Merhaba&nbsp;Ali</p><p>Nasılsın?</p>")).toBe("Merhaba Ali\nNasılsın?");
    const h = correspondenceHtml({ text: "<b>x</b>", signature: "DüğünOS", quote: "biri yazdı:\n> <img src=x>", appUrl: "https://dugunos.com" });
    expect(h).toContain("&lt;b&gt;x&lt;/b&gt;");
    expect(h).toContain("&lt;img src=x&gt;");
  });
});
