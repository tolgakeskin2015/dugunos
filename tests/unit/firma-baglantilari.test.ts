import { describe, expect, it } from "vitest";
import { firmLinkInput, firmLinkText, parseFirmLink, readFirmLinks, type FirmLinkKind } from "@/lib/firm-links";

const ok: [FirmLinkKind, string, string][] = [
  ["instagram", "@Beyaz.Salon", "https://www.instagram.com/beyaz.salon/"],
  ["instagram", "beyaz_salon", "https://www.instagram.com/beyaz_salon/"],
  ["instagram", "https://www.instagram.com/beyazsalon?igsh=MWx0&utm_source=qr", "https://www.instagram.com/beyazsalon/"],
  ["instagram", "instagram.com/beyazsalon/reels/", "https://www.instagram.com/beyazsalon/"],
  ["instagram", "@salon.com", "https://www.instagram.com/salon.com/"],
  ["facebook", "https://m.facebook.com/beyazsalon/?ref=share", "https://www.facebook.com/beyazsalon"],
  ["facebook", "https://www.facebook.com/profile.php?id=100064123456789&mibextid=x", "https://www.facebook.com/profile.php?id=100064123456789"],
  ["facebook", "https://www.facebook.com/share/1AbCdEfGh/?mibextid=wwXIfr", "https://www.facebook.com/share/1AbCdEfGh/"],
  ["facebook", "https://www.facebook.com/people/Beyaz-Salon/100064123456789/", "https://www.facebook.com/people/Beyaz-Salon/100064123456789"],
  ["tiktok", "https://www.tiktok.com/@beyazsalon?_t=8x&_r=1", "https://www.tiktok.com/@beyazsalon"],
  ["tiktok", "beyazsalon", "https://www.tiktok.com/@beyazsalon"],
  ["youtube", "@beyazsalon", "https://www.youtube.com/@beyazsalon"],
  ["youtube", "https://youtube.com/@düğünsalonu?si=abc", "https://www.youtube.com/@d%C3%BC%C4%9F%C3%BCnsalonu"],
  ["youtube", "https://www.youtube.com/channel/UCabcdefghijklmnopqrstuv", "https://www.youtube.com/channel/UCabcdefghijklmnopqrstuv"],
  ["google", "https://maps.app.goo.gl/AbCdEf123456", "https://maps.app.goo.gl/AbCdEf123456"],
  ["google", "https://g.page/r/CabcDEF123/review", "https://g.page/r/CabcDEF123/review"],
  ["google", "https://search.google.com/local/reviews?placeid=ChIJ123&hl=tr", "https://search.google.com/local/reviews?placeid=ChIJ123"],
  ["google", "https://maps.google.com/?cid=1234567", "https://maps.google.com/?cid=1234567"],
  ["google", "https://www.google.com.tr/search?q=beyaz+salon&sca_esv=1#lrd=0x14ca:0x9f,1,,,", "https://www.google.com/search?q=beyaz+salon#lrd=0x14ca:0x9f,1,,,"],
  ["website", "beyazsalon.com.tr", "https://beyazsalon.com.tr"],
  ["website", "http://www.beyazsalon.com/iletisim?utm_source=ig&dil=tr#harita", "http://www.beyazsalon.com/iletisim?dil=tr"],
  ["website", "düğünsalonu.com", "https://xn--dnsalonu-65aa89a.com"],
];
const bad: [FirmLinkKind, string][] = [
  ["instagram", "https://www.instagram.com/p/Cxyz123/"],
  ["instagram", "https://instagram.com.evil.com/beyazsalon"],
  ["instagram", "https://wa.me/905551112233"],
  ["instagram", "instagram.com"],
  ["facebook", "https://l.facebook.com/l.php?u=https%3A%2F%2Fevil.com"],
  ["facebook", "https://www.facebook.com/groups/123456"],
  ["tiktok", "https://vm.tiktok.com/ZMabc/"],
  ["tiktok", "https://www.tiktok.com/@salon/video/7123456789"],
  ["youtube", "https://youtu.be/dQw4w9WgXcQ"],
  ["youtube", "https://www.youtube.com/watch?v=dQw4w9WgXcQ"],
  ["google", "https://www.google.com/url?q=https://evil.com"],
  ["google", "https://google.evil.com/maps/place/x"],
  ["google", "https://goo.gl/abc123"],
  ["google", "https://share.google/abcdef"],
  ["google", "beyaz salon"],
  ["website", "https://wa.me/905551112233"],
  ["website", "https://api.whatsapp.com/send?phone=90555"],
  ["website", "https://www.dugun.com/dugun-mekanlari/beyaz-salon"],
  ["website", "https://linktr.ee/beyazsalon"],
  ["website", "https://bit.ly/abc"],
  ["website", "instagram.com/beyazsalon"],
  ["website", "javascript:alert(1)"],
  ["website", "data:text/html,x"],
  ["website", "http://127.0.0.1/admin"],
  ["website", "http://localhost"],
  ["website", "http://0x7f000001/"],
  ["website", "https://a:b@ornek.com"],
  ["website", "https://dugunos.com/firma/x"],
  ["website", "merhaba"],
];

