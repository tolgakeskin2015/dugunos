import "server-only";
import { and, asc, desc, eq, gte, inArray, lt, ne, or, type SQL } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { postView } from "@/lib/social";

export type PostRow = Awaited<ReturnType<typeof listPosts>>[number];

/** Gönderiler ve platform sonuçları; görünen durum (view) hesaplanmış olarak. */
export async function listPosts(where?: SQL, opts: { order?: "yeni" | "takvim" | "sira"; limit?: number } = {}) {
  const order = opts.order === "takvim" ? asc(s.socialPosts.scheduledAt) : opts.order === "sira" ? asc(s.socialPosts.createdAt) : desc(s.socialPosts.createdAt);
  const posts = await db.select().from(s.socialPosts).where(where).orderBy(order).limit(opts.limit ?? 200);
  const pubs = posts.length ? await db.select().from(s.socialPublications).where(inArray(s.socialPublications.postId, posts.map((p) => p.id))) : [];
  const now = new Date();
  return posts.map((p) => {
    const own = pubs.filter((x) => x.postId === p.id);
    return { ...p, pubs: own, view: postView(p, own, now) };
  });
}

export const draftsWhere = () => eq(s.socialPosts.status, "draft");
export const activeWhere = () => ne(s.socialPosts.status, "archived");
export const archivedWhere = () => eq(s.socialPosts.status, "archived");
export const approvedWhere = () => eq(s.socialPosts.status, "approved");
export const betweenWhere = (from: Date, to: Date) => and(eq(s.socialPosts.status, "approved"), gte(s.socialPosts.scheduledAt, from), lt(s.socialPosts.scheduledAt, to));

export async function publishedTotals() {
  const rows = await db.select({ platform: s.socialPublications.platform, metrics: s.socialPublications.metrics }).from(s.socialPublications).where(or(eq(s.socialPublications.status, "published")));
  return rows;
}
