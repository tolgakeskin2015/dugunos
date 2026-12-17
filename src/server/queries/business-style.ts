import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { GELINLIK_SLUGS } from "@/lib/styles";

/** İşletme gelinlik kategorisinde mi (ana kategori veya ek kategori)? */
export async function isBridalBusiness(businessId: string) {
  const [r] = await db.execute<{ ok: boolean }>(sql`
    select exists (
      select 1 from categories k
      where k.slug in ${GELINLIK_SLUGS}
        and (k.id = (select primary_category_id from businesses where id = ${businessId})
             or exists (select 1 from business_categories bc where bc.business_id = ${businessId} and bc.category_id = k.id))
    ) as ok`);
  return Boolean(r?.ok);
}
