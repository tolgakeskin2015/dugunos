import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { businessMembers, businesses, coupleMembers, couples, permissions, rolePermissions, userRoles, weddingProjects } from "@/db/schema";
import { getSessionViewer, type Viewer } from "@/lib/auth/session";
import type { AdminPermission, CoupleScope } from "@/lib/permissions";
import { isProd } from "@/lib/env";

export class AuthzError extends Error {
  constructor(message = "Bu işlem için yetkiniz yok.") {
    super(message);
  }
}

/** Oturum açmış ve (varsa) iki aşamalı doğrulamayı geçmiş kullanıcı. */
export async function getViewer(): Promise<Viewer | null> {
  const v = await getSessionViewer();
  if (!v || !v.mfaPassed) return null;
  return v;
}

export async function requireViewer(next?: string): Promise<Viewer> {
  const v = await getSessionViewer();
  if (!v) redirect(`/giris${next ? `?next=${encodeURIComponent(next)}` : ""}`);
  if (!v.mfaPassed) redirect("/giris/dogrulama");
  return v;
}

// ───────────── Çift ─────────────

export type CoupleContext = {
  viewer: Viewer;
  coupleId: string;
  coupleName: string;
  role: "partner" | "family" | "planner";
  scopes: string[];
  canEdit: boolean;
  projectId: string | null;
};

export const getCoupleContext = cache(async (): Promise<CoupleContext | null> => {
  const viewer = await getViewer();
  if (!viewer) return null;
  return loadCoupleContext(viewer);
});

/** Önbelleksiz sürüm: aynı istekte üyelik değiştiren eylemler için. */
export async function loadCoupleContext(viewer: Viewer): Promise<CoupleContext | null> {
  const rows = await db
    .select({
      coupleId: coupleMembers.coupleId,
      role: coupleMembers.role,
      scopes: coupleMembers.scopes,
      canEdit: coupleMembers.canEdit,
      coupleName: couples.displayName,
    })
    .from(coupleMembers)
    .innerJoin(couples, eq(couples.id, coupleMembers.coupleId))
    .where(eq(coupleMembers.userId, viewer.id))
    // partner üyeliği varsa önce o
    .orderBy(coupleMembers.role)
    .limit(1);
  const m = rows[0];
  if (!m) return null;
  const project = await db
    .select({ id: weddingProjects.id })
    .from(weddingProjects)
    .where(eq(weddingProjects.coupleId, m.coupleId))
    .orderBy(weddingProjects.createdAt)
    .limit(1);
  return { viewer, ...m, projectId: project[0]?.id ?? null };
}

export function hasCoupleScope(ctx: CoupleContext, scope: CoupleScope) {
  if (ctx.role === "partner") return true;
  if (ctx.scopes.includes(scope)) return true;
  // budget:<id> kapsamı genel "budget" kapsamı ile de karşılanır
  if (scope.startsWith("budget:") && ctx.scopes.includes("budget")) return true;
  return false;
}

/** Sayfalar için: yetki yoksa yönlendirir. */
export async function requireCouple(scope?: CoupleScope, opts: { edit?: boolean } = {}): Promise<CoupleContext> {
  await requireViewer("/panel");
  const ctx = await getCoupleContext();
  if (!ctx) redirect("/panel/baslangic");
  if (scope && !hasCoupleScope(ctx, scope)) redirect("/panel?yetki=yok");
  if (opts.edit && ctx.role !== "partner" && !ctx.canEdit) redirect("/panel?yetki=yok");
  return ctx;
}

/** Sunucu eylemleri için: yetki yoksa hata fırlatır. */
export async function assertCouple(scope?: CoupleScope, opts: { edit?: boolean } = {}): Promise<CoupleContext & { projectId: string }> {
  const ctx = await getCoupleContext();
  if (!ctx) throw new AuthzError("Önce giriş yapmalısınız.");
  if (scope && !hasCoupleScope(ctx, scope)) throw new AuthzError();
  if (opts.edit && ctx.role !== "partner" && !ctx.canEdit) throw new AuthzError();
  if (!ctx.projectId) throw new AuthzError("Evlilik projesi bulunamadı.");
  return ctx as CoupleContext & { projectId: string };
}

