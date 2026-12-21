import "server-only";
import { and, asc, desc, eq, gte, inArray, lte } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { todayISO } from "@/lib/dates";
import { isDemoEnv } from "@/lib/env";

const liveConds = (today: string) => [
  eq(s.businessDeals.status, "active"),
  lte(s.businessDeals.validFrom, today),
  gte(s.businessDeals.validUntil, today),
  eq(s.businesses.status, "approved"),
  isDemoEnv ? undefined : eq(s.businessDeals.isDemo, false),
  isDemoEnv ? undefined : eq(s.businesses.isDemo, false),
];

/** Yayındaki kampanyalar: onaylı işletme, tarih aralığı içinde, aktif. Yakında bitenler önce. */
export async function listLiveDeals(f: { cityId?: number; categoryId?: string; categoryIds?: string[]; limit?: number } = {}) {
  const today = todayISO();
  return db
    .select({
      deal: s.businessDeals,
      businessName: s.businesses.displayName,
      businessSlug: s.businesses.slug,
      businessIsDemo: s.businesses.isDemo,
      city: s.cities.name,
      district: s.districts.name,
      category: s.categories.name,
    })
    .from(s.businessDeals)
    .innerJoin(s.businesses, eq(s.businesses.id, s.businessDeals.businessId))
    .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
    .innerJoin(s.districts, eq(s.districts.id, s.businesses.districtId))
    .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
    .where(and(...liveConds(today), f.cityId ? eq(s.businesses.cityId, f.cityId) : undefined, f.categoryId ? eq(s.businesses.primaryCategoryId, f.categoryId) : undefined, f.categoryIds?.length ? inArray(s.businesses.primaryCategoryId, f.categoryIds) : undefined))
    .orderBy(asc(s.businessDeals.validUntil), desc(s.businessDeals.createdAt))
    .limit(f.limit ?? 60);
}

export async function liveDealsForBusiness(businessId: string) {
  const today = todayISO();
  return db
    .select({ deal: s.businessDeals })
    .from(s.businessDeals)
    .innerJoin(s.businesses, eq(s.businesses.id, s.businessDeals.businessId))
    .where(and(eq(s.businessDeals.businessId, businessId), ...liveConds(today)))
    .orderBy(asc(s.businessDeals.validUntil))
    .then((r) => r.map((x) => x.deal));
}

export async function listOwnDeals(businessId: string) {
  return db.select().from(s.businessDeals).where(eq(s.businessDeals.businessId, businessId)).orderBy(desc(s.businessDeals.createdAt));
}
