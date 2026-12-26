"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, inArray, isNull, ne } from "drizzle-orm";
import { z } from "zod";
import QRCode from "qrcode";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { hashPassword, passwordProblems, verifyPassword } from "@/lib/auth/password";
import { destroySession } from "@/lib/auth/session";
import { generateTotpSecret, otpauthUrl, verifyTotp } from "@/lib/auth/totp";
import { decrypt, encrypt } from "@/lib/crypto";
import { audit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";
import { afterResponse } from "@/server/after-response";
import { notifyAdminsLater } from "@/server/admins";
import { getViewer } from "@/server/authz";
import { checkPush, sendPush } from "@/server/push";
import { soloBusinesses } from "@/server/privacy";
import { marketingConsent } from "@/server/queries/consent";

async function me() {
  const v = await getViewer();
  if (!v) redirect("/giris");
  return v;
}

/** 2FA kurulumu: yeni anahtar üretir (henüz etkin değil), QR kodunu döndürür. */
export async function startTotpSetup(): Promise<ActionState> {
  const v = await me();
  // Açık doğrulama ancak şifreyle kapatılır; yeniden kurulum onu sessizce kapatamaz
  if (v.totpEnabled) return { error: "İki aşamalı doğrulama zaten açık. Değiştirmek için önce şifrenizle kapatın." };
  const secret = generateTotpSecret();
  await db.update(s.users).set({ totpSecretEnc: encrypt(secret), totpEnabled: false }).where(eq(s.users.id, v.id));
  const qr = await QRCode.toDataURL(otpauthUrl(secret, v.email), { margin: 1, width: 200 });
  return { ok: true, data: { qr, secret } };
}

export async function confirmTotp(_: ActionState, fd: FormData): Promise<ActionState> {
  const v = await me();
  if (!(await rateLimit(`totp-setup:${v.id}`, 10, 600))) return { error: "Çok fazla deneme." };
  const [u] = await db.select().from(s.users).where(eq(s.users.id, v.id));
  if (u.totpEnabled) return { ok: true, message: "İki aşamalı doğrulama zaten açık." };
  if (!u.totpSecretEnc) return { error: "Önce kurulumu başlatın." };
  if (!verifyTotp(decrypt(u.totpSecretEnc), String(fd.get("code") ?? "").trim())) return { error: "Kod hatalı. Uygulamadaki güncel kodu girin." };
  await db.update(s.users).set({ totpEnabled: true }).where(eq(s.users.id, v.id));
  await audit({ actorUserId: v.id, action: "auth.2fa_enabled", entityType: "user", entityId: v.id });
  revalidatePath("/", "layout");
  return { ok: true, message: "İki aşamalı doğrulama etkinleştirildi." };
}

export async function disableTotp(_: ActionState, fd: FormData): Promise<ActionState> {
  const v = await me();
  if (!(await rateLimit(`pw-check:${v.id}`, 10, 900))) return { error: "Çok fazla deneme. 15 dakika sonra yeniden deneyin." };
  const [u] = await db.select().from(s.users).where(eq(s.users.id, v.id));
  if (!(await verifyPassword(u.passwordHash, String(fd.get("password") ?? "")))) return { error: "Şifre hatalı." };
  await db.update(s.users).set({ totpEnabled: false, totpSecretEnc: null }).where(eq(s.users.id, v.id));
  await audit({ actorUserId: v.id, action: "auth.2fa_disabled", entityType: "user", entityId: v.id });
  revalidatePath("/", "layout");
  return { ok: true, message: "İki aşamalı doğrulama kapatıldı." };
}

/** Kişinin kendi telefonlarına deneme bildirimi gönderir. Telefonu olmayan yönetici yalnızca bağlantıyı denetler. */
export async function testPush(): Promise<ActionState> {
  const v = await me();
  if (!(await rateLimit(`push-test:${v.id}`, 5, 600))) return { error: "Çok fazla deneme. 10 dakika sonra yeniden deneyin." };
  const phones = await db.$count(s.pushDevices, eq(s.pushDevices.userId, v.id));
  if (!phones) {
    if (v.accountType !== "admin") return { error: "Uygulamada bildirimlere izin verdiğiniz bir telefon yok." };
    const r = await checkPush();
    return r.ok ? { ok: true, message: `${r.message} Hesabınıza bağlı telefon olmadığı için bildirim gönderilmedi.` } : { error: r.message };
  }
  const sent = await sendPush(v.id, { type: "test", title: "Deneme bildirimi: telefonunuz bağlı" }).catch(() => 0);
  // Uygulama açıkken bildirim uygulamanın içinde görünür; ikincisi, telefonun kendi bildirim ekranını denemek içindir
  if (sent)
    await afterResponse(async () => {
      await new Promise((r) => setTimeout(r, 10_000));
      await sendPush(v.id, { type: "test", title: "İkinci deneme: bildirimler çalışıyor" });
    });
  return sent ? { ok: true, message: "Birinci bildirim gönderildi, şimdi ekranın üstünde görünür. İkincisi 10 saniye sonra gelecek: hemen telefonun ana ekranına dönün ve bekleyin." } : { error: "Bildirim gönderilemedi. Uygulamayı açıp kapatın ve yeniden deneyin." };
}

/** Şifre değiştirme: bu cihaz açık kalır, diğer bütün oturumlar ve bekleyen sıfırlama bağlantıları kapanır. */
export async function changePassword(_: ActionState, fd: FormData): Promise<ActionState> {
  const v = await me();
  if (!(await rateLimit(`pw-check:${v.id}`, 10, 900))) return { error: "Çok fazla deneme. 15 dakika sonra yeniden deneyin." };
  const next = String(fd.get("newPassword") ?? "");
  const problem = passwordProblems(next);
  if (problem) return { fieldErrors: { newPassword: problem } };
  if (next !== String(fd.get("newPassword2") ?? "")) return { fieldErrors: { newPassword2: "Şifreler aynı değil." } };
  const [u] = await db.select({ hash: s.users.passwordHash }).from(s.users).where(eq(s.users.id, v.id));
  if (!(await verifyPassword(u.hash, String(fd.get("currentPassword") ?? "")))) return { fieldErrors: { currentPassword: "Mevcut şifreniz hatalı." } };
  const passwordHash = await hashPassword(next);
  await db.transaction(async (tx) => {
    await tx.update(s.users).set({ passwordHash }).where(eq(s.users.id, v.id));
    await tx.delete(s.sessions).where(and(eq(s.sessions.userId, v.id), ne(s.sessions.id, v.sessionId)));
    await tx.delete(s.authTokens).where(and(eq(s.authTokens.userId, v.id), eq(s.authTokens.purpose, "password_reset")));
  });
  await audit({ actorUserId: v.id, action: "auth.password_change", entityType: "user", entityId: v.id });
  return { ok: true, message: "Şifreniz değiştirildi. Diğer cihazlardaki oturumlar kapatıldı." };
}

export async function saveNotificationPrefs(_: ActionState, fd: FormData): Promise<ActionState> {
  const v = await me();
  const types = fd.getAll("types").map(String);
  const email: Record<string, boolean> = {};
  const push: Record<string, boolean> = {};
  for (const t of types) {
    email[t] = fd.get(`email_${t}`) === "on";
    push[t] = fd.get(`push_${t}`) === "on";
  }
  const [p] = await db.select({ prefs: s.userProfiles.notificationPrefs }).from(s.userProfiles).where(eq(s.userProfiles.userId, v.id));
  // Telefon sütunu yalnızca uygulamayı kullananlara gösterilir; gösterilmediyse eski tercih korunur
  await db.update(s.userProfiles).set({ notificationPrefs: { ...p?.prefs, email, ...(fd.has("pushShown") ? { push } : {}) } }).where(eq(s.userProfiles.userId, v.id));
  // Ticari ileti izni ayrı tutulur (Bölüm 32); yalnızca değiştiğinde yeni kayıt düşer
  if (fd.has("marketingShown")) {
    const marketing = fd.get("marketing") === "on";
    if (marketing !== (await marketingConsent(v.id))) await db.insert(s.consentRecords).values({ userId: v.id, consentType: "ticari_ileti", version: "tercih", granted: marketing });
  }
  revalidatePath("/", "layout");
  return { ok: true, message: "Bildirim tercihleri kaydedildi." };
}

/** KVKK: hesap ve veri silme talebi. Hesap hemen kapatılır; kalıcı silme yasal saklama süreleri sonrası yapılır. */
export async function requestAccountDeletion(_: ActionState, fd: FormData): Promise<ActionState> {
  const v = await me();
  if (v.accountType === "admin") return { error: "Yönetici hesapları Yetkilendirme sayfasından kapatılır." };
  if (!(await rateLimit(`pw-check:${v.id}`, 10, 900))) return { error: "Çok fazla deneme. 15 dakika sonra yeniden deneyin." };
  const [u] = await db.select().from(s.users).where(eq(s.users.id, v.id));
  if (!(await verifyPassword(u.passwordHash, String(fd.get("password") ?? "")))) return { error: "Şifre hatalı." };
  // Yanıtlayacak kimsesi kalmayan firma yayında durup teklif almasın
  const live = (await soloBusinesses(v.id)).filter((b) => b.status === "approved" || b.status === "pending");
  await db.transaction(async (tx) => {
    if (live.length) await tx.update(s.businesses).set({ status: "suspended", rejectionReason: "Firma sahibi hesabını kapattı." }).where(inArray(s.businesses.id, live.map((b) => b.id)));
    await tx.update(s.users).set({ status: "deleted", deletionRequestedAt: new Date() }).where(eq(s.users.id, v.id));
    await tx.insert(s.supportTickets).values({ openedBy: v.id, kind: "kvkk_talebi", subject: "Hesap ve veri silme talebi", body: "Kullanıcı hesap ve kişisel verilerinin silinmesini talep etti." });
    await tx.delete(s.sessions).where(eq(s.sessions.userId, v.id));
  });
  await audit({ actorUserId: v.id, action: "kvkk.deletion_requested", entityType: "user", entityId: v.id, sensitive: true });
  await notifyAdminsLater("admin.support.manage", { type: "admin_case", title: "Hesap ve veri silme talebi", body: `Hesap kapatıldı${live.length ? `, ${live.map((b) => b.name).join(", ")} yayından kaldırıldı` : ""}. Veriler en geç 30 gün içinde silinmelidir.`, link: "/yonetim/destek" });
  await destroySession();
  redirect("/giris?hesap=kapatildi");
}

export async function markNotificationsRead() {
  const v = await me();
  await db.update(s.notifications).set({ readAt: new Date() }).where(and(eq(s.notifications.userId, v.id), isNull(s.notifications.readAt)));
  revalidatePath("/", "layout");
}

/** Bildirime tıklanınca okundu yapar ve ilgili sayfaya götürür. */
export async function openNotification(fd: FormData) {
  const v = await me();
  const id = z.string().uuid().parse(fd.get("id"));
  const [n] = await db.update(s.notifications).set({ readAt: new Date() }).where(and(eq(s.notifications.id, id), eq(s.notifications.userId, v.id))).returning({ link: s.notifications.link });
  revalidatePath("/", "layout");
  // Yalnızca site içi adres
  if (n?.link && /^\/(?![/\\])/.test(n.link)) redirect(n.link);
}
