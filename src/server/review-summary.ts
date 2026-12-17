import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { aiEnabled, summarizeReviews } from "@/server/ai";

export const MIN_REVIEWS_FOR_SUMMARY = 5;

/** Yayınlanmış yorumlar değiştiğinde firmanın yapay zekâ özetini yeniler (yeterli yorum yoksa siler). */
export async function refreshReviewSummary(businessId: string) {
  const rows = await db
    .select({ rating: s.reviews.rating, title: s.reviews.title, body: s.reviews.body })
    .from(s.reviews)
    .where(and(eq(s.reviews.businessId, businessId), eq(s.reviews.status, "published")))
    .orderBy(desc(s.reviews.publishedAt))
    .limit(60);
  if (rows.length < MIN_REVIEWS_FOR_SUMMARY) {
    await db.update(s.businesses).set({ reviewSummary: null, reviewSummaryAt: null }).where(eq(s.businesses.id, businessId));
    return null;
  }
  if (!aiEnabled()) return null;
  const summary = await summarizeReviews(rows);
  if (summary) await db.update(s.businesses).set({ reviewSummary: summary, reviewSummaryAt: new Date() }).where(eq(s.businesses.id, businessId));
  return summary;
}
