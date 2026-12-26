import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CATEGORY_TREE } from "@/db/seed/categories";
import { withCategoryPhoto } from "@/lib/category-photos";

describe("kategori fotoğrafı", () => {
  it("her üst kategorinin var olan bir fotoğrafı vardır", () => {
    for (const g of CATEGORY_TREE) {
      const url = withCategoryPhoto({ slug: g.slug, imageUrl: g.image ?? null }).imageUrl;
      expect(url, g.slug).toBeTruthy();
      expect(existsSync(`public${url}`), g.slug).toBe(true);
    }
  });
  it("yönetimden eklenen fotoğraf korunur", () => {
    expect(withCategoryPhoto({ slug: "danismanlik", imageUrl: "/x.webp" }).imageUrl).toBe("/x.webp");
  });
});
