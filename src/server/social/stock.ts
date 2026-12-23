import "server-only";
import { and, eq, gt, isNotNull, max } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { notifyOnce } from "@/server/once-notice";
import { getSocialSettings } from "./index";

/** Kaç gönderi onay bekliyor, kaçı planlı ve eldeki içerik haftalık saatlere göre kaç gün yeter? */
export async function socialStock(now = new Date()) {
  const p = s.socialPosts;
  const upcoming = and(eq(p.status, "approved"), gt(p.scheduledAt, now));
  const [settings, drafts, planned, [last]] = await Promise.all([getSocialSettings(), db.$count(p, eq(p.status, "draft")), db.$count(p, upcoming), db.select({ at: max(p.scheduledAt) }).from(p).where(upcoming)]);
  const perWeek = settings.slots.length;
  return { mode: settings.mode, perWeek, drafts, planned, plannedUntil: last?.at ?? null, days: perWeek ? Math.floor(((drafts + planned) / perWeek) * 7) : null };
}

/** Paylaşım takvimi boşaldığında hesabı bağlayan yöneticiye haftada bir haber verir. */
export async function remindSocialStock(now = new Date()) {
  const [owner] = await db.select({ by: s.socialAccounts.connectedBy }).from(s.socialAccounts).where(and(isNotNull(s.socialAccounts.connectedBy), eq(s.socialAccounts.status, "connected"))).limit(1);
  if (!owner?.by) return false;
  const st = await socialStock(now);
  if (!st.perWeek || st.planned > 0) return false;
  const body = st.drafts ? `Takvimde planlı paylaşım kalmadı. ${st.drafts} hazır gönderi onayınızı bekliyor; tek dokunuşla hepsini sıraya koyabilirsiniz.` : "Takvimde planlı paylaşım ve hazır gönderi kalmadı. Stüdyodan yeni gönderi hazırlayabilirsiniz.";
  return notifyOnce(owner.by, 7, { type: "social_stock", title: "Sosyal medya takvimi boş", body, link: "/yonetim/otomatik/tanitim" });
}
