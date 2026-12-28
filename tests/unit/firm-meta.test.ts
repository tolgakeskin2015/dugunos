import { describe, expect, it } from "vitest";
import { firmMetaDescription } from "@/lib/firm-meta";

const firm = { name: "Örnek Fotoğraf", category: "Fotoğraf & Video", district: "Fethiye", city: "Muğla" };

describe("firma sayfası Google açıklaması", () => {
  it("yazısı olmayan ya da kısa olan firmada bilgi tamamlanır", () => {
    expect(firmMetaDescription(firm)).toBe("Örnek Fotoğraf, Fethiye/Muğla: fotoğraf & video hizmeti. Hizmetleri inceleyin, tarih sorun, ücretsiz teklif isteyin.");
    expect(firmMetaDescription({ ...firm, description: "Anı yakalarız!" })).toMatch(/^Anı yakalarız\. Örnek Fotoğraf, /);
  });
  it("yeterli yazı aynen kalır, uzun yazı kelime ortasından kesilmez", () => {
    const ok = "Fethiye ve çevresinde düğün, nişan ve dış çekim yapan iki kişilik bir ekibiz.";
    expect(firmMetaDescription({ ...firm, description: ok })).toBe(ok);
    const long = firmMetaDescription({ ...firm, description: "düğün fotoğrafı ".repeat(20) });
    expect(long.length).toBeLessThanOrEqual(160);
    expect(long).toMatch(/(düğün|fotoğrafı)…$/);
  });
});
