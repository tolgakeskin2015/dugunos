import "server-only";
import { cache } from "react";
import { sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { DIRECTORY_PAGE } from "@/lib/directory";

export type DirectoryFirm = {
  slug: string;
  name: string;
  address: string | null;
  phone: string | null;
  website: string | null;
  email: string | null;
  categoryId: string;
  category: string;
  categorySlug: string;
  parentId: string | null;
  city: string;
  citySlug: string;
  district: string;
  districtSlug: string;
};

/** Yayındaki kayıt: kaldırılmamış ve onaylı bir üye firmaya bağlanmamış. */
const listed = sql`f.status = 'listed' and (f.business_id is null or not exists (select 1 from businesses b where b.id = f.business_id and b.status = 'approved'))`;
const from = sql`from directory_firms f join categories k on k.id = f.category_id and k.is_active join cities c on c.id = f.city_id join districts d on d.id = f.district_id`;
const columns = sql`f.slug, f.name, f.address, f.phone, f.website, f.email, f.category_id as "categoryId", k.name as category, k.slug as "categorySlug", k.parent_id as "parentId", c.name as city, c.slug as "citySlug", d.name as district, d.slug as "districtSlug"`;

export type DirectoryFilter = { categoryIds?: string[]; cityId?: number; districtId?: number; q?: string };

function where(o: DirectoryFilter): SQL {
  const conds = [listed];
  if (o.categoryIds?.length) conds.push(sql`f.category_id in (${sql.join(o.categoryIds.map((i) => sql`${i}::uuid`), sql`, `)})`);
  if (o.cityId) conds.push(sql`f.city_id = ${o.cityId}`);
  if (o.districtId) conds.push(sql`f.district_id = ${o.districtId}`);
  if (o.q) conds.push(sql`f.name ilike ${`%${o.q.replace(/[%_\\]/g, "\\$&")}%`}`);
  return sql.join(conds, sql` and `);
}

/** Bilgisi dolu olan önce gelir; ücretli sıralama yoktur. */
export async function listDirectory(o: DirectoryFilter & { page?: number; limit?: number }): Promise<DirectoryFirm[]> {
  const limit = o.limit ?? DIRECTORY_PAGE;
  return [...(await db.execute<DirectoryFirm>(sql`select ${columns} ${from} where ${where(o)} order by f.score desc, f.key limit ${limit} offset ${((o.page ?? 1) - 1) * limit}`))];
}

export async function countDirectory(o: DirectoryFilter): Promise<number> {
  const [r] = await db.execute<{ n: number }>(sql`select count(*)::int as n from directory_firms f where ${where(o)}`);
  return Number(r?.n ?? 0);
}

/** Aynı istekte sayfa başlığı ve gövde aynı sayıyı kullanır. */
export const countDirectoryIn = cache((idsKey: string, cityId?: number, districtId?: number) => countDirectory({ categoryIds: idsKey.split(",").filter(Boolean), cityId, districtId }));

/** Ana kategoriye toplanmış sayılar (il ve ilçe sayfaları). */
export async function directoryCountsByParent(cityId: number, districtId?: number) {
  const rows = await db.execute<{ pid: string; n: number }>(sql`
    select coalesce(k.parent_id, k.id) as pid, count(*)::int as n from directory_firms f join categories k on k.id = f.category_id and k.is_active
    where ${where({ cityId, districtId })} group by 1`);
  return new Map([...rows].map((r) => [r.pid, Number(r.n)]));
}

/** Kategoride en çok kaydı olan iller (Türkiye geneli kategori sayfası). */
export async function directoryCountsByCity(categoryIds: string[]) {
  return [...(await db.execute<{ name: string; slug: string; n: number }>(sql`
    select c.name, c.slug, x.n from (select f.city_id, count(*)::int as n from directory_firms f where ${where({ categoryIds })} group by 1) x
    join cities c on c.id = x.city_id where c.is_active order by c.name`))].map((r) => ({ ...r, n: Number(r.n) }));
}

export const getDirectoryFirm = cache(async (slug: string): Promise<(DirectoryFirm & { id: string; cityId: number; districtId: number; image: string | null }) | null> => {
  const [r] = await db.execute<DirectoryFirm & { id: string; cityId: number; districtId: number; image: string | null }>(sql`
    select f.id, f.city_id as "cityId", f.district_id as "districtId", ${columns}, coalesce(k.image_url, p.image_url) as image
    ${from} left join categories p on p.id = k.parent_id where f.slug = ${slug} and ${listed}`);
  return r ?? null;
});
