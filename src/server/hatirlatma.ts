import "server-only";
import { and, eq, gt, gte, inArray, lt, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { audit } from "@/lib/audit";
import { formatDate, formatTime } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { notify } from "./notify";

/** Hatırlatmaların çıktığı saat (Türkiye) */
export const REMINDER_HOUR = 9;
/** Tek çalışmada en çok bu kadar bildirim gönderilir; kalanlar beş dakika sonraki çalışmada devam eder. */
const PER_RUN = 40;
const DAY = 86_400_000;

type Reminder = { userId: string; type: "appointment_soon" | "fitting" | "payment_due" | "bid_expiring"; title: string; body: string; link: string };

const list = (lines: string[]) => lines.slice(0, 10).join("\n") + (lines.length > 10 ? `\nve ${lines.length - 10} kayıt daha` : "");

function groupBy<T>(rows: T[], key: (r: T) => string) {
  const m = new Map<string, T[]>();
  for (const r of rows) m.set(key(r), [...(m.get(key(r)) ?? []), r]);
  return m;
}

/** Yarının işleri, vadeleri ve süresi dolacak teklifleri. Her kişiye konu başına tek bildirim çıkar. */
export async function collectReminders(day: string): Promise<Reminder[]> {
  const from = new Date(new Date(`${day}T00:00:00+03:00`).getTime() + DAY);
  const to = new Date(from.getTime() + DAY);
  const tomorrow = new Date(from.getTime() + 3 * 3600_000).toISOString().slice(0, 10);
  const out: Reminder[] = [];

  const [jobs, appts, dues, bids, coupleAppts, expenses] = await Promise.all([
    db
      .select({ businessId: s.reservations.businessId, title: s.reservations.title, startsAt: s.reservations.startsAt })
      .from(s.reservations)
      .where(and(inArray(s.reservations.status, ["confirmed", "awaiting_deposit"]), gte(s.reservations.startsAt, from), lt(s.reservations.startsAt, to))),
    db
      .select({ businessId: s.appointments.businessId, business: s.businesses.displayName, coupleId: s.appointments.coupleId, kind: s.appointments.kind, title: s.appointments.title, startsAt: s.appointments.startsAt })
      .from(s.appointments)
      .innerJoin(s.businesses, eq(s.businesses.id, s.appointments.businessId))
      .where(and(eq(s.appointments.status, "scheduled"), gte(s.appointments.startsAt, from), lt(s.appointments.startsAt, to))),
    db
      .select({ businessId: s.paymentSchedules.businessId, label: s.paymentSchedules.label, amount: s.paymentSchedules.amount, title: s.reservations.title })
      .from(s.paymentSchedules)
      .leftJoin(s.reservations, eq(s.reservations.id, s.paymentSchedules.reservationId))
      .where(and(eq(s.paymentSchedules.status, "open"), eq(s.paymentSchedules.dueDate, tomorrow), sql`${s.paymentSchedules.businessId} is not null`, sql`coalesce(${s.reservations.status}::text, '') <> 'cancelled'`)),
    db
      .select({ businessId: s.bids.businessId, business: s.businesses.displayName, requestId: s.requests.id, tenderId: s.tenders.id, coupleId: s.requests.coupleId, couple: s.couples.displayName, total: s.bids.totalAmount })
      .from(s.bids)
      .innerJoin(s.requests, eq(s.requests.id, s.bids.requestId))
      .innerJoin(s.couples, eq(s.couples.id, s.requests.coupleId))
      .innerJoin(s.businesses, eq(s.businesses.id, s.bids.businessId))
      .leftJoin(s.tenders, and(eq(s.tenders.requestId, s.bids.requestId), eq(s.tenders.businessId, s.bids.businessId)))
      .where(and(eq(s.bids.status, "submitted"), eq(s.requests.status, "open"), gte(s.bids.validUntil, from), lt(s.bids.validUntil, to))),
    db
      .select({ coupleId: s.weddingProjects.coupleId, area: s.coupleAppointments.area, title: s.coupleAppointments.title, time: s.coupleAppointments.time, place: s.coupleAppointments.place })
      .from(s.coupleAppointments)
      .innerJoin(s.weddingProjects, eq(s.weddingProjects.id, s.coupleAppointments.projectId))
      .where(and(eq(s.coupleAppointments.date, tomorrow), eq(s.coupleAppointments.done, false))),
    db
      .select({
        coupleId: s.weddingProjects.coupleId,
        title: s.expenses.title,
        visibility: s.expenses.visibility,
        ownerUserId: s.expenses.ownerUserId,
        left: sql<number>`coalesce(${s.expenses.contractAmount}, ${s.expenses.plannedAmount}) - coalesce((select sum(case when p.kind = 'refund' then -p.amount else p.amount end) from payments p where p.expense_id = ${s.expenses.id}), 0)`.mapWith(Number),
      })
      .from(s.expenses)
      .innerJoin(s.weddingProjects, eq(s.weddingProjects.id, s.expenses.projectId))
      .where(and(eq(s.expenses.dueDate, tomorrow), sql`${s.expenses.status} <> 'cancelled'`)),
  ]);

  const businessIds = [...new Set([...jobs, ...appts, ...dues, ...bids].map((r) => r.businessId!))];
  const coupleIds = [...new Set([...appts, ...bids, ...coupleAppts, ...expenses].flatMap((r) => (r.coupleId ? [r.coupleId] : [])))];
  const [members, partners] = await Promise.all([
    businessIds.length ? db.select({ businessId: s.businessMembers.businessId, userId: s.businessMembers.userId, role: s.businessMembers.role }).from(s.businessMembers).where(inArray(s.businessMembers.businessId, businessIds)) : [],
    coupleIds.length ? db.select({ coupleId: s.coupleMembers.coupleId, userId: s.coupleMembers.userId }).from(s.coupleMembers).where(and(inArray(s.coupleMembers.coupleId, coupleIds), eq(s.coupleMembers.role, "partner"))) : [],
  ]);
  const team = (businessId: string, roles: string[]) => members.filter((m) => m.businessId === businessId && roles.includes(m.role)).map((m) => m.userId);
  const couple = (coupleId: string) => partners.filter((m) => m.coupleId === coupleId).map((m) => m.userId);
  const send = (users: string[], r: Omit<Reminder, "userId">) => users.forEach((userId) => out.push({ userId, ...r }));

  // Firma: yarının işleri ve randevuları tek bildirimde
  for (const [businessId, rows] of groupBy([...jobs.map((j) => ({ ...j, job: true })), ...appts.map((a) => ({ ...a, job: false }))], (r) => r.businessId)) {
    const sorted = [...rows].sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());
    const nJobs = rows.filter((r) => r.job).length;
    const nAppts = rows.length - nJobs;
    send(team(businessId, ["owner", "manager", "staff"]), {
      type: "appointment_soon",
      title: rows.length === 1 ? `Yarın ${formatTime(sorted[0].startsAt)}: ${sorted[0].title}` : `Yarın ${[nJobs && `${nJobs} işiniz`, nAppts && `${nAppts} randevunuz`].filter(Boolean).join(" ve ")} var`,
      body: `${formatDate(tomorrow, { day: "numeric", month: "long", weekday: "long" })}\n${list(sorted.map((r) => `${formatTime(r.startsAt)} ${r.title}`))}`,
      link: `/isletme/bugun?gun=${tomorrow}`,
    });
  }
  // Firma: yarın vadesi gelen taksitler
  for (const [businessId, rows] of groupBy(dues, (r) => r.businessId!)) {
    const sum = rows.reduce((a, r) => a + r.amount, 0);
    send(team(businessId, ["owner", "manager", "accountant"]), {
      type: "payment_due",
      title: `Yarın vadesi gelen ${rows.length === 1 ? "ödeme" : `${rows.length} ödeme`}: ${formatTRY(sum)}`,
      body: list(rows.map((r) => `${r.title ? `${r.title} · ` : ""}${r.label}: ${formatTRY(r.amount)}`)),
      link: "/isletme/finans/odeme-plani",
    });
  }
  // Süresi yarın dolacak teklifler: firma ve çift
  for (const [businessId, rows] of groupBy(bids, (r) => r.businessId)) {
    send(team(businessId, ["owner", "manager"]), {
      type: "bid_expiring",
      title: rows.length === 1 ? `Teklifinizin süresi yarın doluyor: ${rows[0].couple}` : `${rows.length} teklifinizin süresi yarın doluyor`,
      body: `Çift henüz karar vermedi. Kısa bir mesaj yazabilir ya da teklifi yenileyebilirsiniz.\n${list(rows.map((r) => `${r.couple}: ${formatTRY(r.total)}`))}`,
      link: rows.length === 1 && rows[0].tenderId ? `/isletme/teklifler/${rows[0].tenderId}` : "/isletme/teklifler",
    });
  }
  for (const [coupleId, rows] of groupBy(bids, (r) => r.coupleId)) {
    send(couple(coupleId), {
      type: "bid_expiring",
      title: rows.length === 1 ? `${rows[0].business} teklifinin süresi yarın doluyor` : `${rows.length} teklifin süresi yarın doluyor`,
      body: `Karar vermediyseniz teklifleri karşılaştırabilir ya da firmaya soru sorabilirsiniz.\n${list(rows.map((r) => `${r.business}: ${formatTRY(r.total)}`))}`,
      link: new Set(rows.map((r) => r.requestId)).size === 1 ? `/panel/teklifler/${rows[0].requestId}` : "/panel/teklifler",
    });
  }
  // Çift: yarınki provalar ve randevular
  const mine = [
    ...coupleAppts.map((a) => ({ coupleId: a.coupleId, fitting: a.area === "prova", text: [a.time, a.title, a.place].filter(Boolean).join(" · "), link: a.area === "prova" ? "/panel/provalar" : "/panel/nikah" })),
    ...appts.filter((a) => a.coupleId).map((a) => ({ coupleId: a.coupleId!, fitting: a.kind === "fitting", text: `${formatTime(a.startsAt)} · ${a.title} · ${a.business}`, link: a.kind === "fitting" ? "/panel/provalar" : "/panel" })),
  ];
  for (const rows of groupBy(mine, (r) => `${r.coupleId}:${r.fitting}`).values()) {
    const { coupleId, fitting, link } = rows[0];
    send(couple(coupleId), {
      type: fitting ? "fitting" : "appointment_soon",
      title: rows.length === 1 ? `Yarın ${fitting ? "provanız" : "randevunuz"} var: ${rows[0].text}`.slice(0, 200) : `Yarın ${rows.length} ${fitting ? "provanız" : "randevunuz"} var`,
      body: list(rows.map((r) => r.text)),
      link,
    });
  }
  // Çift: yarın son günü olan ödemeler (yalnız kendine görünen harcama yalnız sahibine gider)
  for (const [userId, rows] of groupBy(
    expenses.filter((e) => e.left > 0).flatMap((e) => (e.visibility === "shared" ? couple(e.coupleId) : [e.ownerUserId]).map((u) => ({ u, ...e }))),
    (r) => r.u,
  )) {
    out.push({
      userId,
      type: "payment_due",
      title: rows.length === 1 ? `Yarın ödeme günü: ${rows[0].title}`.slice(0, 200) : `Yarın ${rows.length} ödemenizin günü`,
      body: list(rows.map((r) => `${r.title}: kalan ${formatTRY(r.left)}`)),
      link: "/panel/odemeler",
    });
  }
  return out;
}

