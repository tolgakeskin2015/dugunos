import "server-only";
import { and, asc, desc, eq, gt, inArray, isNotNull, isNull, lt, or } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { HoldRow } from "@/lib/materials";
import { isoDay } from "@/server/queries/job-sheets";

/** Elden çıkmış ya da ayrılmış malzeme: iptal edilen işin planı düşer ama araçtaki malzemesi dönene kadar sayılır. */
export async function openHolds(businessId: string): Promise<(HoldRow & { title: string; item: string; unit: string; kind: string })[]> {
  const rows = await db
    .select({ itemId: s.reservationItems.itemId, reservationId: s.reservationItems.reservationId, planned: s.reservationItems.planned, loaded: s.reservationItems.loaded, startsAt: s.reservations.startsAt, endsAt: s.reservations.endsAt, title: s.reservations.title, item: s.stockItems.name, unit: s.stockItems.unit, kind: s.stockItems.kind })
    .from(s.reservationItems)
    .innerJoin(s.reservations, eq(s.reservations.id, s.reservationItems.reservationId))
    .innerJoin(s.stockItems, eq(s.stockItems.id, s.reservationItems.itemId))
    .where(and(eq(s.reservationItems.businessId, businessId), isNull(s.reservationItems.closedAt), or(gt(s.reservationItems.loaded, 0), inArray(s.reservations.status, ["pending", "awaiting_deposit", "confirmed", "completed"]))))
    .orderBy(asc(s.reservations.startsAt));
  return rows.map(({ startsAt, endsAt, ...r }) => ({ ...r, start: isoDay(startsAt), end: isoDay(endsAt) }));
}

export const materialsOf = (businessId: string, reservationId: string) =>
  db
    .select({ m: s.reservationItems, item: s.stockItems.name, unit: s.stockItems.unit, kind: s.stockItems.kind })
    .from(s.reservationItems)
    .innerJoin(s.stockItems, eq(s.stockItems.id, s.reservationItems.itemId))
    .where(and(eq(s.reservationItems.businessId, businessId), eq(s.reservationItems.reservationId, reservationId)))
    .orderBy(asc(s.stockItems.name), asc(s.reservationItems.createdAt));

export const activeStock = (businessId: string) =>
  db
    .select({ id: s.stockItems.id, name: s.stockItems.name, unit: s.stockItems.unit, kind: s.stockItems.kind, quantity: s.stockItems.quantity })
    .from(s.stockItems)
    .where(and(eq(s.stockItems.businessId, businessId), eq(s.stockItems.isActive, true)))
    .orderBy(asc(s.stockItems.name));

/** Dönüşte eksik ya da kırık çıkanlar (en yeni önce). */
export const lostItems = (businessId: string) =>
  db
    .select({ id: s.reservationItems.id, reservationId: s.reservationItems.reservationId, title: s.reservations.title, item: s.stockItems.name, unit: s.stockItems.unit, loaded: s.reservationItems.loaded, returned: s.reservationItems.returned, unitCost: s.reservationItems.unitCost, note: s.reservationItems.note, closedAt: s.reservationItems.closedAt })
    .from(s.reservationItems)
    .innerJoin(s.reservations, eq(s.reservations.id, s.reservationItems.reservationId))
    .innerJoin(s.stockItems, eq(s.stockItems.id, s.reservationItems.itemId))
    .where(and(eq(s.reservationItems.businessId, businessId), isNotNull(s.reservationItems.returned), lt(s.reservationItems.returned, s.reservationItems.loaded)))
    .orderBy(desc(s.reservationItems.closedAt))
    .limit(50);
