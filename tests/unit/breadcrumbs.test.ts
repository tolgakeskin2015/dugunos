import { describe, expect, it } from "vitest";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/breadcrumbs";

describe("BreadcrumbList", () => {
  it("sıra numarası ve mutlak adres üretir; son öğe bağlantısız olabilir", () => {
    const j = breadcrumbJsonLd([{ label: "Ana Sayfa", href: "/" }, { label: "İstanbul", href: "/istanbul" }, { label: "Demo Salon" }], "https://dugunos.com/");
    expect(j.itemListElement).toEqual([
      { "@type": "ListItem", position: 1, name: "Ana Sayfa", item: "https://dugunos.com/" },
      { "@type": "ListItem", position: 2, name: "İstanbul", item: "https://dugunos.com/istanbul" },
      { "@type": "ListItem", position: 3, name: "Demo Salon" },
    ]);
  });
  it("betik kapatma etiketini kaçışlar", () => {
    expect(jsonLdString({ name: "</script><script>alert(1)</script>" })).not.toContain("</script>");
  });
});
