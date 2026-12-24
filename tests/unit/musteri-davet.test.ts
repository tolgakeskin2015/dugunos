import { describe, expect, it } from "vitest";
import { coupleLabel, customerInviteCopy, customerInviteMessage, customerInviteShortLink, isFeatured } from "@/lib/customer-invite";
import { customerInviteMailHtml } from "@/lib/mail-template";
import { inviteCopy, inviteMessage, type InviteView } from "@/lib/vendor-invite";

const base = { code: "ABCD2345", general: false, firmName: "Kristal Salon", fullName: "Elif Yılmaz" };

describe("müşteri daveti metinleri", () => {
  it("eş adı varsa iki ad birlikte, yoksa tam ad yazılır; genel bağlantıda ad olmaz", () => {
    expect(coupleLabel({ ...base, partnerName: "Ahmet Kaya" })).toBe("Elif & Ahmet");
    expect(coupleLabel(base)).toBe("Elif Yılmaz");
    expect(coupleLabel({ ...base, general: true })).toBeNull();
    expect(customerInviteCopy(base).kicker).toBe("Kristal Salon'dan davetiniz var");
  });
  it("ileti firmanın adıyla ve bağlantıyla kurulur", () => {
    const m = customerInviteMessage(base, "https://dugunos.com/hosgeldin/ABCD2345");
    expect(m).toContain("Merhaba Elif Yılmaz,");
    expect(m).toContain("Kristal Salon olarak");
    expect(m).toContain("https://dugunos.com/hosgeldin/ABCD2345");
    expect(customerInviteMessage({ ...base, general: true }, "x")).toMatch(/^Merhaba,/);
    expect(customerInviteShortLink("https://www.dugunos.com/", "ABCD2345")).toBe("dugunos.com/hosgeldin/ABCD2345");
  });
  it("e-postada firma adı kaçışlanır, gönderenin kim olduğu ve çıkış bağlantısı yazar", () => {
    const html = customerInviteMailHtml({ subject: "x", appUrl: "https://dugunos.com", url: "https://dugunos.com/hosgeldin/A", imageUrl: "i", optoutUrl: "https://dugunos.com/abonelikten-cik/A", greeting: "Merhaba", intro: "i", benefits: [], cta: "c", firmName: "<b>Kötü</b>", firmUrl: "https://dugunos.com/firma/kotu" });
    expect(html).not.toContain("<b>Kötü</b>");
    expect(html).toContain("&lt;b&gt;Kötü");
    expect(html).toContain("abonelikten-cik/A");
    expect(html).not.toContain("işletmenizi DüğünOS'a eklemeniz");
  });
  it("firma daveti davet edenin adıyla kurulur", () => {
    const v: InviteView = { code: "ABCD2345", source: "business", businessName: "Işık Foto", inviterName: "Kristal Salon", design: "foto" };
    expect(inviteCopy(v).kicker).toBe("Kristal Salon sizi davet ediyor");
    expect(inviteMessage(v, "u")).toContain("Kristal Salon olarak");
  });
  it("öne çıkma yalnızca bitiş tarihine kadar sürer", () => {
    expect(isFeatured(null)).toBe(false);
    expect(isFeatured(new Date(Date.now() - 1000))).toBe(false);
    expect(isFeatured(new Date(Date.now() + 1000))).toBe(true);
  });
});
