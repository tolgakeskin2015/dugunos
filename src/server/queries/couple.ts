import "server-only";
import { and, asc, count, desc, eq, gte, inArray, isNull, or, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { summarizeBudget } from "@/lib/budget";
import { hasCoupleScope, type CoupleContext } from "@/server/authz";

type Ctx = CoupleContext & { projectId: string };

export async function getProject(ctx: Ctx) {
  const [p] = await db
    .select({ project: s.weddingProjects, cityName: s.cities.name, districtName: s.districts.name })
    .from(s.weddingProjects)
    .leftJoin(s.cities, eq(s.cities.id, s.weddingProjects.cityId))
    .leftJoin(s.districts, eq(s.districts.id, s.weddingProjects.districtId))
    .where(eq(s.weddingProjects.id, ctx.projectId));
  return p;
}

/** Görüntüleyenin görebileceği bütçe verisi: ortak kayıtlar + kendi özel kayıtları; aile üyeleri yalnızca açılan kalemler. */
export async function getBudgetData(ctx: Ctx) {
  const [budget] = await db.select().from(s.weddingBudgets).where(eq(s.weddingBudgets.projectId, ctx.projectId));
  let items = await db.select().from(s.budgetItems).where(eq(s.budgetItems.budgetId, budget.id)).orderBy(asc(s.budgetItems.sortOrder));
  const fullBudget = hasCoupleScope(ctx, "budget");
  if (!fullBudget) items = items.filter((i) => ctx.scopes.includes(`budget:${i.id}`));
  items = items.filter((i) => i.visibility === "shared" || i.ownerUserId === ctx.viewer.id);
  const itemIds = items.map((i) => i.id);

  const expenseConds = [eq(s.expenses.projectId, ctx.projectId), or(eq(s.expenses.visibility, "shared"), eq(s.expenses.ownerUserId, ctx.viewer.id))];
  if (!fullBudget) expenseConds.push(itemIds.length ? inArray(s.expenses.budgetItemId, itemIds) : sql`false`);
  const expenses = await db.select().from(s.expenses).where(and(...expenseConds)).orderBy(desc(s.expenses.createdAt));
  const expIds = expenses.map((e) => e.id);
  const payments = expIds.length ? await db.select().from(s.payments).where(inArray(s.payments.expenseId, expIds)).orderBy(desc(s.payments.paidAt)) : [];

  const summary = summarizeBudget(
    fullBudget ? budget.totalAmount : items.reduce((sum, i) => sum + i.allocatedAmount, 0),
    items.map((i) => ({ id: i.id, key: i.key, name: i.name, allocated: i.allocatedAmount })),
    expenses.map((e) => ({ id: e.id, budgetItemId: e.budgetItemId, status: e.status, planned: e.plannedAmount, contract: e.contractAmount, deposit: e.depositAmount, dueDate: e.dueDate })),
    payments.map((p) => ({ expenseId: p.expenseId, kind: p.kind, amount: p.amount })),
  );
  return { budget, items, expenses, payments, summary, fullBudget };
}

export async function getTasks(ctx: Ctx) {
  return db
    .select()
    .from(s.weddingTasks)
    .where(and(eq(s.weddingTasks.projectId, ctx.projectId), or(eq(s.weddingTasks.visibility, "shared"), eq(s.weddingTasks.ownerUserId, ctx.viewer.id))))
    .orderBy(asc(s.weddingTasks.status), asc(s.weddingTasks.dueDate), asc(s.weddingTasks.sortOrder));
}

export function readiness(tasks: { status: string }[]) {
  const relevant = tasks.filter((t) => t.status !== "skipped");
  if (!relevant.length) return 0;
  return Math.round((relevant.filter((t) => t.status === "done").length / relevant.length) * 100);
}

export async function getDashboardExtras(ctx: Ctx) {
  const now = new Date();
  const [appointments, [offers], decisions, memberRows] = await Promise.all([
    db
      .select({ id: s.appointments.id, title: s.appointments.title, startsAt: s.appointments.startsAt, businessName: s.businesses.displayName })
      .from(s.appointments)
      .innerJoin(s.businesses, eq(s.businesses.id, s.appointments.businessId))
      .where(and(eq(s.appointments.coupleId, ctx.coupleId), gte(s.appointments.startsAt, now), eq(s.appointments.status, "scheduled")))
      .orderBy(asc(s.appointments.startsAt))
      .limit(4),
    db
      .select({ n: count() })
      .from(s.bids)
      .innerJoin(s.requests, eq(s.requests.id, s.bids.requestId))
      .where(and(eq(s.requests.coupleId, ctx.coupleId), eq(s.bids.status, "submitted"))),
    db
      .select({ id: s.contracts.id, title: s.contracts.title })
      .from(s.contracts)
      .where(and(eq(s.contracts.coupleId, ctx.coupleId), eq(s.contracts.status, "sent"), isNull(s.contracts.customerApprovedAt)))
      .limit(5),
    db.select({ n: count() }).from(s.coupleMembers).where(and(eq(s.coupleMembers.coupleId, ctx.coupleId), eq(s.coupleMembers.role, "partner"))),
  ]);
  return { appointments, newOffers: offers.n, pendingDecisions: decisions, partnerCount: memberRows[0].n };
}

export async function getMembersAndInvites(ctx: Ctx) {
  const members = await db
    .select({ id: s.coupleMembers.id, userId: s.coupleMembers.userId, role: s.coupleMembers.role, relationLabel: s.coupleMembers.relationLabel, scopes: s.coupleMembers.scopes, canEdit: s.coupleMembers.canEdit, firstName: s.userProfiles.firstName, lastName: s.userProfiles.lastName, email: s.users.email })
    .from(s.coupleMembers)
    .innerJoin(s.users, eq(s.users.id, s.coupleMembers.userId))
    .leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.coupleMembers.userId))
    .where(eq(s.coupleMembers.coupleId, ctx.coupleId))
    .orderBy(asc(s.coupleMembers.createdAt));
  const invites = await db
    .select()
    .from(s.coupleInvitations)
    .where(and(eq(s.coupleInvitations.coupleId, ctx.coupleId), isNull(s.coupleInvitations.acceptedAt), isNull(s.coupleInvitations.revokedAt), gte(s.coupleInvitations.expiresAt, new Date())))
    .orderBy(desc(s.coupleInvitations.createdAt));
  return { members, invites };
}

export async function unreadCount(userId: string) {
  const [r] = await db.select({ n: count() }).from(s.notifications).where(and(eq(s.notifications.userId, userId), isNull(s.notifications.readAt)));
  return r.n;
}
