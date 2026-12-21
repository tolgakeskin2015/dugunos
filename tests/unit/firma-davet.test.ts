import { describe, expect, it } from "vitest";
import { inviteCopy, inviteMessage, isInviteCode, matchKey, newInviteCode, normalizePhone, parseInviteRows, whatsappLink, inviteFileName, SAMPLE_INVITE } from "@/lib/vendor-invite";

describe("firma daveti yardımcıları", () => {
  it("kod üretir ve doğrular", () => {
    const c = newInviteCode();
    expect(isInviteCode(c)).toBe(true);
    expect(isInviteCode("ornek")).toBe(false);
    expect(isInviteCode("ABCD0OIL")).toBe(false);
  });

  it("telefonu wa.me biçimine çevirir", () => {
    expect(normalizePhone("0532 123 45 67")).toBe("905321234567");
    expect(normalizePhone("+90 (532) 123-45-67")).toBe("905321234567");
    expect(normalizePhone("5321234567")).toBe("905321234567");
    expect(normalizePhone("0216 555 44 33")).toBe("902165554433");
    expect(normalizePhone("123")).toBeNull();
    expect(whatsappLink("0532 123 45 67", "a b")).toBe("https://wa.me/905321234567?text=a%20b");
  });

  it("Excel'den yapıştırılan başlıklı listeyi okur", () => {
    const { rows, errors } = parseInviteRows("Firma\tTelefon\tE-posta\tİl\tİlçe\tKategori\nIşık Fotoğraf\t0532 000 00 00\tisik@ornek.com\tİzmir\tKarşıyaka\tFotoğrafçı\n\tx\n");
    expect(rows).toEqual([{ businessName: "Işık Fotoğraf", phone: "0532 000 00 00", email: "isik@ornek.com", city: "İzmir", district: "Karşıyaka", category: "Fotoğrafçı" }]);
    expect(errors).toHaveLength(1);
  });

  it("başlıksız ; ayırıcılı listeyi sabit sırayla okur ve hatalı e-postayı bildirir", () => {
    const { rows, errors } = parseInviteRows('A Salon;Ali;ali@a.com;;Düğün salonu;Ankara;Çankaya\n"B; Gelinlik";;yanlis-eposta');
    expect(rows[0]).toMatchObject({ businessName: "A Salon", contactName: "Ali", category: "Düğün salonu", city: "Ankara", district: "Çankaya" });
    expect(rows).toHaveLength(1);
    expect(errors[0]).toContain("e-posta geçersiz");
  });

  it("Türkçe karakterden bağımsız eşleştirir", () => {
    expect(matchKey("İSTANBUL")).toBe(matchKey("istanbul"));
    expect(matchKey("Düğün Salonu")).toBe("dugunsalonu");
    expect(inviteFileName("Işık Fotoğraf & Video", "kare")).toBe("isik-fotograf-video-davetiye-kare.png");
  });

  it("yönetici ve çift davetinde doğru metni kurar, uydurma rakam içermez", () => {
    const a = inviteCopy(SAMPLE_INVITE);
    expect(a.message).toBe("Kadıköy bölgesinde düğün hazırlığı yapan çiftler düğün salonu firmalarını arıyor.");
    const c = inviteCopy({ ...SAMPLE_INVITE, source: "couple", coupleName: "Ayşe & Mehmet" });
    expect(c.badge).toBe("MÜŞTERİNİZDEN DAVET");
    expect(c.message).toContain("Müşteriniz Ayşe & Mehmet");
    const msg = inviteMessage(SAMPLE_INVITE, "https://dugunos.com/d/ABCDEFGH");
    expect(msg).toContain("https://dugunos.com/d/ABCDEFGH");
    expect(msg).not.toMatch(/\d{2,}\.?\d*\s*(firma|çift|kullanıcı)/);
  });
});
