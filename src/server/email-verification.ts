import "server-only";
import { and, eq, gt, isNull } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { randomToken, sha256 } from "@/lib/crypto";
import { env } from "@/lib/env";
import { sendMail } from "@/server/mail";

/** Doğrulama bağlantısının geçerlilik süresi: 48 saat. */
export const EMAIL_VERIFY_TTL_MS = 48 * 3600_000;

/**
 * E-posta doğrulama bağlantısı oluşturur ve gönderir. Gönderim hatası kaydı veya oturumu bozmaz:
 * kullanıcı panelden yeniden gönderebilir. Gönderildiyse true döner.
 */
export async function sendVerificationEmail(user: { id: string; email: string; firstName?: string | null }): Promise<boolean> {
  try {
    // Önceki kullanılmamış bağlantılar geçersiz olur; yalnızca son gönderilen bağlantı çalışır.
    await db
      .update(s.authTokens)
      .set({ usedAt: new Date() })
      .where(and(eq(s.authTokens.userId, user.id), eq(s.authTokens.purpose, "email_verify"), isNull(s.authTokens.usedAt)));
    const token = randomToken(32);
    await db.insert(s.authTokens).values({ userId: user.id, purpose: "email_verify", tokenHash: sha256(token), expiresAt: new Date(Date.now() + EMAIL_VERIFY_TTL_MS) });
    const hello = user.firstName ? `Merhaba ${user.firstName},` : "Merhaba,";
    const r = await sendMail({
      to: user.email,
      subject: "DüğünOS e-posta adresinizi doğrulayın",
      text: `${hello}\n\nDüğünOS hesabınızı oluşturduğunuz için teşekkürler. E-posta adresinizi doğrulamak için aşağıdaki bağlantıya tıklayın (48 saat geçerlidir):\n${env.APP_URL}/e-posta-dogrula/${token}\n\nBu hesabı siz oluşturmadıysanız bu e-postayı yok sayabilirsiniz.`,
    });
    return r.delivered;
  } catch (e) {
    console.error("[mail] doğrulama e-postası gönderilemedi", e instanceof Error ? e.message : String(e));
    return false;
  }
}

/** Bağlantıdaki belirteci doğrular; geçerliyse hesabın e-postasını doğrulanmış işaretler. */
export async function consumeVerificationToken(token: string): Promise<"ok" | "invalid"> {
  if (!/^[A-Za-z0-9_-]{20,200}$/.test(token)) return "invalid";
  const [row] = await db
    .select()
    .from(s.authTokens)
    .where(and(eq(s.authTokens.tokenHash, sha256(token)), eq(s.authTokens.purpose, "email_verify"), isNull(s.authTokens.usedAt), gt(s.authTokens.expiresAt, new Date())))
    .limit(1);
  if (!row) return "invalid";
  await db.transaction(async (tx) => {
    await tx.update(s.authTokens).set({ usedAt: new Date() }).where(eq(s.authTokens.id, row.id));
    await tx.update(s.users).set({ emailVerifiedAt: new Date() }).where(and(eq(s.users.id, row.userId), isNull(s.users.emailVerifiedAt)));
  });
  return "ok";
}
