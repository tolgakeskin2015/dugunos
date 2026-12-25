import "server-only";
import { and, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import { notifications, pushDevices } from "@/db/schema";
import { env } from "@/lib/env";
import { pushPath, pushText, type PushNotice } from "@/lib/push-text";

/**
 * Telefon bildirimi (Firebase Cloud Messaging HTTP v1, ücretsiz). Android'e doğrudan, iPhone'a Apple üzerinden ulaşır.
 * FCM_SERVICE_ACCOUNT tanımlı değilse hiçbir şey yapmaz; sistem içi bildirim ve e-posta bundan etkilenmez.
 */
type Account = { project_id: string; client_email: string; private_key: string };

function account(): Account | null {
  if (!env.FCM_SERVICE_ACCOUNT) return null;
  try {
    const a = JSON.parse(env.FCM_SERVICE_ACCOUNT) as Partial<Account>;
    if (a.project_id && a.client_email && a.private_key) return a as Account;
  } catch {}
  console.error("[telefon-bildirimi] FCM_SERVICE_ACCOUNT okunamadı");
  return null;
}

const b64url = (data: string | ArrayBuffer) => Buffer.from(data as never).toString("base64url");

let cached: { token: string; until: number; email: string } | null = null;

/** Hizmet hesabıyla bir saatlik Google erişim anahtarı alır; süresi dolana kadar yeniden kullanılır. */
async function accessToken(a: Account): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  if (cached && cached.email === a.client_email && cached.until > now + 120) return cached.token;
  const claims = { iss: a.client_email, scope: "https://www.googleapis.com/auth/firebase.messaging", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3600 };
  const unsigned = `${b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }))}.${b64url(JSON.stringify(claims))}`;
  const der = Buffer.from(a.private_key.replace(/-----[^-]+-----|\s/g, ""), "base64");
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned));
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: `${unsigned}.${b64url(signature)}` }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`Google erişim anahtarı alınamadı (${res.status})`);
  const body = (await res.json()) as { access_token: string; expires_in?: number };
  cached = { token: body.access_token, until: now + (body.expires_in ?? 3600), email: a.client_email };
  return body.access_token;
}

const post = (a: Account, token: string, body: object) =>
  fetch(`https://fcm.googleapis.com/v1/projects/${a.project_id}/messages:send`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });

/** Anahtarın bildirim göndermeye yettiğini Google'a sorar; kimseye bildirim gitmez (validate_only). */
export async function checkPush(): Promise<{ ok: boolean; message: string }> {
  if (!env.FCM_SERVICE_ACCOUNT) return { ok: false, message: "Bildirim anahtarı tanımlı değil." };
  const a = account();
  if (!a) return { ok: false, message: "Bildirim anahtarı okunamadı. Dosyanın tamamı yapıştırılmamış olabilir." };
  try {
    const res = await post(a, await accessToken(a), { validate_only: true, message: { topic: "baglanti-denetimi", notification: { title: "Denetim" } } });
    if (res.ok) return { ok: true, message: "Bildirim bağlantısı çalışıyor." };
    return { ok: false, message: `Google bildirimi kabul etmedi (${res.status}).` };
  } catch (e) {
    console.error("[telefon-bildirimi] denetim", e instanceof Error ? e.message : e);
    return { ok: false, message: "Bildirim anahtarı Google'da doğrulanamadı." };
  }
}

/** Kişinin bildirim izni verdiği bütün telefonlarına gönderir. Uygulamanın silindiği telefonların kaydı temizlenir. */
export async function sendPush(userId: string, n: PushNotice): Promise<number> {
  const a = account();
  if (!a) return 0;
  const devices = await db.select({ id: pushDevices.id, token: pushDevices.token }).from(pushDevices).where(eq(pushDevices.userId, userId)).limit(10);
  if (!devices.length) return 0;
  const [token, unread] = await Promise.all([accessToken(a), db.$count(notifications, and(eq(notifications.userId, userId), isNull(notifications.readAt)))]);
  const notification = pushText(n);
  let sent = 0;
  for (const d of devices) {
    const res = await post(a, token, {
      message: {
        token: d.token,
        notification,
        data: { link: pushPath(n.link), type: n.type },
        android: { priority: "HIGH", notification: { channel_id: "genel" } },
        apns: { payload: { aps: { sound: "default", badge: unread } } },
      },
    });
    if (res.ok) {
      sent++;
      continue;
    }
    const error = await res.text();
    if (/UNREGISTERED|SENDER_ID_MISMATCH/.test(error) || res.status === 404) await db.delete(pushDevices).where(eq(pushDevices.id, d.id));
    else console.error(`[telefon-bildirimi] gönderilemedi (${res.status})`);
  }
  return sent;
}
