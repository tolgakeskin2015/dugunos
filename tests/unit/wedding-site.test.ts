import { describe, expect, it } from "vitest";
import { buildIcs, clampAttending, daysUntil, isTokenShape, normalizeSiteSlug, parseProgramme, rsvpClosed, suggestSiteSlug, summarizeRsvp, whatsappShareUrl } from "@/lib/wedding-site";

describe("düğün sitesi yardımcıları", () => {
  it("adres Türkçe karakterleri dönüştürür, kısa ve ayrılmış adresleri reddeder", () => {
    expect(normalizeSiteSlug("Elif & Ahmet Çağlayan 2027")).toBe("elif-ahmet-caglayan-2027");
    expect(normalizeSiteSlug("abc")).toBeNull();
    expect(normalizeSiteSlug("admin")).toBeNull();
    expect(normalizeSiteSlug("demo-elif")).toBeNull();
    expect(normalizeSiteSlug("dugunos-resmi")).toBeNull();
    expect(suggestSiteSlug(["Elif", "Ahmet"], "2027-06-12")).toBe("elif-ahmet-2027");
  });

  it("gün akışını sıralar, hatalı satırları bildirir", () => {
    const r = parseProgramme("20:00 Nikâh\n19.30 - Karşılama\n\nyemek");
    expect(r.items).toEqual([{ time: "19:30", label: "Karşılama" }, { time: "20:00", label: "Nikâh" }]);
    expect(r.errors).toEqual([4]);
    expect(parseProgramme("25:00 Gece").errors).toEqual([1]);
  });

  it("gelecek kişi sayısı davetiye kontenjanını aşamaz", () => {
    expect(clampAttending("yes", 5, 2)).toBe(2);
    expect(clampAttending("yes", 0, 3)).toBe(3);
    expect(clampAttending("maybe", 1, 3)).toBe(1);
    expect(clampAttending("no", 4, 3)).toBe(0);
  });

  it("son yanıt günü dahil açık", () => {
    expect(rsvpClosed("2027-05-01", "2027-05-01")).toBe(false);
    expect(rsvpClosed("2027-05-01", "2027-05-02")).toBe(true);
    expect(rsvpClosed(null, "2099-01-01")).toBe(false);
  });

  it("LCV özeti beyan edilen sayıları kullanır", () => {
    const s = summarizeRsvp([
      { rsvpStatus: "yes", partySize: 4, attendingCount: 3 },
      { rsvpStatus: "no", partySize: 2, attendingCount: 0 },
      { rsvpStatus: "pending", partySize: 1, attendingCount: null, inviteViewedAt: new Date() },
      { rsvpStatus: "maybe", partySize: 2, attendingCount: null },
    ]);
    expect(s).toMatchObject({ invitedPeople: 9, yesPeople: 3, maybePeople: 2, noHouseholds: 1, pendingHouseholds: 1, viewedHouseholds: 1, responseRate: 75 });
  });

  it("WhatsApp bağlantısı Türk numarasını uluslararası biçime çevirir", () => {
    expect(whatsappShareUrl("a b", "0532 111 22 33")).toBe("https://wa.me/905321112233?text=a%20b");
    expect(whatsappShareUrl("x", "+90 532 111 22 33")).toBe("https://wa.me/905321112233?text=x");
    expect(whatsappShareUrl("x", "12")).toBe("https://wa.me/?text=x");
  });

  it("anahtar biçimi ve kalan gün", () => {
    expect(isTokenShape("f0ab29341ffe44e9afebbbd516004264")).toBe(true);
    expect(isTokenShape("' or 1=1 --")).toBe(false);
    expect(daysUntil("2027-01-10", "2027-01-01")).toBe(9);
  });

  it("takvim dosyası Türkiye saatini UTC'ye çevirir ve metni kaçışlar", () => {
    const ics = buildIcs({ uid: "x@dugunos.com", title: "Elif, Ahmet; düğün", date: "2027-06-12", time: "20:00", location: "Salon", now: new Date("2027-01-01T00:00:00Z") });
    expect(ics).toContain("DTSTART:20270612T170000Z");
    expect(ics).toContain("DTEND:20270612T220000Z");
    expect(ics).toContain("SUMMARY:Elif\\, Ahmet\; düğün");
    expect(buildIcs({ uid: "y", title: "t", date: "2027-12-31" })).toContain("DTEND;VALUE=DATE:20280101");
  });
});
