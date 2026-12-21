import { describe, expect, it } from "vitest";
import { ACADEMY, ACADEMY_CATEGORIES, academyReadingMinutes, getAcademyArticle } from "@/content/akademi";
import { tableOfContents } from "@/components/public/markdown";

describe("akademi içerikleri", () => {
  it("slug'lar benzersiz, kategoriler tanımlı", () => {
    const slugs = ACADEMY.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const a of ACADEMY) expect(ACADEMY_CATEGORIES[a.category], a.slug).toBeTruthy();
  });

  it("ilgili yazılar ve iç /akademi bağlantıları var olan yazılara gidiyor", () => {
    for (const a of ACADEMY) {
      for (const r of a.related) expect(getAcademyArticle(r), `${a.slug} → ${r}`).not.toBeNull();
      for (const m of a.body.matchAll(/\]\(\/akademi\/([a-z0-9-]+)\)/g)) expect(getAcademyArticle(m[1]), `${a.slug} → ${m[1]}`).not.toBeNull();
    }
  });

  it("panel bağlantıları işletme paneline gidiyor", () => {
    for (const a of ACADEMY) for (const p of a.panel) expect(p.href, a.slug).toMatch(/^\/isletme\//);
  });

  it("SEO alanları makul uzunlukta", () => {
    for (const a of ACADEMY) {
      expect(a.description.length, a.slug).toBeGreaterThan(100);
      expect(a.description.length, a.slug).toBeLessThanOrEqual(180);
      expect(a.metaTitle.length, a.slug).toBeLessThanOrEqual(70);
      expect(a.faq.length, a.slug).toBeGreaterThanOrEqual(3);
      expect(tableOfContents(a.body).length, a.slug).toBeGreaterThanOrEqual(4);
      expect(academyReadingMinutes(a), a.slug).toBeGreaterThanOrEqual(3);
    }
  });

  it("uydurma rakam içermez: yüzde veya TL tutarı yok", () => {
    for (const a of ACADEMY) {
      const text = `${a.body} ${a.faq.map((f) => f.a).join(" ")}`;
      expect(text, a.slug).not.toMatch(/%\s?\d|\d\s?%|\d[\d.]*\s?(TL|₺)/);
    }
  });
});
