import { ACADEMY } from "@/content/akademi";
import type { MetadataRoute } from "next";
import { and, asc, eq, ne, sql } from "drizzle-orm";
import { MIN_INDEXABLE_FIRMS } from "@/lib/seo-geo";
import { listLiveDeals } from "@/server/queries/deals";
import { db } from "@/db";
import { LEGAL_TEXTS } from "@/content/yasal";
import { LEGAL_VERSION } from "@/lib/legal";
import { businesses, cities, contentPages, couples, districts, realWeddings } from "@/db/schema";
import { env } from "@/lib/env";
import { getGeoSeoSettings, indexableCategoryPaths } from "@/server/queries/geo-seo";
import { AUDIENCES, TOPICS } from "@/content/rehber/types";
// Yazıların tamamı değil, hafif liste (scripts/rehber-harita.ts): metinler Worker paketine ikinci kez girmesin
import GUIDE_MAP from "@/content/rehber-harita.json";
import { TOOLS } from "@/content/araclar";
import { KATEGORI_MODELLERI } from "@/content/modeller";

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
    const [cats, firms, pages, openCities, openDistricts, stories, deals] = await Promise.all([
      // Yalnızca en az 3 gerçek onaylı firması olan (alt kategorileri dahil) kategori sayfaları: noindex sayfalar haritaya girmez
      db.execute<{ slug: string }>(sql`
        select c.slug from categories c
        where c.is_active and (
          select count(distinct b.id) from businesses b
          where b.status = 'approved' and not b.is_demo and (
            b.primary_category_id in (select k.id from categories k where k.id = c.id or k.parent_id = c.id)
            or exists (select 1 from business_categories bc where bc.business_id = b.id and bc.category_id in (select k.id from categories k where k.id = c.id or k.parent_id = c.id))
          )
        ) >= ${MIN_INDEXABLE_FIRMS}`),
      db.select({ slug: businesses.slug, updatedAt: businesses.updatedAt }).from(businesses).where(and(eq(businesses.status, "approved"), eq(businesses.isDemo, false))),
      db.select({ slug: contentPages.slug, section: contentPages.section, updatedAt: contentPages.updatedAt }).from(contentPages).where(and(eq(contentPages.isPublished, true), ne(contentPages.section, "yasal"))),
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
      listLiveDeals({ limit: 1 }),
    ]);
    // Boşken noindex olan sayfalar (kampanyalar, gerçek düğünler) yalnızca içerik varsa eklenir
    const staticPages = ["", "/kategoriler", "/ciftler-icin", "/isletmeler-icin", "/cozumler", "/paketler", ...(deals.length ? ["/kampanyalar"] : []), ...(stories.length ? ["/gercek-dugunler"] : []), "/dugun-planla", "/dugun-istatistikleri", "/stil-testi", "/akademi", "/iletisim"];
    return [
      ...staticPages.map((p) => ({ url: `${base}${p}` })),
      { url: `${base}/araclar` },
      ...TOOLS.map((t) => ({ url: `${base}/araclar/${t.slug}` })),
      { url: `${base}/rehber`, lastModified: new Date(GUIDE_MAP.map(([, updated]) => updated).sort().at(-1)!) },
      ...[...Object.keys(AUDIENCES), ...Object.keys(TOPICS)].map((a) => ({ url: `${base}/rehber/${a}` })),
      ...GUIDE_MAP.map(([slug, updated, image]) => ({ url: `${base}/rehber/${slug}`, lastModified: new Date(updated), images: [`${base}${image}`] })),
      ...ACADEMY.map((a) => ({ url: `${base}/akademi/${a.slug}`, lastModified: new Date(a.updated), images: [`${base}${a.image}`] })),
      ...cats.map((c) => ({ url: `${base}/kategori/${c.slug}` })),
      // Model ve tür rehberleri (kalıcı içerik); tek tek model sayfaları firma sayısına bağlı olduğundan haritaya girmez
      ...KATEGORI_MODELLERI.map((k) => ({ url: `${base}/stil/${k.kategori}` })),
      ...firms.map((f) => ({ url: `${base}/firma/${f.slug}`, lastModified: f.updatedAt ?? undefined })),
      ...pages.map((p) => ({ url: `${base}/${p.section}/${p.slug}`, lastModified: p.updatedAt ?? undefined })),
      { url: `${base}/yasal` },
      ...LEGAL_TEXTS.map((t) => ({ url: `${base}/yasal/${t.slug}`, lastModified: new Date(LEGAL_VERSION) })),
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
