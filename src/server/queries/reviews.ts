import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { maskAuthor, summarizeReviews } from "@/lib/reviews";
import type { ReviewView } from "@/components/reviews/review-ui";

/** Yayınlanmış değerlendirmeler: yazar adı maskelenir (Elif Y.), e-posta vb. asla dönmez. */
export async function listPublishedReviews(businessId: string, limit = 20): Promise<ReviewView[]> {
  const rows = await db
    .select({ r: s.reviews, first: s.userProfiles.firstName, last: s.userProfiles.lastName, serviceTitle: s.reservations.title, serviceDate: s.reservations.startsAt })
    .from(s.reviews)
    .leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.reviews.authorUserId))
    .leftJoin(s.reservations, eq(s.reservations.id, s.reviews.reservationId))
    .where(and(eq(s.reviews.businessId, businessId), eq(s.reviews.status, "published")))
    .orderBy(desc(s.reviews.publishedAt))
    .limit(limit);
  return rows.map(({ r, first, last, serviceTitle, serviceDate }) => ({
    id: r.id,
    rating: r.rating,
    title: r.title,
    body: r.body,
    criteria: r.criteria,
    recommend: r.recommend,
    author: maskAuthor(first, last),
    serviceTitle,
    serviceDate,
    publishedAt: r.publishedAt,
    createdAt: r.createdAt,
    businessReply: r.businessReply,
    businessRepliedAt: r.businessRepliedAt,
  }));
}

export async function getReviewSummary(businessId: string) {
  const rows = await db
    .select({ rating: s.reviews.rating, criteria: s.reviews.criteria, recommend: s.reviews.recommend })
    .from(s.reviews)
    .where(and(eq(s.reviews.businessId, businessId), eq(s.reviews.status, "published")));
  return summarizeReviews(rows);
}
