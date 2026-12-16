import type { MetadataRoute } from "next";
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { businesses, categories, cities, contentPages } from "@/db/schema";
import { env } from "@/lib/env";

export const dynamic = "force-dynamic";

/** Yalnızca içeriği olan sayfalar listelenir (boş il/kategori sayfaları dışarıda bırakılır). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = env.APP_URL;
  const [cats, firms, pages, geo] = await Promise.all([
    db.select({ slug: categories.slug }).from(categories).where(eq(categories.isActive, true)),
    db.select({ slug: businesses.slug, updatedAt: businesses.updatedAt }).from(businesses).where(and(eq(businesses.status, "approved"), eq(businesses.isDemo, false))),
    db.select({ slug: contentPages.slug, section: contentPages.section, updatedAt: contentPages.updatedAt }).from(contentPages).where(eq(contentPages.isPublished, true)),
    db.execute<{ city: string; cat: string }>(sql`
      select distinct c.slug as city, k.slug as cat
      from businesses b join cities c on c.id = b.city_id join categories k on k.id = b.primary_category_id
      where b.status = 'approved' and b.is_demo = false and c.seo_enabled = true`),
  ]);
  const staticPages = ["", "/kategoriler", "/ciftler-icin", "/isletmeler-icin", "/cozumler", "/paketler", "/akademi"];
  return [
    ...staticPages.map((p) => ({ url: `${base}${p}` })),
    ...cats.map((c) => ({ url: `${base}/kategori/${c.slug}` })),
    ...firms.map((f) => ({ url: `${base}/firma/${f.slug}`, lastModified: f.updatedAt ?? undefined })),
    ...pages.map((p) => ({ url: `${base}/${p.section}/${p.slug}`, lastModified: p.updatedAt ?? undefined })),
    ...[...geo].map((g) => ({ url: `${base}/${g.city}/${g.cat}` })),
  ];
}