describe("firma bağlantıları", () => {
  it.each(ok)("%s: %s", (kind, raw, url) => expect(parseFirmLink(kind, raw)).toEqual({ url }));
  it.each(ok)("%s: düzeltilmiş adres yeniden okununca değişmez (%s)", (kind, _raw, url) => expect(parseFirmLink(kind, url)).toEqual({ url }));
  it.each(ok)("%s: panelde kısa gösterilen hali aynı adresi verir (%s)", (kind, _raw, url) => expect(parseFirmLink(kind, firmLinkInput(kind, url))).toEqual({ url }));
  it.each(bad)("%s kabul etmez: %s", (kind, raw) => expect(parseFirmLink(kind, raw)).toEqual({ error: expect.any(String) }));

  it("uzun Google Haritalar adresini yeri kaybetmeden kısaltır", () => {
    const place = "Beyaz+D%C3%BC%C4%9F%C3%BCn+Salonu+Kad%C4%B1k%C3%B6y";
    const r = parseFirmLink("google", `https://www.google.com/maps/place/${place}/@40.98,29.02,17z/data=!3m2!4b1!5s0x14cab9:0x1!4m6!3m5!1s0x14cab8a1b2c3d4e5:0xf1e2d3c4b5a69788!8m2!3d40.98!4d29.02!16s%2Fg%2F11abc?entry=ttu&g_ep=${"x".repeat(200)}`);
    expect(r).toEqual({ url: expect.stringContaining("0x14cab8a1b2c3d4e5:0xf1e2d3c4b5a69788") });
    expect("url" in r && r.url.length).toBeLessThanOrEqual(255);
    expect("url" in r && parseFirmLink("google", r.url)).toEqual(r);
  });

  it("bozuk ya da kurala uymayan eski kayıtlar gösterilmez", () => {
    expect(readFirmLinks({ website: "javascript:alert(1)", settings: { links: { instagram: 5, facebook: "https://evil.com", tiktok: "https://www.tiktok.com/@a.b", baska: "https://x.com" } } })).toEqual([{ kind: "tiktok", url: "https://www.tiktok.com/@a.b" }]);
    expect(readFirmLinks({ website: null, settings: null })).toEqual([]);
  });

  it("kısa ad", () => {
    expect(firmLinkText("instagram", "https://www.instagram.com/beyazsalon/")).toBe("@beyazsalon");
    expect(firmLinkText("facebook", "https://www.facebook.com/profile.php?id=1")).toBe("Facebook sayfası");
    expect(firmLinkText("youtube", "https://www.youtube.com/channel/UCabcdefghijklmnopqrstuv")).toBe("Kanalı aç");
    expect(firmLinkText("website", "https://www.beyazsalon.com/iletisim")).toBe("beyazsalon.com");
  });
});
