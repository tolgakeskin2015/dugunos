import "server-only";
import { and, asc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { safeEqual } from "@/lib/crypto";

export async function listDayPlan(projectId: string) {
  return db
    .select({
      id: s.dayPlanItems.id,
      day: s.dayPlanItems.day,
      startTime: s.dayPlanItems.startTime,
      endTime: s.dayPlanItems.endTime,
      title: s.dayPlanItems.title,
      location: s.dayPlanItems.location,
      responsible: s.dayPlanItems.responsible,
      notes: s.dayPlanItems.notes,
      businessId: s.dayPlanItems.businessId,
      businessName: s.businesses.displayName,
    })
    .from(s.dayPlanItems)
    .leftJoin(s.businesses, eq(s.businesses.id, s.dayPlanItems.businessId))
    .where(eq(s.dayPlanItems.projectId, projectId))
    .orderBy(asc(s.dayPlanItems.day), asc(s.dayPlanItems.startTime))
    .limit(300);
}

/** Paylaşım bağlantısıyla salt okunur akış (anahtar sabit zamanlı karşılaştırılır). */
export async function getSharedDayPlan(key: string) {
  if (!/^[A-Za-z0-9_-]{16,48}$/.test(key)) return null;
  const [p] = await db
    .select({ id: s.weddingProjects.id, key: s.weddingProjects.dayPlanKey, date: s.weddingProjects.weddingDate, time: s.weddingProjects.weddingTime, couple: s.couples.displayName })
    .from(s.weddingProjects)
    .innerJoin(s.couples, eq(s.couples.id, s.weddingProjects.coupleId))
    .where(eq(s.weddingProjects.dayPlanKey, key));
  if (!p?.key || !safeEqual(p.key, key)) return null;
  return { ...p, items: await listDayPlan(p.id) };
}

/** İşletmenin, rezervasyonlu çiftlerin akışlarında kendisine atanmış maddeleri. */
export async function listBusinessDayTasks(businessId: string) {
  return db
    .select({
      id: s.dayPlanItems.id,
      day: s.dayPlanItems.day,
      weddingDate: s.weddingProjects.weddingDate,
      startTime: s.dayPlanItems.startTime,
      endTime: s.dayPlanItems.endTime,
      title: s.dayPlanItems.title,
      location: s.dayPlanItems.location,
      notes: s.dayPlanItems.notes,
      couple: s.couples.displayName,
    })
    .from(s.dayPlanItems)
    .innerJoin(s.weddingProjects, eq(s.weddingProjects.id, s.dayPlanItems.projectId))
    .innerJoin(s.couples, eq(s.couples.id, s.weddingProjects.coupleId))
    .where(
      and(
        eq(s.dayPlanItems.businessId, businessId),
        // Rezervasyon iptal edildiyse firma artık görmez; geçmiş düğünler listelenmez
        sql`exists (select 1 from reservations r where r.business_id = ${businessId} and r.couple_id = ${s.weddingProjects.coupleId} and r.status in ('confirmed','completed'))`,
        sql`coalesce(${s.dayPlanItems.day}, ${s.weddingProjects.weddingDate}, current_date) >= current_date - 1`,
      ),
    )
    .orderBy(asc(s.weddingProjects.weddingDate), asc(s.dayPlanItems.startTime))
    .limit(200);
}
