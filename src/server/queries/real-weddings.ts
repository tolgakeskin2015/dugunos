import "server-only";
import { and, asc, desc, eq, inArray, isNull } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { isDemoEnv } from "@/lib/env";

/** Çiftin etiketleyebileceği firmalar: kesinleşmiş veya tamamlanmış rezervasyonu olan onaylı işletmeler. */
export async function eligibleVendors(coupleId: string) {
  const rows = await db
    .selectDistinct({ id: s.businesses.id, name: s.businesses.displayName, category: s.categories.name })
    .from(s.reservations)
    .innerJoin(s.businesses, eq(s.businesses.id, s.reservations.businessId))
    .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
    .where(and(eq(s.reservations.coupleId, coupleId), inArray(s.reservations.status, ["confirmed", "completed"]), eq(s.businesses.status, "approved")));
  return rows;
}

export async function getCoupleRealWedding(coupleId: string) {
  const [rw] = await db.select().from(s.realWeddings).where(eq(s.realWeddings.coupleId, coupleId));
  if (!rw) return null;
  const [photos, vendors] = await Promise.all([
    db.select().from(s.realWeddingPhotos).where(eq(s.realWeddingPhotos.realWeddingId, rw.id)).orderBy(asc(s.realWeddingPhotos.sortOrder)),
    db.select({ businessId: s.realWeddingVendors.businessId }).from(s.realWeddingVendors).where(eq(s.realWeddingVendors.realWeddingId, rw.id)),
  ]);
  return { rw, photos, vendorIds: vendors.map((v) => v.businessId) };
}

const notDemo = () => (isDemoEnv ? undefined : eq(s.couples.isDemo, false));

export async function listPublishedRealWeddings(f: { cityId?: number; businessId?: string; limit?: number } = {}) {
  const base = db
    .select({
      id: s.realWeddings.id,
      slug: s.realWeddings.slug,
      title: s.realWeddings.title,
      story: s.realWeddings.story,
      coverMediaId: s.realWeddings.coverMediaId,
      weddingDate: s.realWeddings.weddingDate,
      styleTags: s.realWeddings.styleTags,
      city: s.cities.name,
      isDemo: s.couples.isDemo,
    })
    .from(s.realWeddings)
    .innerJoin(s.couples, eq(s.couples.id, s.realWeddings.coupleId))
    .leftJoin(s.cities, eq(s.cities.id, s.realWeddings.cityId));
  const conds = [eq(s.realWeddings.status, "published"), notDemo(), f.cityId ? eq(s.realWeddings.cityId, f.cityId) : undefined];
  const q = f.businessId
    ? base.innerJoin(s.realWeddingVendors, and(eq(s.realWeddingVendors.realWeddingId, s.realWeddings.id), eq(s.realWeddingVendors.businessId, f.businessId))).where(and(...conds))
    : base.where(and(...conds));
  return q.orderBy(desc(s.realWeddings.publishedAt)).limit(f.limit ?? 48);
}

export async function getPublishedRealWedding(slug: string) {
  const [row] = await db
    .select({ rw: s.realWeddings, city: s.cities, coupleIsDemo: s.couples.isDemo })
    .from(s.realWeddings)
    .innerJoin(s.couples, eq(s.couples.id, s.realWeddings.coupleId))
    .leftJoin(s.cities, eq(s.cities.id, s.realWeddings.cityId))
    .where(and(eq(s.realWeddings.slug, slug), eq(s.realWeddings.status, "published"), notDemo()));
  if (!row) return null;
  const [photos, vendors] = await Promise.all([
    db
      .select({ id: s.realWeddingPhotos.id, mediaId: s.realWeddingPhotos.mediaId, caption: s.realWeddingPhotos.caption })
      .from(s.realWeddingPhotos)
      .innerJoin(s.mediaAssets, eq(s.mediaAssets.id, s.realWeddingPhotos.mediaId))
      .where(and(eq(s.realWeddingPhotos.realWeddingId, row.rw.id), isNull(s.mediaAssets.deletedAt)))
      .orderBy(asc(s.realWeddingPhotos.sortOrder)),
    db
      .select({ name: s.businesses.displayName, slug: s.businesses.slug, category: s.categories.name })
      .from(s.realWeddingVendors)
      .innerJoin(s.businesses, eq(s.businesses.id, s.realWeddingVendors.businessId))
      .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
      .where(and(eq(s.realWeddingVendors.realWeddingId, row.rw.id), eq(s.businesses.status, "approved"))),
  ]);
  return { ...row, photos, vendors };
}
