import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { categories, cities, districts } from "@/db/schema";
import { getCategoryBySlug, getCategoryTree, listPublicBusinesses } from "./public";

export async function getCityBySlug(slug: string) {
  const [c] = await db.select().from(cities).where(and(eq(cities.slug, slug), eq(cities.isActive, true))).limit(1);
  return c ?? null;
}
export async function getDistrictBySlug(cityId: number, slug: string) {
  const [d] = await db.select().from(districts).where(and(eq(districts.cityId, cityId), eq(districts.slug, slug), eq(districts.isActive, true))).limit(1);
  return d ?? null;
}
export async function getDistrictById(id: number) {
  const [d] = await db.select().from(districts).where(eq(districts.id, id)).limit(1);
  return d ?? null;
}

/** Kategori (ana kategoriyse alt kategorileri dahil) + il/ilçe filtresiyle onaylı işletmeler. */
export async function loadListing(categorySlug: string, cityId?: number, districtId?: number) {
  const category = await getCategoryBySlug(categorySlug);
  if (!category) return null;
  const tree = await getCategoryTree();
  const node = tree.find((t) => t.id === category.id);
  const parent = category.parentId ? (tree.find((t) => t.id === category.parentId) ?? null) : null;
  const ids = node ? [node.id, ...node.children.map((c) => c.id)] : [category.id];
  const businesses = await listPublicBusinesses({ categoryIds: ids, cityId, districtId });
  const siblings = node ? node.children : (parent?.children ?? []);
  return { category, parent, siblings, businesses };
}

export { categories };
