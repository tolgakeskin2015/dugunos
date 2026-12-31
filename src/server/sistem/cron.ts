import "server-only";
import { runReminders } from "@/server/hatirlatma";
import { and, eq, isNotNull, lt } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { runAccountingCron } from "@/server/accounting";
import { runAutoInvites } from "@/server/auto-invite";
import { purgeRemovedDirectory } from "@/server/directory";
import { purgeOldMail, releaseStuckMail } from "@/server/mailbox/purge";
import { retryNotificationMails } from "@/server/notify";
import { runDailyReport } from "@/server/otomatik/rapor";
import { runSocialCron } from "@/server/social";
import { remindSocialStock } from "@/server/social/stock";
import { supportCron } from "@/server/support/chat";
import { purgeOldErrors, recordError } from "./errors";

type Step = { key: string; label: string; run: () => Promise<unknown> };

/** Sıra önemlidir: düzenli giderler, düştükleri günün özetinde görünsün diye özetten önce çalışır. */
const STEPS: Step[] = [
  { key: "bildirim", label: "Bildirim e-postalarını yeniden deneme", run: () => retryNotificationMails() },
  { key: "eposta", label: "E-posta merkezi bakımı", run: async () => (await releaseStuckMail(), await purgeOldMail()) },
  { key: "muhasebe", label: "Muhasebe", run: () => runAccountingCron() },
  { key: "destek", label: "Destek hattı", run: () => supportCron() },
  { key: "ozet", label: "Sabah özeti", run: () => runDailyReport() },
  { key: "hatirlatma", label: "Günlük hatırlatmalar", run: () => runReminders() },
  { key: "sosyal", label: "Sosyal medya paylaşımı", run: () => runSocialCron() },
  { key: "stok", label: "Paylaşım stoku uyarısı", run: () => remindSocialStock() },
  { key: "davet", label: "Firma davetleri", run: () => runAutoInvites() },
  { key: "temizlik", label: "Süresi dolan kayıtları temizleme", run: () => purgeExpired() },
];

const KEY = "sistem.zamanlayici";
export type CronState = { at: string; ms: number; failed: { key: string; label: string }[] };

/** Bir işin hatası diğerlerini durdurmaz; hata kaydına yazılır ve yönetim panosunda görünür. */
export async function runCron(steps: Step[] = STEPS) {
  const start = Date.now();
  const failed: CronState["failed"] = [];
  const results: Record<string, unknown> = {};
  for (const step of steps) {
    try {
      results[step.key] = await step.run();
    } catch (e) {
      failed.push({ key: step.key, label: step.label });
      console.error(`[zamanlayici] ${step.key}`, e instanceof Error ? e.message : e);
      await recordError("server", `/zamanlayici/${step.key}`, e).catch(() => undefined);
    }
  }
  const value: CronState = { at: new Date().toISOString(), ms: Date.now() - start, failed };
  await db.insert(s.siteContent).values({ key: KEY, value }).onConflictDoUpdate({ target: s.siteContent.key, set: { value, updatedAt: new Date() } });
  return { results, failed };
}

export async function cronState(): Promise<CronState | null> {
  const [row] = await db.select({ value: s.siteContent.value }).from(s.siteContent).where(eq(s.siteContent.key, KEY));
  return (row?.value as CronState | undefined) ?? null;
}

/** Süresi dolmuş oturum, tek kullanımlık bağlantı ve hız sınırı sayaçları (en uzun pencere 24 saat). */
export async function purgeExpired(now = Date.now()) {
  const old = new Date(now - 2 * 864e5);
  await db.delete(s.sessions).where(lt(s.sessions.expiresAt, old));
  await db.delete(s.authTokens).where(lt(s.authTokens.expiresAt, old));
  await db.delete(s.rateLimits).where(lt(s.rateLimits.windowStart, old));
  // Aydınlatma metnindeki süre: işlem kayıtlarındaki IP adresi 2 yıl sonra silinir, kaydın kendisi kalır
  await db.update(s.auditLogs).set({ ip: null }).where(and(isNotNull(s.auditLogs.ip), lt(s.auditLogs.createdAt, new Date(now - 730 * 864e5))));
  await purgeRemovedDirectory(now);
  await purgeOldErrors(now);
}
