import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { and, eq, gt, lt } from "drizzle-orm";
import { db } from "@/db";
import { sessions, userProfiles, users } from "@/db/schema";
import { randomToken, sha256 } from "@/lib/crypto";
import { env } from "@/lib/env";
import { requestMeta } from "@/lib/request";

export const SESSION_COOKIE = "dos_session";
const SESSION_DAYS = 30;

export async function createSession(userId: string, opts: { mfaPassed: boolean }) {
  const token = randomToken(32);
  const { ip, userAgent } = await requestMeta();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 864e5);
  await db.insert(sessions).values({ userId, tokenHash: sha256(token), mfaPassed: opts.mfaPassed, expiresAt, ip, userAgent });
  setSessionCookie(await cookies(), token, expiresAt);
}

function setSessionCookie(jar: Awaited<ReturnType<typeof cookies>>, token: string, expires: Date) {
  jar.set(SESSION_COOKIE, token, { httpOnly: true, secure: env.APP_URL.startsWith("https://"), sameSite: "lax", path: "/", expires });
}

/** Uygulamayı kullanan kişi her ay yeniden giriş yapmasın: oturumun yarısı geçtiyse 30 gün uzatılır. */
export async function renewSession(sessionId: string) {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return false;
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 864e5);
  const [row] = await db
    .update(sessions)
    .set({ expiresAt, lastSeenAt: new Date() })
    .where(and(eq(sessions.id, sessionId), eq(sessions.tokenHash, sha256(token)), gt(sessions.expiresAt, new Date()), lt(sessions.expiresAt, new Date(Date.now() + (SESSION_DAYS / 2) * 864e5))))
    .returning({ id: sessions.id });
  if (!row) return false;
  setSessionCookie(jar, token, expiresAt);
  return true;
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await db.delete(sessions).where(eq(sessions.tokenHash, sha256(token)));
  jar.delete(SESSION_COOKIE);
}

export async function destroyAllSessions(userId: string) {
  await db.delete(sessions).where(eq(sessions.userId, userId));
}

export type Viewer = {
  id: string;
  email: string;
  accountType: "couple" | "business" | "admin";
  firstName: string;
  lastName: string;
  totpEnabled: boolean;
  emailVerified: boolean;
  sessionId: string;
  mfaPassed: boolean;
};

/** Geçerli oturumu (istek başına bir kez) okur. Askıya alınmış/silinmiş hesaplar için null döner. */
export const getSessionViewer = cache(async (): Promise<Viewer | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const rows = await db
    .select({
      sessionId: sessions.id,
      mfaPassed: sessions.mfaPassed,
      id: users.id,
      email: users.email,
      accountType: users.accountType,
      status: users.status,
      totpEnabled: users.totpEnabled,
      emailVerifiedAt: users.emailVerifiedAt,
      firstName: userProfiles.firstName,
      lastName: userProfiles.lastName,
    })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .leftJoin(userProfiles, eq(userProfiles.userId, users.id))
    .where(and(eq(sessions.tokenHash, sha256(token)), gt(sessions.expiresAt, new Date())))
    .limit(1);
  const r = rows[0];
  if (!r || r.status !== "active") return null;
  return {
    id: r.id,
    email: r.email,
    accountType: r.accountType,
    firstName: r.firstName ?? "",
    lastName: r.lastName ?? "",
    totpEnabled: r.totpEnabled,
    emailVerified: r.emailVerifiedAt != null,
    sessionId: r.sessionId,
    mfaPassed: r.mfaPassed,
  };
});
