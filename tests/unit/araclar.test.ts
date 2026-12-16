import { describe, expect, it } from "vitest";
import { INVITE_TONES, INVITE_TYPES, buildInvite, formatTrDate, variantCount } from "@/content/araclar/davetiye";
import { defaultLines, parseAmount, summarize } from "@/content/araclar/butce";
import { TOOLS } from "@/content/araclar";
import { getGuide } from "@/content/rehber";

describe("davetiye metni oluşturucu", () => {
  it("her tür ve üslup için en az bir metin üretir", () => {
    for (const t of INVITE_TYPES) for (const s of INVITE_TONES) {
      expect(variantCount(t.value, s.value)).toBeGreaterThan(0);
      const text = buildInvite({ type: t.value, tone: s.value, bride: "Ayşe", groom: "Mehmet" });
      expect(text).toContain("Ayşe & Mehmet");
    }
  });
  it("tarihi Türkçe biçimler ve boş alanları atlar", () => {
    expect(formatTrDate("2027-06-12")).toContain("Haziran 2027");
    const text = buildInvite({ type: "dugun", tone: "klasik", bride: "Ayşe", groom: "Mehmet", date: "2027-06-12", time: "19:00", venue: "Bahçe" });
    expect(text).toContain("saat 19:00");
    expect(text).toContain("Yer: Bahçe");
    expect(text).not.toContain("Adres:");
  });
  it("varyant sayısı aşılınca başa döner", () => {
    const n = variantCount("dugun", "klasik");
    const a = buildInvite({ type: "dugun", tone: "klasik", bride: "A", groom: "B", variant: 0 });
    expect(buildInvite({ type: "dugun", tone: "klasik", bride: "A", groom: "B", variant: n })).toBe(a);
  });
});

describe("bütçe planlayıcı", () => {
  it("tutarı yalnızca rakamlardan okur", () => {
    expect(parseAmount("250.000 ₺")).toBe(250000);
    expect(parseAmount("abc")).toBe(0);
  });
  it("toplam ve kalanı hesaplar", () => {
    const lines = defaultLines();
    lines[0].amount = 100;
    lines[1].amount = 50;
    const s = summarize(lines, 120);
    expect(s.planned).toBe(150);
    expect(s.over).toBe(true);
    expect(s.remaining).toBe(-30);
  });
  it("araçların ilgili rehberleri var", () => {
    for (const t of TOOLS) for (const r of t.related) expect(getGuide(r), r).not.toBeNull();
  });
});
