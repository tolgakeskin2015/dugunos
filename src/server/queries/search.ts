import "server-only";
import { sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { isDemoEnv } from "@/lib/env";
import type { SearchFilters } from "@/lib/search";
import { firmImageSql } from "./firm-photo";

export const PAGE_SIZE = 24;

export type SearchResult = {
  id: string;
  slug: string;
  displayName: string;
  description: string | null;
  isDemo: boolean;
  /** Firma daveti ödülü sürüyor (yalnızca etiket; sıralamaya girmez) */
  featured: boolean;
  cityName: string;
  districtName: string;
  categoryName: string;
  /** Logo, yoksa firmanın kendi fotoğrafı */
  thumbId: string | null;
  rating: number | null;
  reviewCount: number;
  priceFrom: number | null;
  priceUnit: string | null;
  capacity: number | null;
  /** İşletmenin takvim verisi (kaynak) var mı: varsa müsaitlik gerçek takvime göre hesaplanır */
  hasCalendar: boolean;
  responseHours: number | null;
  styleTags: string[];
};

/** Gün aralığı (Türkiye saati) */
function dayRange(iso: string) {
  return sql`tstzrange(${`${iso}T00:00:00+03:00`}::timestamptz, ${`${iso}T23:59:59+03:00`}::timestamptz, '[]')`;
}

/**
 * Bir işletmenin verilen günde müsait sayılma koşulları (b = businesses takma adı). Aramadaki tarih filtresi ve
 * firma profilindeki "tarih sorgula" aynı kuralı kullanır:
 * - işletme genelinde kapalı gün yok;
 * - kaynak seçilmeden kesinleşmiş rezervasyonlar eşzamanlı hizmet sınırını (parallelBookings) doldurmamış;
 * - takvim kaynağı (salon, araç…) varsa en az biri o gün boş ve (kişi sayısı verildiyse) yeterli kapasitede.
 */
function availabilityConds(day: SQL, misafir: number | null, hasCalendar: SQL): SQL[] {
  return [
    sql`not exists (select 1 from availability a where a.business_id = b.id and a.kind = 'blocked' and a.resource_id is null and tstzrange(a.starts_at, a.ends_at) && ${day})`,
    sql`(select count(*) from reservations rs0 where rs0.business_id = b.id and rs0.resource_id is null
      and rs0.status in ('awaiting_deposit','confirmed','disputed') and tstzrange(rs0.starts_at, rs0.ends_at) && ${day})
      < (case when (b.settings ->> 'parallelBookings') ~ '^[0-9]{1,2}$' then (b.settings ->> 'parallelBookings')::int else 1 end)`,
    sql`(not ${hasCalendar} or exists (
      select 1 from bookable_resources r where r.business_id = b.id and r.is_active
        and not exists (select 1 from reservations rs where rs.resource_id = r.id and rs.status not in ('cancelled','completed') and tstzrange(rs.starts_at, rs.ends_at) && ${day})
        and not exists (select 1 from availability a2 where a2.resource_id = r.id and a2.kind = 'blocked' and tstzrange(a2.starts_at, a2.ends_at) && ${day})
        and (${misafir}::int is null or r.capacity is null or r.capacity >= ${misafir}::int)))`,
  ];
}

/** Firma profilindeki tarih sorgusu: yalnızca "müsait görünüyor / dolu" bilgisi döner, rezervasyon ayrıntısı açılmaz. */
export async function businessAvailableOn(businessId: string, iso: string): Promise<boolean> {
  const hasCal = sql`exists (select 1 from bookable_resources r0 where r0.business_id = b.id and r0.is_active)`;
  const rows = await db.execute<{ ok: boolean }>(sql`select (${sql.join(availabilityConds(dayRange(iso), null, hasCal), sql` and `)}) as ok from businesses b where b.id = ${businessId}`);
  return Boolean((rows as unknown as { ok: boolean }[])[0]?.ok);
}

/**
 * Gelişmiş arama. Tüm sayılar gerçek veriden gelir:
 * - Müsaitlik: işletmenin kapalı günleri ve kaynaklarının (salon, araç…) rezervasyonları.
 * - Kapasite: kaynakların en büyüğü, yoksa işletmenin beyanı.
 * - Puan: yalnızca yayınlanmış doğrulanmış değerlendirmeler.
 * - Yanıt süresi: son 180 gündeki en az 3 teklifin medyanı.
 */
export async function searchBusinesses(f: SearchFilters, ctx: { categoryIds?: string[]; cityId?: number; anyStyles?: string[] }) {
  const conds: SQL[] = [sql`b.status = 'approved'`];
  if (!isDemoEnv) conds.push(sql`b.is_demo = false`);
  if (ctx.cityId && f.ilce)
    conds.push(sql`(b.district_id = ${f.ilce} or exists (select 1 from service_areas sa where sa.business_id = b.id and sa.city_id = ${ctx.cityId} and (sa.district_id is null or sa.district_id = ${f.ilce})))`);
  else if (ctx.cityId) conds.push(sql`(b.city_id = ${ctx.cityId} or exists (select 1 from service_areas sa where sa.business_id = b.id and sa.city_id = ${ctx.cityId}))`);
  if (ctx.categoryIds?.length) {
    const ids = sql.join(ctx.categoryIds.map((i) => sql`${i}::uuid`), sql`, `);
    conds.push(sql`(b.primary_category_id in (${ids}) or exists (select 1 from business_categories bc where bc.business_id = b.id and bc.category_id in (${ids})))`);
  }
  if (f.q) conds.push(sql`b.display_name ilike ${`%${f.q.replace(/[%_\\]/g, "\\$&")}%`}`);
  if (f.stil) conds.push(sql`b.style_tags @> ${JSON.stringify([f.stil])}::jsonb`);
  if (ctx.anyStyles?.length) conds.push(sql`exists (select 1 from jsonb_array_elements_text(b.style_tags) st where st in ${ctx.anyStyles})`);
  for (const g of ["yaka", "etek", "kol", "tarz"] as const) {
    const v = f[g];
    if (v) conds.push(sql`coalesce(b.attributes -> ${g}, '[]'::jsonb) @> ${JSON.stringify([v])}::jsonb`);
  }
  if (f.fiyat) conds.push(sql`b.price_from is not null and b.price_from <= ${f.fiyat}`);
  if (f.misafir) conds.push(sql`x.capacity is not null and x.capacity >= ${f.misafir}`);
  if (f.puan) conds.push(sql`x.rating is not null and x.rating >= ${f.puan}`);
  if (f.tarih) conds.push(...availabilityConds(dayRange(f.tarih), f.misafir ?? null, sql`x.has_calendar`));
  const order =
    f.sirala === "puan"
      ? sql`x.rating desc nulls last, x.review_count desc, b.display_name`
      : f.sirala === "fiyat"
        ? sql`b.price_from asc nulls last, b.display_name`
        : f.sirala === "yeni"
          ? sql`b.verified_at desc nulls last`
          : // Önerilen: güven sinyalleri (puan × yorum sayısı, yanıt hızı), sonra profil doluluğu; ücretli öne çıkarma YOK
            sql`(coalesce(x.rating, 0) * ln(2 + x.review_count)) desc, x.response_hours asc nulls last, (b.price_from is not null)::int + (b.description is not null)::int + (b.logo_asset_id is not null)::int desc, b.display_name`;
  const where = sql.join(conds, sql` and `);
  const base = sql`
    from businesses b
    join cities c on c.id = b.city_id
    join districts d on d.id = b.district_id
    join categories k on k.id = b.primary_category_id
    left join media_assets m on m.id = b.logo_asset_id and m.deleted_at is null
    cross join lateral (
      select
        (select round(avg(rv.rating)::numeric, 1)::float from reviews rv where rv.business_id = b.id and rv.status = 'published') as rating,
        (select count(*)::int from reviews rv where rv.business_id = b.id and rv.status = 'published') as review_count,
        greatest(b.capacity, (select max(r.capacity) from bookable_resources r where r.business_id = b.id and r.is_active)) as capacity,
        exists (select 1 from bookable_resources r where r.business_id = b.id and r.is_active) as has_calendar,
        (select case when count(*) >= 3 then round(percentile_cont(0.5) within group (order by extract(epoch from (bd.submitted_at - t.notified_at)) / 3600)::numeric, 0)::float end
           from bids bd join tenders t on t.request_id = bd.request_id and t.business_id = bd.business_id
           where bd.business_id = b.id and bd.submitted_at is not null and t.notified_at is not null and bd.submitted_at > now() - interval '180 days') as response_hours
    ) x
    where ${where}`;
  const offset = (f.sayfa - 1) * PAGE_SIZE;
  const [rows, [{ total }]] = await Promise.all([
    db.execute<Record<string, unknown>>(sql`
      select b.id, b.slug, b.display_name, b.description, b.is_demo, coalesce(b.featured_until > now(), false) as featured, c.name as city_name, d.name as district_name, k.name as category_name,
             coalesce(m.id::text, ${firmImageSql(sql`b.id`)}) as thumb_id, x.rating, x.review_count, b.price_from, b.price_unit, x.capacity, x.has_calendar, x.response_hours, b.style_tags
      ${base} order by ${order} limit ${PAGE_SIZE} offset ${offset}`),
    db.execute<{ total: number }>(sql`select count(*)::int as total ${base}`),
  ]);
  const items: SearchResult[] = [...rows].map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    displayName: String(r.display_name),
    description: (r.description as string) ?? null,
    isDemo: Boolean(r.is_demo),
    featured: Boolean(r.featured),
    cityName: String(r.city_name),
    districtName: String(r.district_name),
    categoryName: String(r.category_name),
    thumbId: (r.thumb_id as string) ?? null,
    rating: r.rating === null ? null : Number(r.rating),
    reviewCount: Number(r.review_count ?? 0),
    priceFrom: r.price_from === null ? null : Number(r.price_from),
    priceUnit: (r.price_unit as string) ?? null,
    capacity: r.capacity === null ? null : Number(r.capacity),
    hasCalendar: Boolean(r.has_calendar),
    responseHours: r.response_hours === null ? null : Number(r.response_hours),
    styleTags: Array.isArray(r.style_tags) ? (r.style_tags as string[]) : [],
  }));
  return { items, total: Number(total) };
}

