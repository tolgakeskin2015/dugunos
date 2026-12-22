import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { getJobSheet } from "@/lib/job-sheets";
import { professionOf } from "@/server/queries/profession";

export async function sheetLinkOf(businessId: string, reservationId: string) {
  const [r] = await db.select().from(s.sheetLinks).where(and(eq(s.sheetLinks.reservationId, reservationId), eq(s.sheetLinks.businessId, businessId)));
  return r ?? null;
}

/** Çiftin elindeki özet bağlantısı. Kapatılmış bağlantı, iptal edilmiş iş ve askıya alınmış firma için null döner. */
export async function sharedSheet(token: string) {
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return null;
  const [r] = await db
    .select({ isActive: s.sheetLinks.isActive, title: s.reservations.title, startsAt: s.reservations.startsAt, endsAt: s.reservations.endsAt, status: s.reservations.status, data: s.jobSheets.data, business: s.businesses.displayName, phone: s.businesses.phone, businessStatus: s.businesses.status, primaryCategoryId: s.businesses.primaryCategoryId, settings: s.businesses.settings })
    .from(s.sheetLinks)
    .innerJoin(s.reservations, eq(s.reservations.id, s.sheetLinks.reservationId))
    .innerJoin(s.businesses, eq(s.businesses.id, s.sheetLinks.businessId))
    .leftJoin(s.jobSheets, eq(s.jobSheets.reservationId, s.sheetLinks.reservationId))
    .where(eq(s.sheetLinks.token, token));
  if (!r || !r.isActive || r.status === "cancelled" || r.businessStatus === "suspended") return null;
  const sheet = getJobSheet((await professionOf(r)).key);
  return sheet?.share ? { title: r.title, startsAt: r.startsAt, endsAt: r.endsAt, business: r.business, phone: r.phone, data: r.data ?? {}, sheet, share: sheet.share } : null;
}
