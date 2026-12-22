import "server-only";
import { cache } from "react";
import { and, asc, count, eq, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import { businessCategories, businesses, categories, cities, couples, districts, mediaAssets, packageItems, packages, siteContent } from "@/db/schema";
import { DEFAULT_SITE_CONTENT } from "@/db/seed/site-content";
import { isDemoEnv } from "@/lib/env";

export async function getSiteContent<T>(key: string): Promise<T> {
  const [row] = await db.select().from(siteContent).where(eq(siteContent.key, key)).limit(1);
  return (row?.value ?? DEFAULT_SITE_CONTENT[key]) as T;
}

export const getCities = cache(async () =>
  db.select({ id: cities.id, name: cities.name, slug: cities.slug }).from(cities).where(eq(cities.isActive, true)).orderBy(asc(cities.name)),
);

export async function getDistricts(cityId: number) {
  return db
    .select({ id: districts.id, name: districts.name, slug: districts.slug })
    .from(districts)
    .where(and(eq(districts.cityId, cityId), eq(districts.isActive, true)))
    .orderBy(asc(districts.name));
}

export const getCategoryTree = cache(async () => {
  const rows = await db.select().from(categories).where(eq(categories.isActive, true)).orderBy(asc(categories.sortOrder), asc(categories.name));
  const parents = rows.filter((r) => !r.parentId);
  return parents.map((p) => ({ ...p, children: rows.filter((c) => c.parentId === p.id) }));
});

export async function getCategoryBySlug(slug: string) {
  const [row] = await db.select().from(categories).where(and(eq(categories.slug, slug), eq(categories.isActive, true))).limit(1);
  return row ?? null;
}

/** Ana sayfa paketleri: yalnızca işletmelerin yayımladığı gerçek paketler. Demo paketler yalnızca demo ortamında. */
export async function getHomePackages() {
  const rows = await db
    .select({
      id: packages.id,
      name: packages.name,
      tier: packages.tier,
      description: packages.description,
      isDemo: packages.isDemo,
      businessName: businesses.displayName,
      businessSlug: businesses.slug,
      total: sql<number>`coalesce(sum(${packageItems.amount}), 0)`.mapWith(Number),
      hasUnpriced: sql<boolean>`bool_or(${packageItems.amount} is null)`,
    })
    .from(packages)
    .innerJoin(businesses, eq(businesses.id, packages.ownerBusinessId))
    .leftJoin(packageItems, eq(packageItems.packageId, packages.id))
    .where(and(eq(packages.status, "active"), eq(businesses.status, "approved"), isDemoEnv ? undefined : eq(packages.isDemo, false)))
    .groupBy(packages.id, businesses.id)
    .orderBy(asc(packages.createdAt))
    .limit(3);
  return rows;
}

/** Gerçek platform istatistikleri. Yöneticinin belirlediği eşiğin altındakiler gösterilmez. */
export async function getPublicStats() {
  const cfg = await getSiteContent<{ minBusinesses: number; minCouples: number; show: boolean }>("home.stats");
  const demoFilter = isDemoEnv ? undefined : eq(businesses.isDemo, false);
  const [[biz], [cpl], [cats], [cityCount]] = await Promise.all([
    db.select({ n: count() }).from(businesses).where(and(eq(businesses.status, "approved"), demoFilter)),
    db.select({ n: count() }).from(couples).where(isDemoEnv ? undefined : eq(couples.isDemo, false)),
    db.select({ n: count() }).from(categories).where(and(eq(categories.isActive, true), sql`not exists (select 1 from categories ch where ch.parent_id = ${categories.id} and ch.is_active)`)),
    db.select({ n: count() }).from(cities).where(eq(cities.isActive, true)),
  ]);
  return {
    show: cfg.show,
    businesses: biz.n >= cfg.minBusinesses ? biz.n : null,
    couples: cpl.n >= cfg.minCouples ? cpl.n : null,
    categories: cats.n,
    cities: cityCount.n,
  };
}

export type PublicBusinessCard = Awaited<ReturnType<typeof listPublicBusinesses>>[number];

/** Yalnızca onaylı (doğrulanmış) işletmeler listelenir. */
export async function listPublicBusinesses(opts: { categoryIds?: string[]; cityId?: number; districtId?: number; limit?: number; attr?: Record<string, string>; style?: string }) {
  const conds = [eq(businesses.status, "approved")];
  // Model sayfaları: gelinlik niteliği (yaka/etek/kol/tarz) ve tarz etiketi filtresi
  for (const [g, v] of Object.entries(opts.attr ?? {})) conds.push(sql`coalesce(${businesses.attributes} -> ${g}, '[]'::jsonb) @> ${JSON.stringify([v])}::jsonb`);
  if (opts.style) conds.push(sql`${businesses.styleTags} @> ${JSON.stringify([opts.style])}::jsonb`);
  if (!isDemoEnv) conds.push(eq(businesses.isDemo, false));
  if (opts.cityId && opts.districtId) {
    conds.push(
      sql`(${businesses.districtId} = ${opts.districtId} OR EXISTS (SELECT 1 FROM service_areas sa WHERE sa.business_id = ${businesses.id} AND sa.city_id = ${opts.cityId} AND (sa.district_id IS NULL OR sa.district_id = ${opts.districtId})))`,
    );
  } else if (opts.cityId) {
    conds.push(sql`(${businesses.cityId} = ${opts.cityId} OR EXISTS (SELECT 1 FROM service_areas sa WHERE sa.business_id = ${businesses.id} AND sa.city_id = ${opts.cityId}))`);
  }
  if (opts.categoryIds?.length)
    conds.push(
      sql`(${businesses.primaryCategoryId} IN ${opts.categoryIds} OR EXISTS (SELECT 1 FROM ${businessCategories} bc WHERE bc.business_id = ${businesses.id} AND bc.category_id IN ${opts.categoryIds}))`,
    );
  return db
    .select({
      id: businesses.id,
      slug: businesses.slug,
      displayName: businesses.displayName,
      description: businesses.description,
      isDemo: businesses.isDemo,
      cityName: cities.name,
      districtName: districts.name,
      categoryName: categories.name,
      logoKey: mediaAssets.storageKey,
      logoId: mediaAssets.id,
    })
    .from(businesses)
    .innerJoin(cities, eq(cities.id, businesses.cityId))
    .innerJoin(districts, eq(districts.id, businesses.districtId))
    .innerJoin(categories, eq(categories.id, businesses.primaryCategoryId))
    .leftJoin(mediaAssets, and(eq(mediaAssets.id, businesses.logoAssetId), isNull(mediaAssets.deletedAt)))
    .where(and(...conds))
    .orderBy(asc(businesses.displayName))
    .limit(opts.limit ?? 60);
}
