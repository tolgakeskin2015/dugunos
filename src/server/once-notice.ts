import "server-only";
import { and, eq, gt } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { notify } from "./notify";

/** Aynı uyarıyı aynı kişiye `days` günde en fazla bir kez gönderir (beş dakikalık zamanlayıcıdan güvenle çağrılır). */
export async function notifyOnce(userId: string, days: number, n: { type: string; title: string; body: string; link: string }) {
  const [recent] = await db
    .select({ id: s.notifications.id })
    .from(s.notifications)
    .where(and(eq(s.notifications.userId, userId), eq(s.notifications.type, n.type), gt(s.notifications.createdAt, new Date(Date.now() - days * 86_400_000))))
    .limit(1);
  if (recent) return false;
  await notify(userId, n);
  return true;
}
