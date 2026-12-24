import "server-only";
import { and, asc, eq, gt, sql } from "drizzle-orm";
import { db } from "@/db";
import { notifications, userProfiles, users } from "@/db/schema";
import { afterResponse } from "./after-response";
import { sendMail } from "./mail";
import { sendPush } from "./push";
import { env } from "@/lib/env";

type Notice = { type: string; title: string; body?: string | null; link?: string | null };
const mailText = (n: Notice) => `${n.body ?? n.title}\n\n${n.link ? env.APP_URL + n.link : ""}`;

/**
 * Yanıttan sonra, aynı isteğin e-postaları sırayla: on firmaya giden bir talep ne çifti bekletir ne de
 * servisin saniyelik sınırına takılır. (Workers'ta sözler istekler arasında paylaşılamaz, bu yüzden sıra isteğe bağlıdır.)
 */
const queues = new WeakMap<object, Promise<void>>();
function enqueue(task: () => Promise<void>) {
  const cf = (globalThis as Record<symbol, { ctx?: object } | undefined>)[Symbol.for("__cloudflare-context__")];
  const key = cf?.ctx ?? globalThis;
  const next = (queues.get(key) ?? Promise.resolve()).then(task).catch((e) => console.error("[bildirim] e-posta sırası", e instanceof Error ? e.message : e));
  queues.set(key, next);
  return next;
}

/**
 * Sistem içi bildirim oluşturur; kullanıcının tercihine göre e-posta da gönderir.
 * Bildirim hemen kaydedilir, e-posta yanıttan sonra gider. Gitmezse zamanlayıcı yeniden dener (retryNotificationMails).
 * Ticari iletiler (isCommercial) ayrı izin gerektirir ve burada gönderilmez.
 */
export async function notify(userId: string, n: { type: string; title: string; body?: string; link?: string }) {
  const [u] = await db
    .select({ email: users.email, prefs: userProfiles.notificationPrefs })
    .from(users)
    .leftJoin(userProfiles, eq(userProfiles.userId, users.id))
    .where(eq(users.id, userId));
  if (!u) return;
  const emailOn = u.prefs?.email?.[n.type] ?? true;
  const [row] = await db
    .insert(notifications)
    .values({ userId, type: n.type, title: n.title, body: n.body, link: n.link, channels: { email: emailOn ? "queued" : "skipped" } })
    .returning({ id: notifications.id });
  if (u.prefs?.push?.[n.type] ?? true) await afterResponse(() => sendPush(userId, n));
  if (emailOn) await afterResponse(() => enqueue(() => deliver(row.id, u.email, n).then(() => undefined)));
}

async function deliver(id: string, to: string, n: Notice) {
  const state = await sendMail({ to, subject: n.title, text: mailText(n) }).then(
    (r) => (r.delivered ? "sent" : "logged"),
    (e) => {
      console.error("[bildirim] e-posta gönderilemedi", e instanceof Error ? e.message : e);
      return "failed";
    },
  );
  await setState(id, state);
  return state;
}

const MAX_TRIES = 5;
const emailState = sql`${notifications.channels}->>'email'`;
const tries = sql`coalesce((${notifications.channels}->>'tries')::int, 0)`;
const setState = (id: string, state: string) => db.update(notifications).set({ channels: sql`${notifications.channels} || jsonb_build_object('email', ${state}::text)` }).where(eq(notifications.id, id));

/**
 * Gönderilemeyen bildirim e-postalarını yeniden dener: 10, 30, 70… dakika sonra, en fazla 5 kez ve 24 saat içinde.
 * "queued" kalan satır, süreç yanıttan sonra kesildiği için hiç denenmemiş e-postadır.
 * Satır önce "retrying" yapılır; iki zamanlayıcı aynı anda çalışsa da e-posta iki kez gitmez.
 */
export async function retryNotificationMails(now = new Date(), limit = 10) {
  const waiting = sql`${emailState} in ('failed', 'queued')`;
  const due = await db
    .select({ id: notifications.id })
    .from(notifications)
    .where(
      and(
        waiting,
        gt(notifications.createdAt, new Date(now.getTime() - 24 * 3600_000)),
        sql`${tries} < ${MAX_TRIES}`,
        sql`${notifications.createdAt} + make_interval(mins => (10 * (power(2, ${tries} + 1) - 1))::int) <= ${now.toISOString()}::timestamptz`,
      ),
    )
    .orderBy(asc(notifications.createdAt))
    .limit(limit);
  let sent = 0;
  for (const { id } of due) {
    const [n] = await db
      .update(notifications)
      .set({ channels: sql`${notifications.channels} || jsonb_build_object('email', 'retrying', 'tries', (${tries} + 1)::text)` })
      .where(and(eq(notifications.id, id), waiting))
      .returning();
    if (!n) continue;
    const [u] = await db.select({ email: users.email, status: users.status }).from(users).where(eq(users.id, n.userId));
    if (u?.status !== "active") {
      await setState(id, "skipped");
      continue;
    }
    const state = await deliver(id, u.email, n);
    if (state === "sent") sent++;
    // Servis hâlâ kabul etmiyorsa kalanlar sonraki tura bırakılır
    if (state === "failed") break;
  }
  return sent;
}

/** Verilen andan bu yana e-posta teslimi (yönetim panosu ve sabah özeti). */
export async function notificationMailStats(from: Date) {
  const [r] = await db
    .select({ sent: sql<number>`count(*) filter (where ${emailState} = 'sent')`.mapWith(Number), failed: sql<number>`count(*) filter (where ${emailState} in ('failed', 'retrying'))`.mapWith(Number) })
    .from(notifications)
    .where(gt(notifications.createdAt, from));
  return r;
}
