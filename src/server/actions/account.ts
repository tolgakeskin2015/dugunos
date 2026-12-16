"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, isNull } from "drizzle-orm";
import QRCode from "qrcode";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { verifyPassword } from "@/lib/auth/password";
import { destroySession } from "@/lib/auth/session";
import { generateTotpSecret, otpauthUrl, verifyTotp } from "@/lib/auth/totp";
import { decrypt, encrypt } from "@/lib/crypto";
import { audit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";
import { getViewer } from "@/server/authz";

async function me() {
  const v = await getViewer();
  if (!v) redirect("/giris");
  return v;
}

/** 2FA kurulumu: yeni anahtar üretir (henüz etkin değil), QR kodunu döndürür. */
export async function startTotpSetup(_: ActionState): Promise<ActionState> {
  const v = await me();
  const secret = generateTotpSecret();
  await db.update(s.users).set({ totpSecretEnc: encrypt(secret), totpEnabled: false }).where(eq(s.users.id, v.id));
  const qr = await QRCode.toDataURL(otpauthUrl(secret, v.email), { margin: 1, width: 200 });
  return { ok: true, data: { qr, secret } };
}

export async function confirmTotp(_: ActionState, fd: FormData): Promise<ActionState> {
  const v = await me();
  if (!(await rateLimit(`totp-setup:${v.id}`, 10, 600))) return { error: "Çok fazla deneme." };
  const [u] = await db.select().from(s.users).where(eq(s.users.id, v.id));
  if (!u.totpSecretEnc) return { error: "Önce kurulumu başlatın." };
  if (!verifyTotp(decrypt(u.totpSecretEnc), String(fd.get("code") ?? "").trim())) return { error: "Kod hatalı. Uygulamadaki güncel kodu girin." };
  await db.update(s.users).set({ totpEnabled: true }).where(eq(s.users.id, v.id));
  await audit({ actorUserId: v.id, action: "auth.2fa_enabled", entityType: "user", entityId: v.id });
  revalidatePath("/", "layout");
  return { ok: true, message: "İki aşamalı doğrulama etkinleştirildi." };
}

export async function disableTotp(_: ActionState, fd: FormData): Promise<ActionState> {
  const v = await me();
  const [u] = await db.select().from(s.users).where(eq(s.users.id, v.id));
  if (!(await verifyPassword(u.passwordHash, String(fd.get("password") ?? "")))) return { error: "Şifre hatalı." };
  await db.update(s.users).set({ totpEnabled: false, totpSecretEnc: null }).where(eq(s.users.id, v.id));
  await audit({ actorUserId: v.id, action: "auth.2fa_disabled", entityType: "user", entityId: v.id });
  revalidatePath("/", "layout");
  return { ok: true, message: "İki aşamalı doğrulama kapatıldı." };
}


export async function saveNotificationPrefs(_: ActionState, fd: FormData): Promise<ActionState> {
  const v = await me();
  const types = fd.getAll("types").map(String);
  const email: Record<string, boolean> = {};
  for (const t of types) email[t] = fd.get(`email_${t}`) === "on";
  await db.update(s.userProfiles).set({ notificationPrefs: { email } }).where(eq(s.userProfiles.userId, v.id));
  // Ticari ileti izni ayrı tutulur (Bölüm 32)
  const marketing = fd.get("marketing") === "on";
  await db.insert(s.consentRecords).values({ userId: v.id, consentType: "ticari_ileti", version: "tercih", granted: marketing });
  return { ok: true, message: "Bildirim tercihleri kaydedildi." };
}

/** KVKK: hesap ve veri silme talebi. Hesap hemen kapatılır; kalıcı silme yasal saklama süreleri sonrası yapılır. */
export async function requestAccountDeletion(_: ActionState, fd: FormData): Promise<ActionState> {
  const v = await me();
  const [u] = await db.select().from(s.users).where(eq(s.users.id, v.id));
  if (!(await verifyPassword(u.passwordHash, String(fd.get("password") ?? "")))) return { error: "Şifre hatalı." };
  await db.transaction(async (tx) => {
    await tx.update(s.users).set({ status: "deleted", deletionRequestedAt: new Date() }).where(eq(s.users.id, v.id));
    await tx.insert(s.supportTickets).values({ openedBy: v.id, kind: "kvkk_talebi", subject: "Hesap ve veri silme talebi", body: "Kullanıcı hesap ve kişisel verilerinin silinmesini talep etti." });
    await tx.delete(s.sessions).where(eq(s.sessions.userId, v.id));
  });
  await audit({ actorUserId: v.id, action: "kvkk.deletion_requested", entityType: "user", entityId: v.id, sensitive: true });
  await destroySession();
  redirect("/?hesap=kapatildi");
}

export async function markNotificationsRead() {
  const v = await me();
  await db.update(s.notifications).set({ readAt: new Date() }).where(and(eq(s.notifications.userId, v.id), isNull(s.notifications.readAt)));
  revalidatePath("/", "layout");
}
