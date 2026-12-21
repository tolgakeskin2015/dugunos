import "server-only";
import { cache } from "react";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { isDemoEnv } from "@/lib/env";
import type { PriceRow } from "@/lib/price-stats";
import { maskAuthor } from "@/lib/reviews";

const demoFilter = isDemoEnv ? sql`` : sql` and b.is_demo = false`;
const idList = (ids: string[]) => sql.join(ids.map((c) => sql`${c}::uuid`), sql`, `);
const inCategories = (ids: string[]) =>
  sql`(b.primary_category_id in (${idList(ids)}) or exists (select 1 from business_categories bc where bc.business_id = b.id and bc.category_id in (${idList(ids)})))`;

/**
 * Kategorideki onaylı işletmelerin profilinde işaretlediği model nitelikleri ve tarzlar.
 * Anahtar "etek:balik" ya da "stil:bohem"; değer o seçeneği sunan farklı işletme sayısı.
 * "En çok sunulan modeller" bloğu yalnızca bu gerçek sayılardan kurulur.
 */
export const offeredCounts = cache(async (idsKey: string) => {
  const ids = idsKey.split(",").filter(Boolean);
  const out = { total: 0, counts: new Map<string, number>() };
  if (!ids.length) return out;
  const rows = await db.execute<{ k: string; n: number }>(sql`
    with f as (select b.id, b.attributes, b.style_tags from businesses b where b.status = 'approved'${demoFilter} and ${inCategories(ids)})
    select '__total' as k, count(*)::int as n from f
    union all
    select g.key || ':' || v.value as k, count(distinct f.id)::int as n
      from f, jsonb_each(f.attributes) g, jsonb_array_elements_text(case when jsonb_typeof(g.value) = 'array' then g.value else '[]'::jsonb end) v
      group by 1
    union all
    select 'stil:' || st as k, count(distinct f.id)::int as n
      from f, jsonb_array_elements_text(f.style_tags) st
      group by 1`);
  for (const r of rows) {
    if (r.k === "__total") out.total = Number(r.n);
    else out.counts.set(String(r.k), Number(r.n));
  }
  return out;
});

/** Türkiye geneli başlangıç fiyatları (kuruş): işletme profili ve yayındaki hizmetler. Teklif usulü hariç. */
export const nationalPriceRows = cache(async (idsKey: string): Promise<PriceRow[]> => {
  const ids = idsKey.split(",").filter(Boolean);
  if (!ids.length) return [];
  const rows = await db.execute<{ business_id: string; amount: number; unit: string }>(sql`
    select b.id as business_id, b.price_from::bigint as amount, b.price_unit as unit
    from businesses b
    where b.status = 'approved'${demoFilter} and b.price_from is not null and b.price_unit is not null and ${inCategories(ids)}
    union all
    select b.id, sv.base_price::bigint,
      case sv.pricing_model when 'per_person' then 'kisi' when 'fixed' then 'paket' when 'per_hour' then 'saat' end
    from services sv join businesses b on b.id = sv.business_id
    where sv.status = 'active' and sv.base_price is not null and sv.pricing_model in ('per_person', 'fixed', 'per_hour')
      and sv.category_id in (${idList(ids)}) and b.status = 'approved'${demoFilter}`);
  return [...rows].map((r) => ({ businessId: String(r.business_id), amount: Number(r.amount), unit: String(r.unit) }));
});

export type CategoryReview = { id: string; rating: number; title: string | null; body: string | null; author: string; businessName: string; businessSlug: string; publishedAt: Date | null };

/** Kategorideki işletmelere yazılmış, moderasyondan geçmiş son değerlendirmeler (yazar adı maskelenir). */
export const categoryReviews = cache(async (idsKey: string, limit = 3): Promise<CategoryReview[]> => {
  const ids = idsKey.split(",").filter(Boolean);
  if (!ids.length) return [];
  const rows = await db.execute<{ id: string; rating: number; title: string | null; body: string | null; first: string | null; last: string | null; name: string; slug: string; published_at: Date | null }>(sql`
    select r.id, r.rating, r.title, r.body, up.first_name as first, up.last_name as last, b.display_name as name, b.slug, r.published_at
    from reviews r
    join businesses b on b.id = r.business_id
    left join user_profiles up on up.user_id = r.author_user_id
    where r.status = 'published' and b.status = 'approved'${demoFilter} and ${inCategories(ids)} and coalesce(length(r.body), 0) > 0
    order by r.published_at desc nulls last
    limit ${limit}`);
  return [...rows].map((r) => ({
    id: String(r.id),
    rating: Number(r.rating),
    title: r.title,
    body: r.body,
    author: maskAuthor(r.first, r.last),
    businessName: r.name,
    businessSlug: r.slug,
    publishedAt: r.published_at ? new Date(r.published_at) : null,
  }));
});
