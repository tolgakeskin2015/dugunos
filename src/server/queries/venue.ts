import "server-only";
import { and, asc, desc, eq, gte, inArray, lt, lte, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { todayISO } from "@/lib/dates";

/** Ödeme planı vadeleri (rezervasyon ve müşteri bilgisiyle). */
export async function getSchedules(businessId: string, opts: { status?: "open" | "all"; reservationId?: string; untilDays?: number } = {}) {
  const conds = [eq(s.paymentSchedules.businessId, businessId)];
  if (opts.status !== "all") conds.push(eq(s.paymentSchedules.status, "open"));
  if (opts.reservationId) conds.push(eq(s.paymentSchedules.reservationId, opts.reservationId));
  if (opts.untilDays !== undefined) {
    const until = new Date(Date.now() + opts.untilDays * 864e5).toISOString().slice(0, 10);
    conds.push(lte(s.paymentSchedules.dueDate, until));
  }
  return db
    .select({
      id: s.paymentSchedules.id,
      label: s.paymentSchedules.label,
      dueDate: s.paymentSchedules.dueDate,
      amount: s.paymentSchedules.amount,
      status: s.paymentSchedules.status,
      reservationId: s.paymentSchedules.reservationId,
      resTitle: s.reservations.title,
      resCode: s.reservations.code,
      startsAt: s.reservations.startsAt,
      customerName: s.customers.fullName,
      customerPhone: s.customers.phone,
    })
    .from(s.paymentSchedules)
    .leftJoin(s.reservations, eq(s.reservations.id, s.paymentSchedules.reservationId))
    .leftJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
    .where(and(...conds))
    .orderBy(asc(s.paymentSchedules.dueDate))
    .limit(300);
}

export const isOverdue = (dueDate: string) => dueDate < todayISO();

export type Profit = { reservationId: string; revenue: number; collected: number; expenses: number; stockCost: number; profit: number };

/** Etkinlik bazlı kârlılık: sözleşme tutarı − (bağlı giderler + etkinliğe çıkan stok maliyeti). */
export async function getProfitability(businessId: string, reservationIds: string[]): Promise<Map<string, Profit>> {
  const out = new Map<string, Profit>();
  if (!reservationIds.length) return out;
  const [res, paid, exp, stock] = await Promise.all([
    db.select({ id: s.reservations.id, total: s.reservations.totalAmount }).from(s.reservations).where(and(eq(s.reservations.businessId, businessId), inArray(s.reservations.id, reservationIds))),
    db
      .select({ id: s.payments.reservationId, v: sql<number>`coalesce(sum(case when ${s.payments.kind} = 'refund' then -${s.payments.amount} else ${s.payments.amount} end),0)`.mapWith(Number) })
      .from(s.payments)
      .where(and(eq(s.payments.businessId, businessId), inArray(s.payments.reservationId, reservationIds)))
      .groupBy(s.payments.reservationId),
    db
      .select({ id: s.businessExpenses.reservationId, v: sql<number>`coalesce(sum(${s.businessExpenses.amount}),0)`.mapWith(Number) })
      .from(s.businessExpenses)
      .where(and(eq(s.businessExpenses.businessId, businessId), inArray(s.businessExpenses.reservationId, reservationIds)))
      .groupBy(s.businessExpenses.reservationId),
    // Çıkışlar (−) maliyet, iadeler (+) maliyetten düşülür. Ekipman iadesi kullanılmamış sayılır.
    db
      .select({ id: s.stockMovements.reservationId, v: sql<number>`coalesce(sum(-${s.stockMovements.quantity} * coalesce(${s.stockMovements.unitCost},0)),0)`.mapWith(Number) })
      .from(s.stockMovements)
      .where(and(eq(s.stockMovements.businessId, businessId), inArray(s.stockMovements.reservationId, reservationIds), inArray(s.stockMovements.direction, ["out", "return"])))
      .groupBy(s.stockMovements.reservationId),
  ]);
  const m = (rows: { id: string | null; v: number }[]) => new Map(rows.map((r) => [r.id!, r.v]));
  const P = m(paid);
  const E = m(exp);
  const S = m(stock);
  for (const r of res) {
    const revenue = r.total ?? 0;
    const expenses = E.get(r.id) ?? 0;
    const stockCost = Math.max(0, S.get(r.id) ?? 0);
    out.set(r.id, { reservationId: r.id, revenue, collected: P.get(r.id) ?? 0, expenses, stockCost, profit: revenue - expenses - stockCost });
  }
  return out;
}

/** Rezervasyon seçim listeleri için (iptal edilmemiş, son/gelecek 100). */
export async function reservationOptions(businessId: string) {
  return db
    .select({ id: s.reservations.id, title: s.reservations.title, startsAt: s.reservations.startsAt, totalAmount: s.reservations.totalAmount })
    .from(s.reservations)
    .where(and(eq(s.reservations.businessId, businessId), ne(s.reservations.status, "cancelled")))
    .orderBy(desc(s.reservations.startsAt))
    .limit(150);
}

export async function supplierOptions(businessId: string) {
  return db.select({ id: s.businessSuppliers.id, name: s.businessSuppliers.name }).from(s.businessSuppliers).where(eq(s.businessSuppliers.businessId, businessId)).orderBy(asc(s.businessSuppliers.name));
}

/** İşletme üyeleri (temsilci atama için). */
export async function memberOptions(businessId: string) {
  return db
    .select({ id: s.businessMembers.userId, firstName: s.userProfiles.firstName, lastName: s.userProfiles.lastName, role: s.businessMembers.role })
    .from(s.businessMembers)
    .innerJoin(s.userProfiles, eq(s.userProfiles.userId, s.businessMembers.userId))
    .where(eq(s.businessMembers.businessId, businessId))
    .orderBy(asc(s.userProfiles.firstName));
}

/** Temsilci bazlı satış performansı. */
export async function salesRepPerformance(businessId: string) {
  const rows = await db
    .select({
      userId: s.customers.assignedUserId,
      firstName: s.userProfiles.firstName,
      lastName: s.userProfiles.lastName,
      total: sql<number>`count(*)`.mapWith(Number),
      won: sql<number>`count(*) filter (where ${s.customers.stage} in ('won','completed'))`.mapWith(Number),
      lost: sql<number>`count(*) filter (where ${s.customers.stage} = 'lost')`.mapWith(Number),
      open: sql<number>`count(*) filter (where ${s.customers.stage} in ('lead','offer'))`.mapWith(Number),
    })
    .from(s.customers)
    .leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.customers.assignedUserId))
    .where(eq(s.customers.businessId, businessId))
    .groupBy(s.customers.assignedUserId, s.userProfiles.firstName, s.userProfiles.lastName);
  const revenue = await db
    .select({ userId: s.customers.assignedUserId, v: sql<number>`coalesce(sum(${s.reservations.totalAmount}),0)`.mapWith(Number) })
    .from(s.reservations)
    .innerJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
    .where(and(eq(s.reservations.businessId, businessId), ne(s.reservations.status, "cancelled")))
    .groupBy(s.customers.assignedUserId);
  const R = new Map(revenue.map((r) => [r.userId ?? "", r.v]));
  return rows.map((r) => ({ ...r, name: r.userId ? `${r.firstName ?? ""} ${r.lastName ?? ""}`.trim() : "Atanmamış", revenue: R.get(r.userId ?? "") ?? 0 })).sort((a, b) => b.revenue - a.revenue || b.won - a.won);
}

/** Dönem gider toplamı (kategoriye göre). */
export async function expenseTotals(businessId: string, from: string, to: string) {
  return db
    .select({ category: s.businessExpenses.category, v: sql<number>`coalesce(sum(${s.businessExpenses.amount}),0)`.mapWith(Number) })
    .from(s.businessExpenses)
    .where(and(eq(s.businessExpenses.businessId, businessId), gte(s.businessExpenses.spentOn, from), lt(s.businessExpenses.spentOn, to)))
    .groupBy(s.businessExpenses.category);
}
