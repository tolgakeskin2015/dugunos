import { describe, expect, it } from "vitest";
import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import nextConfig from "../../next.config";
import { leafCategories, MERGED_CATEGORIES } from "@/lib/categories";
import { parseSentence } from "@/lib/sentence-search";
import { getCategoryTree, getPublicStats } from "@/server/queries/public";
import { loadListing } from "@/server/queries/listing";

describe("fotoğraf ve video tek kategori", () => {
  it("ağaçta tek kategori vardır ve firma doğrudan ona kaydolabilir", async () => {
    const tree = await getCategoryTree();
    const g = tree.find((c) => c.slug === "fotograf-ve-video")!;
    expect(g.children).toEqual([]);
    expect(leafCategories(g).map((c) => c.slug)).toEqual(["fotograf-ve-video"]);
    const salon = tree.find((c) => c.slug === "dugun-mekanlari")!;
    expect(leafCategories(salon).map((c) => c.slug)).not.toContain("dugun-mekanlari");
    const active = await db.select().from(s.categories).where(and(inArray(s.categories.slug, Object.keys(MERGED_CATEGORIES)), eq(s.categories.isActive, true)));
    expect(active).toEqual([]);
    expect((await loadListing("fotograf-ve-video"))?.category.name).toBe("Fotoğraf & Video");
    await expect(getPublicStats()).resolves.toBeTruthy();
  });

  it("eski adresler kalıcı olarak yönlenir", async () => {
    const rules = await nextConfig.redirects!();
    for (const old of Object.keys(MERGED_CATEGORIES)) {
      const mine = rules.filter((r) => r.source.endsWith(`/${old}`) || r.source.includes(`/${old}/`) || r.has?.some((h) => h.value === old));
      expect(mine.length).toBeGreaterThanOrEqual(5);
      expect(mine.every((r) => "permanent" in r && r.permanent && r.destination.includes("fotograf-ve-video"))).toBe(true);
    }
  });

  it("cümleyle aramada fotoğrafçı, video ve drone aynı kategoriyi bulur", () => {
    const dict = { categories: [{ slug: "fotograf-ve-video", name: "Fotoğraf & Video" }], cities: [], districts: [] };
    for (const q of ["düğün fotoğrafçısı", "video çekimi", "drone çekimi"]) expect(parseSentence(q, dict).kategori, q).toBe("fotograf-ve-video");
  });
});
