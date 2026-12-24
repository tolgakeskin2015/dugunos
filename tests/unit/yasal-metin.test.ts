import { describe, expect, it } from "vitest";
import { hideUnfilledFields } from "@/lib/legal-text";
import { LEGAL_PAGES } from "@/db/seed/legal";

describe("yasal metinlerde doldurulmamış alanlar", () => {
  it("hazır metinlerin hiçbirinde ziyaretçiye köşeli parantezli alan kalmaz", () => {
    for (const p of LEGAL_PAGES) {
      const out = hideUnfilledFields(p.body, "info@dugunos.com");
      expect(out, p.slug).not.toMatch(/\[[^\]]+\](?!\()/);
      expect(out).not.toContain("köşeli parantez");
    }
  });
  it("doldurulmuş alanlara ve bağlantılara dokunmaz", () => {
    const body = "- **MERSİS:** 0123456789012345\n[Çerez Tercihleri](/cerez-tercihleri)";
    expect(hideUnfilledFields(body, "info@dugunos.com")).toBe(body);
  });
});
