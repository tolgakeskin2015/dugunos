import "server-only";
import { and, asc, eq, gte, inArray, isNotNull, isNull, lte, notInArray, or, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { IYS_VALID_DAYS, type IysRow, invitesDueNow, trDayStart } from "@/lib/auto-invite";
import { getAutoInviteSettings } from "./auto-invite-settings";
import { hasWaitingRequest } from "./directory-requests";
import { notifyOnce } from "./once-notice";
import { DAILY_INVITE_EMAIL_LIMIT, invitesEmailedToday, sendInviteEmail } from "./vendor-invites";

const v = s.vendorInvites;
const LINK = "/yonetim/otomatik/tanitim";
const optedOut = () => db.select({ email: s.marketingOptouts.email }).from(s.marketingOptouts).where(isNotNull(s.marketingOptouts.email));

/** Yönetimin eklediği ya da bir çiftin teklif istediği, e-postası olan ve henüz gönderilmemiş davetler (çiftlerin davetleri sıraya girmez). */
const waiting = () => and(eq(v.source, "admin"), isNotNull(v.email), isNull(v.emailSentAt), isNull(v.registeredAt), isNull(v.emailError), notInArray(v.email, optedOut()), or(isNull(v.directoryFirmId), hasWaitingRequest));
const freshFrom = (now: Date) => new Date(now.getTime() - IYS_VALID_DAYS * 86_400_000);
/** Gönderilebilir: İYS'de onaylı ve denetimi eskimemiş. */
const sendable = (now: Date) => and(waiting(), eq(v.iysStatus, "onay"), gte(v.iysCheckedAt, freshFrom(now)));

export async function autoInviteStats(now = new Date()) {
  const n = (cond: ReturnType<typeof and>) => db.$count(v, cond);
  const [waitingN, unchecked, ready, stale, refused, today, unreported] = await Promise.all([
    n(waiting()),
    n(and(waiting(), isNull(v.iysStatus))),
    n(sendable(now)),
    n(and(waiting(), eq(v.iysStatus, "onay"), or(isNull(v.iysCheckedAt), lte(v.iysCheckedAt, freshFrom(now))))),
    n(eq(v.iysStatus, "ret")),
    n(and(eq(v.source, "admin"), gte(v.emailSentAt, trDayStart(now)))),
    db.$count(s.marketingOptouts, and(isNotNull(s.marketingOptouts.email), isNull(s.marketingOptouts.iysReportedAt))),
  ]);
  return { waiting: waitingN, unchecked, ready, stale, refused, today, unreported };
}

/** İYS'ye yüklenecek adresler: henüz denetlenmemiş ya da denetimi eskimiş olanlar. */
export async function invitesToCheck(now = new Date()) {
  const rows = await db.selectDistinct({ email: v.email }).from(v).where(and(waiting(), or(isNull(v.iysStatus), and(eq(v.iysStatus, "onay"), lte(v.iysCheckedAt, freshFrom(now)))))).orderBy(asc(v.email));
  return rows.map((r) => r.email!);
}

/** İYS listesini davetlere işler. Listede olmayan adresin durumu değişmez. */
export async function applyIysResult(rows: IysRow[], now = new Date()) {
  const count = { onay: 0, ret: 0 };
  for (const status of ["onay", "ret"] as const) {
    const emails = rows.filter((r) => r.status === status).map((r) => r.email);
    for (let i = 0; i < emails.length; i += 500) {
      const hit = await db.update(v).set({ iysStatus: status, iysCheckedAt: now }).where(and(eq(v.source, "admin"), inArray(v.email, emails.slice(i, i + 500)))).returning({ id: v.id });
      count[status] += hit.length;
    }
  }
  return count;
}

/** Sıradaki davetleri gönderir; kendisinden teklif beklenen firma önce gelir. Her satır önce üstlenilir; aynı anda iki süreç çalışsa da firmaya tek e-posta gider. */
export async function sendQueuedInvites(limit: number, now = new Date()): Promise<{ sent: number; failed: number; stopped: string | null }> {
  const rows = await db.select({ id: v.id, code: v.code }).from(v).where(sendable(now)).orderBy(sql`${v.directoryFirmId} is null`, asc(v.createdAt), asc(v.id)).limit(limit);
  let sent = 0;
  let failed = 0;
  for (const r of rows) {
    const [claimed] = await db.update(v).set({ emailSentAt: new Date() }).where(and(eq(v.id, r.id), sendable(now))).returning({ id: v.id });
    if (!claimed) continue;
    // Günlük sınır yukarıda hesaplandı; üstlenilen satır sayıma girdiği için burada yeniden denetlenmez
    const res = await sendInviteEmail(r.code, { force: true });
    if (res.ok) {
      sent++;
      continue;
    }
    await db.update(v).set({ emailSentAt: null, ...(res.reason === "temporary" ? {} : { emailError: res.message }) }).where(eq(v.id, r.id));
    if (res.reason === "temporary") return { sent, failed, stopped: res.message };
    failed++;
  }
  return { sent, failed, stopped: null };
}

/** Zamanlayıcının davet turu. Kapalıysa ya da denetlenmiş adres yoksa hiçbir şey göndermez. */
export async function runAutoInvites(now = new Date()): Promise<number> {
  const settings = await getAutoInviteSettings();
  await remindUnreported(settings.ownerId);
  if (!settings.enabled) return 0;
  const sentToday = await db.$count(v, and(eq(v.source, "admin"), gte(v.emailSentAt, trDayStart(now))));
  const due = Math.min(invitesDueNow(settings, sentToday, now), DAILY_INVITE_EMAIL_LIMIT - (await invitesEmailedToday()));
  if (due <= 0) return 0;
  const r = await sendQueuedInvites(due, now);
  if (!settings.ownerId) return r.sent;
  if (r.stopped) await notifyOnce(settings.ownerId, 1, { type: "auto_invite_stopped", title: "Davet e-postaları gönderilemiyor", body: `E-posta servisi davetleri kabul etmedi. Sıra korunuyor ve kendiliğinden yeniden denenecek. Yanıt: ${r.stopped}`, link: LINK });
  else if (!r.sent && !r.failed) {
    const st = await autoInviteStats(now);
    if (st.stale + st.unchecked > 0) await notifyOnce(settings.ownerId, 7, { type: "auto_invite_iys", title: "Davet sırası İYS denetimi bekliyor", body: `${st.stale + st.unchecked} firma adresinin İYS'de denetlenmesi gerekiyor. Güncel listeyi yükleyince davetler kaldığı yerden devam eder.`, link: LINK });
  }
  return r.sent;
}

/** "Bir daha gönderme" diyenler 3 iş günü içinde İYS'ye bildirilmelidir. */
async function remindUnreported(ownerId: string | null) {
  if (!ownerId) return;
  const o = s.marketingOptouts;
  const n = await db.$count(o, and(isNotNull(o.email), isNull(o.iysReportedAt)));
  if (n) await notifyOnce(ownerId, 1, { type: "iys_optout", title: "İYS'ye bildirilecek ret var", body: `${n} kişi davet almak istemediğini bildirdi. Bu retler 3 iş günü içinde İYS'ye işlenmelidir. Listeyi indirip yükleyin, sonra "Bildirdim" deyin.`, link: LINK });
}

export async function unreportedOptouts() {
  const o = s.marketingOptouts;
  return db.select({ id: o.id, email: o.email, at: o.createdAt }).from(o).where(and(isNotNull(o.email), isNull(o.iysReportedAt))).orderBy(asc(o.createdAt));
}
