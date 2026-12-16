import type { MetadataRoute } from "next";
import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { businesses, categories, cities, contentPages, couples, districts, realWeddings } from "@/db/schema";
import { env } from "@/lib/env";
import { getGeoSeoSettings, indexableCategoryPaths } from "@/server/queries/geo-seo";

export const dynamic = "force-dynamic";

/** 0: genel sayfalar, firmalar, il ve ilçe ana sayfaları. 1–81: o ilin indekslenebilir kategori sayfaları (plaka kodu). */
const SITEMAP_IDS = Array.from({ length: 82 }, (_, i) => i);

export async function generateSitemaps() {
  return SITEMAP_IDS.map((id) => ({ id }));
}

export default async function sitemap(props: { id: Promise<string> }): Promise<MetadataRoute.Sitemap> {
  const id = Number(await props.id);
  const base = env.APP_URL;
  if (id === 0) {
    const [cats, firms, pages, openCities, openDistricts, stories] = await Promise.all([
      db.select({ slug: categories.slug }).from(categories).where(eq(categories.isActive, true)),
      db.select({ slug: businesses.slug, updatedAt: businesses.updatedAt }).from(businesses).where(and(eq(businesses.status, "approved"), eq(businesses.isDemo, false))),
      db.select({ slug: contentPages.slug, section: contentPages.section, updatedAt: contentPages.updatedAt }).from(contentPages).where(eq(contentPages.isPublished, true)),
      db.select({ slug: cities.slug }).from(cities).where(and(eq(cities.isActive, true), eq(cities.seoEnabled, true))).orderBy(asc(cities.id)),
      db
        .select({ city: cities.slug, slug: districts.slug })
        .from(districts)
        .innerJoin(cities, eq(cities.id, districts.cityId))
        .where(and(eq(cities.isActive, true), eq(cities.seoEnabled, true), eq(districts.isActive, true), eq(districts.seoEnabled, true)))
        .orderBy(asc(cities.id), asc(districts.name)),
      db
        .select({ slug: realWeddings.slug, updatedAt: realWeddings.updatedAt })
        .from(realWeddings)
        .innerJoin(couples, eq(couples.id, realWeddings.coupleId))
        .where(and(eq(realWeddings.status, "published"), eq(couples.isDemo, false))),
    ]);
    const staticPages = ["", "/kategoriler", "/ciftler-icin", "/isletmeler-icin", "/cozumler", "/paketler", "/kampanyalar", "/gercek-dugunler", "/stil-testi", "/akademi"];
    return [
      ...staticPages.map((p) => ({ url: `${base}${p}` })),
      ...cats.map((c) => ({ url: `${base}/kategori/${c.slug}` })),
      ...firms.map((f) => ({ url: `${base}/firma/${f.slug}`, lastModified: f.updatedAt ?? undefined })),
      ...pages.map((p) => ({ url: `${base}/${p.section}/${p.slug}`, lastModified: p.updatedAt ?? undefined })),
      ...stories.map((r) => ({ url: `${base}/gercek-dugunler/${r.slug}`, lastModified: r.updatedAt })),
      ...openCities.map((c) => ({ url: `${base}/${c.slug}` })),
      ...openDistricts.map((d) => ({ url: `${base}/${d.city}/${d.slug}` })),
    ];
  }
  const [city] = await db.select().from(cities).where(eq(cities.id, id)).limit(1);
  if (!city || !city.isActive || !city.seoEnabled) return [];
  const { minFirms } = await getGeoSeoSettings();
  const paths = await indexableCategoryPaths(city, minFirms);
  return paths.map((p) => ({ url: `${base}/${p}` }));
}