// ───────────── İşletme ─────────────

export const ACTIVE_BUSINESS_COOKIE = "dos_biz";

export type BusinessContext = {
  viewer: Viewer;
  businessId: string;
  role: "owner" | "manager" | "staff" | "accountant";
  business: typeof businesses.$inferSelect;
  memberships: { businessId: string; displayName: string }[];
};

export const getBusinessContext = cache(async (): Promise<BusinessContext | null> => {
  const viewer = await getViewer();
  if (!viewer) return null;
  const memberships = await db
    .select({ businessId: businessMembers.businessId, role: businessMembers.role, displayName: businesses.displayName })
    .from(businessMembers)
    .innerJoin(businesses, eq(businesses.id, businessMembers.businessId))
    .where(eq(businessMembers.userId, viewer.id))
    .orderBy(businessMembers.createdAt);
  if (memberships.length === 0) return null;
  const preferred = (await cookies()).get(ACTIVE_BUSINESS_COOKIE)?.value;
  // Çerezdeki işletme kimliği yalnızca kullanıcının üyesi olduğu işletmelerden biriyse kabul edilir
  const active = memberships.find((m) => m.businessId === preferred) ?? memberships[0];
  const [business] = await db.select().from(businesses).where(eq(businesses.id, active.businessId)).limit(1);
  return {
    viewer,
    businessId: active.businessId,
    role: active.role,
    business,
    memberships: memberships.map(({ businessId, displayName }) => ({ businessId, displayName })),
  };
});

type BizRole = BusinessContext["role"];

export async function requireBusiness(roles?: BizRole[]): Promise<BusinessContext> {
  await requireViewer("/isletme");
  const ctx = await getBusinessContext();
  if (!ctx) redirect("/kayit/isletme");
  if (roles && !roles.includes(ctx.role)) redirect("/isletme?yetki=yok");
  return ctx;
}

export async function assertBusiness(roles?: BizRole[]): Promise<BusinessContext> {
  const ctx = await getBusinessContext();
  if (!ctx) throw new AuthzError("İşletme hesabı bulunamadı.");
  if (roles && !roles.includes(ctx.role)) throw new AuthzError();
  return ctx;
}

// ───────────── Yönetici ─────────────

export const getAdminPermissions = cache(async (userId: string): Promise<Set<string>> => {
  const rows = await db
    .select({ key: permissions.key })
    .from(userRoles)
    .innerJoin(rolePermissions, eq(rolePermissions.roleId, userRoles.roleId))
    .innerJoin(permissions, eq(permissions.id, rolePermissions.permissionId))
    .where(eq(userRoles.userId, userId));
  return new Set(rows.map((r) => r.key));
});

export async function requireAdmin(permission: AdminPermission = "admin.dashboard") {
  const viewer = await requireViewer("/yonetim");
  if (viewer.accountType !== "admin") notFound();
  // 2FA kapalıysa yönetim düzeni kurulum kartını gösterir; sayfa verisi yüklenmez
  if (isProd && !viewer.totpEnabled) notFound();
  const perms = await getAdminPermissions(viewer.id);
  if (!perms.has(permission)) redirect("/yonetim?yetki=yok");
  return { viewer, perms };
}

export async function assertAdmin(permission: AdminPermission) {
  const viewer = await getViewer();
  if (!viewer || viewer.accountType !== "admin") throw new AuthzError();
  // Canlı ortamda iki aşamalı doğrulaması açık olmayan yönetici hiçbir yönetim işlemi yapamaz (yalnızca sayfa gizlemek yetmez)
  if (isProd && !viewer.totpEnabled) throw new AuthzError("Yönetim işlemleri için önce iki aşamalı doğrulamayı açın.");
  const perms = await getAdminPermissions(viewer.id);
  if (!perms.has(permission)) throw new AuthzError();
  return { viewer, perms };
}

/** Bir işletmenin belirli kayıtlarına erişirken kullanılacak yardımcı: kaydın işletmeye ait olduğunu doğrular. */
export function ownedBy<T extends { businessId: string | null }>(row: T | undefined, businessId: string): T {
  if (!row || row.businessId !== businessId) throw new AuthzError("Kayıt bulunamadı.");
  return row;
}