/** Firma profilinde gösterilecek gerçek yanıt süresi (en az 3 teklif varsa). */
export async function businessResponseHours(businessId: string) {
  const [r] = await db.execute<{ h: number | null }>(sql`
    select case when count(*) >= 3 then round(percentile_cont(0.5) within group (order by extract(epoch from (bd.submitted_at - t.notified_at)) / 3600)::numeric, 0)::float end as h
    from bids bd join tenders t on t.request_id = bd.request_id and t.business_id = bd.business_id
    where bd.business_id = ${businessId} and bd.submitted_at is not null and t.notified_at is not null and bd.submitted_at > now() - interval '180 days'`);
  return r?.h === null || r?.h === undefined ? null : Number(r.h);
}

/** Karşılaştırma tablosu: seçilen işletmelerin gerçek verileri ve (varsa) düğün tarihindeki takvim durumu. */
export async function compareBusinesses(ids: string[], date?: string | null) {
  if (!ids.length) return [];
  const idList = sql.join(ids.map((i) => sql`${i}::uuid`), sql`, `);
  const day = date ? dayRange(date) : null;
  const rows = await db.execute<Record<string, unknown>>(sql`
    select b.id, b.slug, b.display_name, b.is_demo, coalesce((select m.id::text from media_assets m where m.id = b.logo_asset_id and m.deleted_at is null), ${firmImageSql(sql`b.id`)}) as thumb_id, b.price_from, b.price_unit, c.name as city_name, k.name as category_name, b.verified_at,
      (select round(avg(rv.rating)::numeric, 1)::float from reviews rv where rv.business_id = b.id and rv.status = 'published') as rating,
      (select count(*)::int from reviews rv where rv.business_id = b.id and rv.status = 'published') as review_count,
      (select round(100.0 * count(*) filter (where rv.recommend) / nullif(count(*) filter (where rv.recommend is not null), 0))::int from reviews rv where rv.business_id = b.id and rv.status = 'published') as recommend_pct,
      greatest(b.capacity, (select max(r.capacity) from bookable_resources r where r.business_id = b.id and r.is_active)) as capacity,
      exists (select 1 from bookable_resources r where r.business_id = b.id and r.is_active) as has_calendar,
      ${day
        ? sql`(exists (select 1 from bookable_resources r where r.business_id = b.id and r.is_active
              and not exists (select 1 from reservations rs where rs.resource_id = r.id and rs.status not in ('cancelled','completed') and tstzrange(rs.starts_at, rs.ends_at) && ${day})
              and not exists (select 1 from availability a2 where a2.resource_id = r.id and a2.kind = 'blocked' and tstzrange(a2.starts_at, a2.ends_at) && ${day}))
             and not exists (select 1 from availability a where a.business_id = b.id and a.kind = 'blocked' and a.resource_id is null and tstzrange(a.starts_at, a.ends_at) && ${day}))`
        : sql`null`} as free_on_date
    from businesses b join cities c on c.id = b.city_id join categories k on k.id = b.primary_category_id
    where b.id in (${idList}) and b.status = 'approved'`);
  const hours = await Promise.all(ids.map((id) => businessResponseHours(id)));
  const hmap = new Map(ids.map((id, i) => [id, hours[i]]));
  return [...rows].map((r) => ({
    id: String(r.id),
    slug: String(r.slug),
    name: String(r.display_name),
    thumbId: (r.thumb_id as string) ?? null,
    isDemo: Boolean(r.is_demo),
    city: String(r.city_name),
    category: String(r.category_name),
    rating: r.rating === null ? null : Number(r.rating),
    reviewCount: Number(r.review_count ?? 0),
    recommendPct: r.recommend_pct === null ? null : Number(r.recommend_pct),
    priceFrom: r.price_from === null ? null : Number(r.price_from),
    priceUnit: (r.price_unit as string) ?? null,
    capacity: r.capacity === null ? null : Number(r.capacity),
    hasCalendar: Boolean(r.has_calendar),
    freeOnDate: r.free_on_date === null ? null : Boolean(r.free_on_date),
    responseHours: hmap.get(String(r.id)) ?? null,
  }));
}
