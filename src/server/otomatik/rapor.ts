import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { reportText, type DailyReport } from "@/lib/daily-report";
import { formatDate } from "@/lib/dates";
import { notify } from "@/server/notify";
import { SECTIONS } from "./bolumler";
import { addDays } from "./traffic";

/** Özetin çıktığı saat (Türkiye) */
export const REPORT_HOUR = 8;

/** Türkiye kesintisiz UTC+3'tedir. */
function trNow(now: Date) {
  const iso = new Date(now.getTime() + 3 * 3600_000).toISOString();
  return { day: iso.slice(0, 10), hour: Number(iso.slice(11, 13)) };
}

export async function buildReport(day: string): Promise<DailyReport> {
  const covers = addDays(day, -1);
  const ctx = { day: covers, from: new Date(`${covers}T00:00:00+03:00`), to: new Date(`${day}T00:00:00+03:00`) };
  const report: DailyReport = { covers, sections: [], todos: [] };
  for (const { key, title, icon, href, build } of SECTIONS) {
    try {
      const { lines, todos = [] } = await build(ctx);
      if (lines.length) report.sections.push({ key, title, icon, href, lines });
      report.todos.push(...todos);
    } catch (e) {
      console.error(`[ozet] ${key} bölümü hazırlanamadı`, e instanceof Error ? e.message : e);
      report.sections.push({ key, title, icon, href, failed: true, lines: [{ text: "Bu bölüm okunamadı.", tone: "bad" }] });
    }
  }
  return report;
}

/** Zamanlayıcı her 5 dakikada bir çağırır; saat 08.00'den sonra günde yalnızca bir özet çıkar. */
export async function runDailyReport(now = new Date()): Promise<boolean> {
  const { day, hour } = trNow(now);
  if (hour < REPORT_HOUR) return false;
  const [exists] = await db.select({ day: s.dailyReports.day }).from(s.dailyReports).where(eq(s.dailyReports.day, day)).limit(1);
  if (exists) return false;
  const data = await buildReport(day);
  // Aynı anda iki zamanlayıcı çalışırsa e-postayı yalnızca satırı yazan gönderir
  const [mine] = await db.insert(s.dailyReports).values({ day, data }).onConflictDoNothing().returning({ day: s.dailyReports.day });
  if (!mine) return false;
  const admins = await db
    .selectDistinct({ id: s.users.id })
    .from(s.users)
    .innerJoin(s.userRoles, eq(s.userRoles.userId, s.users.id))
    .innerJoin(s.rolePermissions, eq(s.rolePermissions.roleId, s.userRoles.roleId))
    .innerJoin(s.permissions, eq(s.permissions.id, s.rolePermissions.permissionId))
    .where(and(eq(s.permissions.key, "admin.auto.view"), eq(s.users.accountType, "admin"), eq(s.users.status, "active")));
  const n = { type: "daily_report", title: `Sabah özeti: ${formatDate(data.covers, { day: "numeric", month: "long", weekday: "long" })}`, body: reportText(data), link: "/yonetim/otomatik" };
  for (const a of admins) await notify(a.id, n).catch((e) => console.error("[ozet] bildirim gönderilemedi", e instanceof Error ? e.message : e));
  return true;
}

export const recentReports = (limit = 15) => db.select().from(s.dailyReports).orderBy(desc(s.dailyReports.day)).limit(limit);
