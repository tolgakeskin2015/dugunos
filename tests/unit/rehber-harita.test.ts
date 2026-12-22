import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GUIDES } from "@/content/rehber";
import map from "@/content/rehber-harita.json";

describe("site haritası rehber listesi", () => {
  it("bütün yazıları güncel tarihiyle içerir (eskiyse: npm run rehber:harita)", () => {
    expect(map).toEqual(GUIDES.map((g) => [g.slug, g.updated, g.image]));
  });

  it("site haritası yazı metinlerini içe aktarmaz: Worker açılış süresi sınırı", () => {
    expect(readFileSync("src/app/sitemap.ts", "utf8")).not.toMatch(/from "@\/content\/rehber"/);
  });
});
