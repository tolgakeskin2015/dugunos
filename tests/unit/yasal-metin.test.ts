import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Markdown, headingId } from "@/components/public/markdown";
import { LEGAL_TEXTS, legalText } from "@/content/yasal";
import { COMPANY, companyLines } from "@/lib/company";

describe("yasal metinler", () => {
  it("başlıkla başlayan metinde ilk başlık düz yazı olarak görünmez", () => {
    for (const t of LEGAL_TEXTS) expect(renderToStaticMarkup(createElement(Markdown, { source: t.body })), t.slug).not.toContain("## ");
  });
  it("taslak ibaresi, doldurulmamış alan veya boş bilgi satırı içermez", () => {
    for (const t of LEGAL_TEXTS) {
      expect(t.body, t.slug).not.toMatch(/taslak metin|hukuki inceleme|köşeli parantez|undefined/i);
      expect(t.body, t.slug).not.toMatch(/\[[^\]]+\](?!\()/);
      expect(t.body, t.slug).not.toMatch(/^- \*\*[^*]+\*\*\s*$/m);
    }
  });
  it("site içi yasal bağlantılar var olan metinlere gider", () => {
    for (const t of LEGAL_TEXTS) for (const m of t.body.matchAll(/\(\/yasal\/([^)#]+)/g)) expect(legalText(m[1]), `${t.slug} → ${m[1]}`).toBeTruthy();
  });
  it("değerlendirme kuralları çapası formlardaki bağlantıyla aynıdır", () => {
    const h = legalText("kullanim-kosullari")!.body.split("\n").find((l) => l.includes("Değerlendirme kuralları"))!;
    expect(headingId(h.slice(3))).toBe("6-degerlendirme-kurallari");
  });
  it("şirket bilgisinde boş alan gösterilmez, dolu numaralar biçime uyar", () => {
    expect(companyLines().every((x) => x.value)).toBe(true);
    expect(companyLines({ ...COMPANY, mersis: "" }).some((x) => x.label === "MERSİS no")).toBe(false);
    if (COMPANY.mersis) expect(COMPANY.mersis).toMatch(/^\d{16}$/);
    expect(COMPANY.taxNumber).toMatch(/^\d{10}$/);
  });
});
