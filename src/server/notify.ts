import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { notifications, userProfiles, users } from "@/db/schema";
import { sendMail } from "./mail";
import { env } from "@/lib/env";

/**
 * Sistem içi bildirim oluşturur; kullanıcının tercihine göre e-posta da gönderir.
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
  let channel = "skipped";
  if (emailOn) {
    const r = await sendMail({ to: u.email, subject: n.title, text: `${n.body ?? n.title}\n\n${n.link ? env.APP_URL + n.link : ""}` }).catch(() => ({ delivered: false }));
    channel = r.delivered ? "sent" : "logged";
  }
  await db.insert(notifications).values({ userId, type: n.type, title: n.title, body: n.body, link: n.link, channels: { email: channel } });
}
