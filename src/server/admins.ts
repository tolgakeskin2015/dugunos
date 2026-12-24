import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { AdminPermission } from "@/lib/permissions";
import { afterResponse } from "./after-response";
import { notify } from "./notify";

/** Belirli bir izne sahip, hesabı açık yöneticiler. Askıya alınan yöneticiye hiçbir bilgi gitmez. */
export async function adminIds(permission: AdminPermission): Promise<string[]> {
  const rows = await db
    .selectDistinct({ id: s.users.id })
    .from(s.users)
    .innerJoin(s.userRoles, eq(s.userRoles.userId, s.users.id))
    .innerJoin(s.rolePermissions, eq(s.rolePermissions.roleId, s.userRoles.roleId))
    .innerJoin(s.permissions, eq(s.permissions.id, s.rolePermissions.permissionId))
    .where(and(eq(s.permissions.key, permission), eq(s.users.accountType, "admin"), eq(s.users.status, "active")));
  return rows.map((r) => r.id);
}

/** Yöneticilerin yapacağı bir iş doğduğunda panel bildirimi ve (kapatmadıysa) e-posta. Hata, işi başlatan kişiyi etkilemez. */
export async function notifyAdmins(permission: AdminPermission, n: { type: string; title: string; body?: string; link: string }) {
  try {
    for (const id of await adminIds(permission)) await notify(id, { ...n, title: n.title.slice(0, 200) });
  } catch (e) {
    console.error("[bildirim] yöneticiye iletilemedi", e instanceof Error ? e.message : e);
  }
}

/** Kullanıcıyı bekletmeden, istek bittikten sonra haber verir. */
export const notifyAdminsLater = (...args: Parameters<typeof notifyAdmins>) => afterResponse(() => notifyAdmins(...args));
