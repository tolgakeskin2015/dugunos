import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";

export async function songListOf(businessId: string, reservationId: string) {
  const [r] = await db.select().from(s.songLists).where(and(eq(s.songLists.reservationId, reservationId), eq(s.songLists.businessId, businessId)));
  return r ?? null;
}

/** Çiftin elindeki bağlantı. İptal edilmiş iş ve askıya alınmış firma için null döner. */
export async function songsByToken(token: string) {
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return null;
  const [r] = await db
    .select({ list: s.songLists, title: s.reservations.title, startsAt: s.reservations.startsAt, status: s.reservations.status, business: s.businesses.displayName, businessStatus: s.businesses.status })
    .from(s.songLists)
    .innerJoin(s.reservations, eq(s.reservations.id, s.songLists.reservationId))
    .innerJoin(s.businesses, eq(s.businesses.id, s.songLists.businessId))
    .where(eq(s.songLists.token, token));
  return r && r.status !== "cancelled" && r.businessStatus !== "suspended" ? r : null;
}
