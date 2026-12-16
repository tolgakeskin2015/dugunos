import { describe, expect, it } from "vitest";
import { AUDIENCES, GUIDES, getGuide, readingMinutes } from "@/content/rehber";
import { tableOfContents } from "@/components/public/markdown";

describe("rehber içerikleri", () => {
  it("slug'lar benzersiz ve kitle sayfalarıyla çakışmıyor", () => {
    const slugs = GUIDES.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const a of Object.keys(AUDIENCES)) expect(slugs).not.toContain(a);
  });

  it("ilgili rehberler ve iç /rehber bağlantıları var olan yazılara gidiyor", () => {
    for (const g of GUIDES) {
      for (const r of g.related) expect(getGuide(r), `${g.slug} → ${r}`).not.toBeNull();
      for (const m of g.body.matchAll(/\]\(\/rehber\/([a-z0-9-]+)\)/g)) expect(getGuide(m[1]) ?? AUDIENCES[m[1] as keyof typeof AUDIENCES], `${g.slug} → ${m[1]}`).toBeTruthy();
    }
  });

  it("SEO alanları makul uzunlukta", () => {
    for (const g of GUIDES) {
      expect(g.description.length, g.slug).toBeGreaterThan(100);
      expect(g.description.length, g.slug).toBeLessThanOrEqual(180);
      expect((g.metaTitle ?? g.title).length, g.slug).toBeLessThanOrEqual(70);
      expect(g.faq.length, g.slug).toBeGreaterThanOrEqual(2);
      expect(tableOfContents(g.body).length, g.slug).toBeGreaterThanOrEqual(3);
      expect(readingMinutes(g)).toBeGreaterThan(0);
    }
  });

  it("uydurma rakam içermez: yüzde veya TL tutarı yok", () => {
    for (const g of GUIDES) {
      const text = `${g.body} ${g.faq.map((f) => f.a).join(" ")}`;
      expect(text, g.slug).not.toMatch(/%\s?\d|\d\s?%|\d[\d.]*\s?(TL|₺)/);
    }
  });
});
