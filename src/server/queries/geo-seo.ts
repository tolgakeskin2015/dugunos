import "server-only";
import { cache } from "react";
import { and, asc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { cities, districts, seoTexts } from "@/db/schema";
import { MIN_INDEXABLE_FIRMS, REHBERLI_HIZMETLER } from "@/lib/seo-geo";
import { isDemoEnv } from "@/lib/env";
import { getSiteContent } from "./public";
import type { PriceRow } from "@/lib/price-stats";

export const getGeoSeoSettings = cache(async () => {
  const v = await getSiteContent<{ minFirms?: number } | undefined>("seo.geo");
  // Üçten az uygun ve aktif firmalı listeleme sayfası hiçbir ayarla indekslenmez
  return { minFirms: Math.max(MIN_INDEXABLE_FIRMS, Number(v?.minFirms ?? MIN_INDEXABLE_FIRMS) || MIN_INDEXABLE_FIRMS) };
});

export const getSeoText = cache(async (path: string) => {
  const [t] = await db.select().from(seoTexts).where(eq(seoTexts.path, path)).limit(1);
  return t && (t.intro.trim() || t.title || t.metaDescription) ? t : null;
});

const demoFilter = isDemoEnv ? sql`` : sql` and b.is_demo = false`;

function areaFilter(cityId: number, districtId?: number) {
  return districtId
    ? sql`(b.district_id = ${districtId} or exists (select 1 from service_areas sa where sa.business_id = b.id and sa.city_id = ${cityId} and (sa.district_id is null or sa.district_id = ${districtId})))`
    : sql`(b.city_id = ${cityId} or exists (select 1 from service_areas sa where sa.business_id = b.id and sa.city_id = ${cityId}))`;
}

/** Bölgedeki doğrulanmış işletme sayısı, ana kategoriye göre (alt kategoriler ana kategoriye toplanır). */
export async function firmCountsByParentCategory(cityId: number, districtId?: number) {
  const rows = await db.execute<{ pid: string; n: number }>(sql`
    select coalesce(k.parent_id, k.id) as pid, count(distinct b.id)::int as n
    from businesses b
    join lateral (select b.primary_category_id as cid union select bc.category_id from business_categories bc where bc.business_id = b.id) x on true
    join categories k on k.id = x.cid
    where b.status = 'approved'${demoFilter} and ${areaFilter(cityId, districtId)}
    group by 1`);
  return new Map([...rows].map((r) => [r.pid, Number(r.n)]));
}

/** Bölgedeki toplam doğrulanmış işletme. */
export async function firmTotal(cityId: number, districtId?: number) {
  const [r] = await db.execute<{ n: number }>(sql`select count(*)::int as n from businesses b where b.status = 'approved'${demoFilter} and ${areaFilter(cityId, districtId)}`);
  return Number(r?.n ?? 0);
}

/** İl içindeki ilçelerin merkez adresli işletme sayıları. */
export async function firmCountsByDistrict(cityId: number) {
  const rows = await db.execute<{ id: number; n: number }>(sql`
    select b.district_id as id, count(*)::int as n from businesses b
    where b.status = 'approved'${demoFilter} and b.city_id = ${cityId} group by 1`);
  return new Map([...rows].map((r) => [Number(r.id), Number(r.n)]));
}

export async function getCityDistricts(cityId: number) {
  return db
    .select({ id: districts.id, name: districts.name, slug: districts.slug, seoEnabled: districts.seoEnabled })
    .from(districts)
    .where(and(eq(districts.cityId, cityId), eq(districts.isActive, true)))
    .orderBy(asc(districts.name));
}

/** Aynı bölgedeki komşu iller (bağlantı için). */
export async function getRegionCities(region: string | null, exceptId: number) {
  if (!region) return [];
  return db
    .select({ name: cities.name, slug: cities.slug })
    .from(cities)
    .where(and(eq(cities.region, region), eq(cities.isActive, true), sql`${cities.id} <> ${exceptId}`))
    .orderBy(asc(cities.name));
}

/**
 * Site haritası için bir ildeki indekslenebilir kategori sayfaları (il+kategori ve ilçe+kategori).
 * Sayfalardaki isGeoIndexable kuralıyla aynı: bölge açık VE (işletme >= eşik VEYA yerel metin).
 * Not: "tüm ile hizmet" veren hizmet bölgeleri ilçe sayfalarında listelenir ama haritaya yalnızca açık ilçe eşleşmesiyle girer.
 */
export async function indexableCategoryPaths(city: { id: number; slug: string }, minFirms: number) {
  const rows = await db.execute<{ district_id: number | null; slug: string; n: number }>(sql`
    with biz as (
      select b.id, b.district_id from businesses b where b.status = 'approved'${demoFilter} and b.city_id = ${city.id}
      union
      select b.id, sa.district_id from businesses b join service_areas sa on sa.business_id = b.id
      where b.status = 'approved'${demoFilter} and sa.city_id = ${city.id}
    ),
    cats as (
      select distinct b.id as bid, x.cid from businesses b
      join lateral (select b.primary_category_id as cid union select bc.category_id from business_categories bc where bc.business_id = b.id) x on true
      where b.id in (select id from biz)
    ),
    roll as (
      select c.bid, k.slug from cats c join categories k on k.id = c.cid where k.is_active
      union
      select c.bid, p.slug from cats c join categories k on k.id = c.cid join categories p on p.id = k.parent_id where p.is_active and k.is_active
    )
    select null::int as district_id, slug, count(distinct bid)::int as n from roll group by slug
    union all
    select z.district_id, r.slug, count(distinct r.bid)::int from roll r join biz z on z.id = r.bid where z.district_id is not null group by 1, 2`);
  const dists = await db.select({ id: districts.id, slug: districts.slug, seoEnabled: districts.seoEnabled }).from(districts).where(eq(districts.cityId, city.id));
  const dmap = new Map(dists.map((d) => [d.id, d]));
  const out = new Set<string>([`${city.slug}/dugun-adetleri`]);
  const acik = await db.execute<{ slug: string }>(sql`select slug from categories where is_active`);
  const aktif = new Set([...acik].map((r) => r.slug));
  for (const h of REHBERLI_HIZMETLER) if (aktif.has(h)) out.add(`${city.slug}/${h}`);
  for (const r of rows) {
    if (Number(r.n) < minFirms) continue;
    if (r.district_id == null) out.add(`${city.slug}/${r.slug}`);
    else {
      const d = dmap.get(Number(r.district_id));
      if (d?.seoEnabled) out.add(`${city.slug}/${d.slug}/${r.slug}`);
    }
  }
  // Yerel metin tek başına indeksleme sebebi değildir: firma sayısı eşiğin altındaysa sayfa noindex kalır ve haritaya girmez.
  return [...out];
}

/**
 * Bölge + kategori için işletmelerin kendi girdiği başlangıç fiyatları (kuruş).
 * Kaynaklar: işletme profilindeki "başlayan fiyat" ve yayındaki hizmet/paket taban fiyatları. Teklif usulü hizmetler hariç.
 */
export async function priceRows(categoryIds: string[], cityId: number, districtId?: number): Promise<PriceRow[]> {
  if (!categoryIds.length) return [];
  const ids = sql.join(categoryIds.map((c) => sql`${c}::uuid`), sql`, `);
  const rows = await db.execute<{ business_id: string; amount: number; unit: string }>(sql`
    select b.id as business_id, b.price_from::bigint as amount, b.price_unit as unit
    from businesses b
    where b.status = 'approved'${demoFilter} and ${areaFilter(cityId, districtId)}
      and b.price_from is not null and b.price_unit is not null
      and (b.primary_category_id in (${ids}) or exists (select 1 from business_categories bc where bc.business_id = b.id and bc.category_id in (${ids})))
    union all
    select b.id, sv.base_price::bigint,
      case sv.pricing_model when 'per_person' then 'kisi' when 'fixed' then 'paket' when 'per_hour' then 'saat' end
    from services sv join businesses b on b.id = sv.business_id
    where sv.status = 'active' and sv.base_price is not null and sv.pricing_model in ('per_person', 'fixed', 'per_hour')
      and sv.category_id in (${ids})
      and b.status = 'approved'${demoFilter} and ${areaFilter(cityId, districtId)}`);
  return [...rows].map((r) => ({ businessId: String(r.business_id), amount: Number(r.amount), unit: String(r.unit) }));
}

/** "il-slug/ilce-slug" → ilçe adı (düğün istatistikleri sayfası). */
export async function getCityDistrictNames(): Promise<Map<string, string>> {
  const rows = await db.select({ il: cities.slug, slug: districts.slug, name: districts.name }).from(districts).innerJoin(cities, eq(cities.id, districts.cityId));
  return new Map(rows.map((r) => [`${r.il}/${r.slug}`, r.name]));
}