/**
 * Beş dakikalık zamanlayıcı çağırır; saat 09.00'dan sonra günde bir kez çalışır. Yarıda kalırsa sonraki çalışmada
 * aynı kişiye aynı başlık ikinci kez gönderilmeden kaldığı yerden devam eder.
 */
export async function runReminders(now = new Date()): Promise<number> {
  const tr = new Date(now.getTime() + 3 * 3600_000).toISOString();
  const day = tr.slice(0, 10);
  if (Number(tr.slice(11, 13)) < REMINDER_HOUR) return 0;
  const [done] = await db.select({ id: s.auditLogs.id }).from(s.auditLogs).where(and(eq(s.auditLogs.entityType, "reminder"), eq(s.auditLogs.entityId, day))).limit(1);
  if (done) return 0;
  const all = await collectReminders(day);
  const users = [...new Set(all.map((r) => r.userId))];
  const start = new Date(`${day}T00:00:00+03:00`);
  const sent = new Set(
    users.length
      ? (await db.select({ u: s.notifications.userId, t: s.notifications.type, title: s.notifications.title }).from(s.notifications).where(and(inArray(s.notifications.userId, users), gt(s.notifications.createdAt, start)))).map((r) => `${r.u}|${r.t}|${r.title}`)
      : [],
  );
  const left = all.map((r) => ({ ...r, title: r.title.slice(0, 200) })).filter((r) => !sent.has(`${r.userId}|${r.type}|${r.title}`));
  let n = 0;
  for (const { userId, ...r } of left.slice(0, PER_RUN)) {
    await notify(userId, r)
      .then(() => n++)
      .catch((e) => console.error("[hatirlatma] gönderilemedi", e instanceof Error ? e.message : e));
  }
  if (left.length <= PER_RUN) await audit({ actorUserId: null, action: "reminder.done", entityType: "reminder", entityId: day, metadata: { count: all.length } });
  return n;
}
