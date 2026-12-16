import { and, eq, isNotNull } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { randomToken, sha256 } from "@/lib/crypto";
import { splitBudget } from "@/lib/budget";
import { cookieJar } from "./jar";

let n = 0;
export const uniq = (p: string) => `${p}-${Date.now().toString(36)}-${++n}`;

export async function createUser(accountType: "couple" | "business" | "admin", firstName = "Test") {
  const [u] = await db.insert(s.users).values({ email: `${uniq("u")}@test.local`, passwordHash: "x", accountType }).returning();
  await db.insert(s.userProfiles).values({ userId: u.id, firstName, lastName: "Kullanıcı" });
  return u;
}

/** Kullanıcı adına oturum açar (çerez taklidi). */
export async function loginAs(userId: string) {
  const token = randomToken(32);
  await db.insert(s.sessions).values({ userId, tokenHash: sha256(token), mfaPassed: true, expiresAt: new Date(Date.now() + 3600_000) });
  cookieJar.clear();
  cookieJar.set("dos_session", token);
}
export function logout() {
  cookieJar.clear();
}

export async function createBusiness(ownerId: string, status: "approved" | "pending" = "approved") {
  const [district] = await db.select().from(s.districts).where(eq(s.districts.cityId, 34)).limit(1);
  const [category] = await db.select().from(s.categories).where(isNotNull(s.categories.parentId)).limit(1);
  const slug = uniq("isletme");
  const [b] = await db
    .insert(s.businesses)
    .values({ legalName: slug, displayName: slug, slug, contactName: "Test", taxOffice: "Test", taxNumber: "1234567890", phone: "05000000000", email: `${slug}@test.local`, cityId: 34, districtId: district.id, address: "Test adresi 12345", primaryCategoryId: category.id, status, createdBy: ownerId })
    .returning();
  await db.insert(s.businessMembers).values({ businessId: b.id, userId: ownerId, role: "owner" });
  return b;
}

export async function createCouple(partnerId: string, total = 1_000_000_00) {
  const [c] = await db.insert(s.couples).values({ displayName: "Test & Çift", createdBy: partnerId }).returning();
  await db.insert(s.coupleMembers).values({ coupleId: c.id, userId: partnerId, role: "partner" });
  const [p] = await db.insert(s.weddingProjects).values({ coupleId: c.id, weddingDate: "2027-06-20", onboardingCompletedAt: new Date() }).returning();
  const [b] = await db.insert(s.weddingBudgets).values({ projectId: p.id, totalAmount: total }).returning();
  const items = await db.insert(s.budgetItems).values(splitBudget(total).map((x, i) => ({ budgetId: b.id, key: x.key, name: x.name, allocatedAmount: x.amount, sortOrder: i }))).returning();
  return { couple: c, project: p, budget: b, items };
}

export async function addMember(coupleId: string, userId: string, role: "partner" | "family" | "planner", scopes: string[] = [], canEdit = false) {
  await db.insert(s.coupleMembers).values({ coupleId, userId, role, scopes, canEdit });
}

export function form(data: Record<string, string | string[]>) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(data)) for (const val of Array.isArray(v) ? v : [v]) fd.append(k, val);
  return fd;
}

export { db, s, and, eq };
