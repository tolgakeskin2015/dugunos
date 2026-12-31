"use server";
import { redirect } from "next/navigation";
import { and, eq, gt, isNull, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { DUMMY_HASH, hashPassword, passwordProblems, verifyPassword } from "@/lib/auth/password";
import { createSession, destroySession, getSessionViewer } from "@/lib/auth/session";
import { verifyTotp } from "@/lib/auth/totp";
import { decrypt, randomToken, sha256 } from "@/lib/crypto";
import { env } from "@/lib/env";
import { afterCoupleSignup, safeNext } from "@/lib/url";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { slugify } from "@/lib/slug";
import { audit } from "@/lib/audit";
import { notifyAdminsLater } from "@/server/admins";
import { sendMail } from "@/server/mail";
import { claimCustomerInvite } from "@/server/customer-invites";
import { linkDirectoryFirm, matchDirectoryFirm } from "@/server/directory";
import { isInviteCode } from "@/lib/vendor-invite";
import { markInviteRegistered } from "@/server/vendor-invites";
import { afterResponse } from "@/server/after-response";
import { sendVerificationEmail } from "@/server/email-verification";
import { collectFormFiles, storeUpload, UploadError } from "@/server/storage";
import { recordSignup } from "@/server/otomatik/traffic";
import { panelHref } from "@/lib/nav";
import { CONSENT, LEGAL_VERSION } from "@/lib/legal";


const email = z.string().trim().toLowerCase().email("Geçerli bir e-posta adresi girin.").max(320);
const password = z.string().superRefine((v, ctx) => {
  const p = passwordProblems(v);
  if (p) ctx.addIssue({ code: "custom", message: p });
});
const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s()-]/g, ""))
  .refine((v) => v === "" || /^(\+90|0)?5\d{9}$|^(\+90|0)?[2-4]\d{9}$/.test(v), "Geçerli bir telefon numarası girin (ör. 0532 123 45 67).");

async function recordConsents(userId: string, fd: FormData, ip: string, business = false) {
  const row = (consentType: string, granted = true) => ({ userId, consentType, version: LEGAL_VERSION, granted, ip });
  await db.insert(s.consentRecords).values([row(CONSENT.kvkk), row(CONSENT.terms), ...(business ? [row(CONSENT.business)] : []), row(CONSENT.marketing, fd.get("marketing") === "on")]);
}

// ───────────── Çift kaydı ─────────────

const coupleSchema = z.object({
  firstName: z.string().trim().min(2, "Adınızı girin.").max(100),
  lastName: z.string().trim().min(2, "Soyadınızı girin.").max(100),
  email,
  phone,
  password,
  kvkk: z.literal("on", { message: "Devam etmek için aydınlatma metnini okuduğunuzu onaylayın." }),
  terms: z.literal("on", { message: "Devam etmek için Kullanım Koşulları'nı kabul edin." }),
});

export async function registerCouple(_: ActionState, fd: FormData): Promise<ActionState> {
  const { ip } = await requestMeta();
  if (!(await rateLimit(`register:${ip}`, 10, 3600))) return { error: "Çok fazla deneme yaptınız. Lütfen daha sonra tekrar deneyin." };
  const parsed = coupleSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
  const d = parsed.data;
  const exists = await db.select({ id: s.users.id }).from(s.users).where(eq(s.users.email, d.email)).limit(1);
  if (exists.length) return { fieldErrors: { email: "Bu e-posta ile kayıtlı bir hesap var. Giriş yapmayı deneyin." } };
  const passwordHash = await hashPassword(d.password);
  const user = await db.transaction(async (tx) => {
    // Düğmeye iki kez basılırsa ikinci istek aynı e-postayla hata sayfasına düşmesin
    const [u] = await tx.insert(s.users).values({ email: d.email, passwordHash, phone: d.phone || null, accountType: "couple" }).onConflictDoNothing().returning();
    if (!u) return null;
    await tx.insert(s.userProfiles).values({ userId: u.id, firstName: d.firstName, lastName: d.lastName });
    return u;
  });
  if (!user) return { fieldErrors: { email: "Bu e-posta ile kayıtlı bir hesap var. Giriş yapmayı deneyin." } };
  await recordConsents(user.id, fd, ip);
  await createSession(user.id, { mfaPassed: true });
  await audit({ actorUserId: user.id, action: "user.register", entityType: "user", entityId: user.id, metadata: { accountType: "couple" } });
  // Firmanın müşteri davetiyle gelen çift: davet "katıldı" olur. Davet hatası kaydı bozmaz.
  const inviteCode = String(fd.get("inviteCode") ?? "");
  const claimed = isInviteCode(inviteCode) ? await claimCustomerInvite(inviteCode, user.id).catch((e) => (console.error("[musteri-davet]", e instanceof Error ? e.message : e), { ok: false })) : { ok: false };
  await recordSignup("couple", fd.get("kaynak"), { invited: claimed.ok });
  await afterResponse(() => sendVerificationEmail({ id: user.id, email: user.email, firstName: d.firstName }));
  redirect(afterCoupleSignup(fd.get("next")));
}

// ───────────── İşletme kaydı ─────────────

const businessSchema = z.object({
  firstName: z.string().trim().min(2, "Yetkili kişinin adını girin.").max(100),
  lastName: z.string().trim().min(2, "Yetkili kişinin soyadını girin.").max(100),
  email,
  password,
  legalName: z.string().trim().min(3, "Firma unvanını girin.").max(255),
  displayName: z.string().trim().min(2, "Pazaryerinde görünecek adı girin.").max(160),
  taxOffice: z.string().trim().min(2, "Vergi dairesini girin.").max(120),
  taxNumber: z
    .string()
    .trim()
    .regex(/^\d{10,11}$/, "Vergi numarası 10, T.C. kimlik numarası 11 haneli olmalıdır."),
  phone: phone.refine((v) => v !== "", "Telefon numarası gerekli."),
  businessEmail: email,
  cityId: z.coerce.number({ message: "İl seçin." }).int().min(1, "İl seçin.").max(81),
  districtId: z.coerce.number({ message: "İlçe seçin." }).int().positive("İlçe seçin."),
  address: z.string().trim().min(10, "Açık adresi girin.").max(500),
  categoryId: z.string({ message: "Sektör seçin." }).uuid("Sektör seçin."),
  serviceCityIds: z.array(z.coerce.number().int().min(1).max(81)).default([]),
  kvkk: z.literal("on", { message: "Devam etmek için aydınlatma metnini okuduğunuzu onaylayın." }),
  terms: z.literal("on", { message: "Kullanım Koşulları'nı ve işletme sözleşmesini kabul etmelisiniz." }),
});

/** Tamamlanamayan başvuru denetim kaydına düşer: yalnızca hangi alanların takıldığı yazılır, girilen bilgiler yazılmaz. */
export async function registerBusiness(state: ActionState, fd: FormData): Promise<ActionState> {
  const result = await submitBusiness(state, fd);
  if (result?.error || result?.fieldErrors) {
    await audit({
      actorUserId: null,
      action: "business.register_incomplete",
      entityType: "business",
      metadata: result.fieldErrors ? { eksik: Object.keys(result.fieldErrors) } : { hata: result.error },
    }).catch((e) => console.error("[kayıt]", e instanceof Error ? e.message : e));
  }
  return result;
}

async function submitBusiness(_: ActionState, fd: FormData): Promise<ActionState> {
  const { ip } = await requestMeta();
  if (!(await rateLimit(`register:${ip}`, 10, 3600))) return { error: "Çok fazla deneme yaptınız. Lütfen daha sonra tekrar deneyin." };
  const raw = { ...Object.fromEntries(fd), serviceCityIds: fd.getAll("serviceCityIds") };
  const parsed = businessSchema.safeParse(raw);
  if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
  const d = parsed.data;

  const [district] = await db.select().from(s.districts).where(and(eq(s.districts.id, d.districtId), eq(s.districts.cityId, d.cityId))).limit(1);
  if (!district) return { fieldErrors: { districtId: "İlçe seçilen ile ait değil." } };
  const [category] = await db.select().from(s.categories).where(and(eq(s.categories.id, d.categoryId), eq(s.categories.isActive, true))).limit(1);
  // Alt kategorisi olan ana kategoriye doğrudan kayıt olunmaz; firma asıl hizmetini seçer
  const [child] = category && !category.parentId ? await db.select({ id: s.categories.id }).from(s.categories).where(and(eq(s.categories.parentId, category.id), eq(s.categories.isActive, true))).limit(1) : [];
  if (!category || child) return { fieldErrors: { categoryId: "Geçerli bir sektör seçin." } };
  const exists = await db.select({ id: s.users.id }).from(s.users).where(eq(s.users.email, d.email)).limit(1);
  if (exists.length) return { fieldErrors: { email: "Bu e-posta ile kayıtlı bir hesap var." } };

  let collected;
  try {
    collected = await Promise.all(["licenses", "logo", "photos"].map((n) => collectFormFiles(fd, n)));
  } catch (e) {
    if (e instanceof UploadError) return { error: e.message };
    throw e;
  }
  const cleanupStaged = () => Promise.all(collected.map((c) => c.cleanup()));
  const [licenseFiles, [logo], photos] = collected.map((c) => c.files);
  if (licenseFiles.length === 0) return { fieldErrors: { licenses: "En az bir faaliyet belgesi (vergi levhası, işyeri açma ruhsatı vb.) yükleyin." } };
  if (licenseFiles.length > 5) return { fieldErrors: { licenses: "En fazla 5 belge yükleyebilirsiniz." } };
  if (photos.length > 10) return { fieldErrors: { photos: "En fazla 10 fotoğraf yükleyebilirsiniz." } };

  const passwordHash = await hashPassword(d.password);
  const baseSlug = slugify(`${d.displayName}-${district.name}`);
  const { user, business } = await db.transaction(async (tx) => {
    const [u] = await tx.insert(s.users).values({ email: d.email, passwordHash, phone: d.phone, accountType: "business" }).returning();
    await tx.insert(s.userProfiles).values({ userId: u.id, firstName: d.firstName, lastName: d.lastName });
    const taken = new Set((await tx.select({ slug: s.businesses.slug }).from(s.businesses).where(sql`${s.businesses.slug} like ${baseSlug + "%"}`)).map((x) => x.slug));
    let slug = baseSlug;
    for (let i = 2; taken.has(slug); i++) slug = `${baseSlug}-${i}`;
    const [b] = await tx
      .insert(s.businesses)
      .values({
        legalName: d.legalName,
        displayName: d.displayName,
        slug,
        contactName: `${d.firstName} ${d.lastName}`,
        taxOffice: d.taxOffice,
        taxNumber: d.taxNumber,
        phone: d.phone,
        email: d.businessEmail,
        cityId: d.cityId,
        districtId: d.districtId,
        address: d.address,
        primaryCategoryId: d.categoryId,
        createdBy: u.id,
      })
      .returning();
    await tx.insert(s.businessMembers).values({ businessId: b.id, userId: u.id, role: "owner" });
    await tx.insert(s.businessCategories).values({ businessId: b.id, categoryId: d.categoryId });
    const areaCities = Array.from(new Set([d.cityId, ...d.serviceCityIds]));
    await tx.insert(s.serviceAreas).values(areaCities.map((cityId) => ({ businessId: b.id, cityId, districtId: null }))).onConflictDoNothing();
    const [plan] = await tx.select().from(s.subscriptionPlans).where(eq(s.subscriptionPlans.key, "ucretsiz")).limit(1);
    if (plan) await tx.insert(s.subscriptions).values({ planId: plan.id, businessId: b.id, period: "free" });
    return { user: u, business: b };
  });
  // Davet bağlantısıyla gelen firma: davet "kaydoldu" olur (transaction dışında; Workers'ta tek bağlantı var)
  const inviteCode = String(fd.get("inviteCode") ?? "").slice(0, 16) || null;
  await markInviteRegistered(inviteCode, business.id, d.businessEmail, d.phone).catch((e) => console.error("[davet]", e instanceof Error ? e.message : e));
  await linkDirectoryFirm(fd.get("rehberKaydi"), business.id).catch((e) => console.error("[rehber]", e instanceof Error ? e.message : e));
  await matchDirectoryFirm(business.id, inviteCode).catch((e) => console.error("[rehber]", e instanceof Error ? e.message : e));
  await recordSignup("business", fd.get("kaynak"), { invited: !!inviteCode });
  await notifyAdminsLater("admin.businesses.review", { type: "admin_business", title: `Yeni firma başvurusu: ${d.displayName}`, body: `${category.name}, ${district.name}. Belgelerini inceleyip onaylayın ya da düzeltme isteyin.`, link: "/yonetim/isletme-onaylari" });

  try {
    for (const f of licenseFiles) {
      const asset = await storeUpload(f, { purpose: "license", ownerUserId: user.id, businessId: business.id, accessLevel: "private", allow: ["image", "pdf"] });
      await db.insert(s.documents).values({ businessId: business.id, assetId: asset.id, docType: "faaliyet_belgesi", title: f.name.slice(0, 200) || "Faaliyet belgesi" });
    }
    if (logo instanceof File && logo.size > 0) {
      const asset = await storeUpload(logo, { purpose: "logo", ownerUserId: user.id, businessId: business.id, accessLevel: "public", allow: ["image"] });
      await db.update(s.businesses).set({ logoAssetId: asset.id }).where(eq(s.businesses.id, business.id));
    }
    for (const p of photos) {
      await storeUpload(p, { purpose: "gallery", ownerUserId: user.id, businessId: business.id, accessLevel: "public", allow: ["image"] });
    }
  } catch (e) {
    if (e instanceof UploadError) {
      // Hesap oluştu; kullanıcı belgelerini panelden tamamlayabilir.
      await createSession(user.id, { mfaPassed: true });
      await sendVerificationEmail({ id: user.id, email: user.email, firstName: d.firstName });
      redirect(`/isletme/belgeler?hata=${encodeURIComponent(e.message)}`);
    }
    throw e;
  } finally {
    await cleanupStaged();
  }

  await recordConsents(user.id, fd, ip, true);
  await audit({ actorUserId: user.id, action: "business.register", entityType: "business", entityId: business.id });
  await createSession(user.id, { mfaPassed: true });
  await sendVerificationEmail({ id: user.id, email: user.email, firstName: d.firstName });
  redirect("/isletme?kayit=tamam");
}

// ───────────── Giriş ─────────────

const loginSchema = z.object({ email, password: z.string().min(1, "Şifrenizi girin.") });

export async function login(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
  const { ip } = await requestMeta();
  const okIp = await rateLimit(`login-ip:${ip}`, 30, 900);
  const okAcct = await rateLimit(`login-acct:${parsed.data.email}`, 8, 900);
  if (!okIp || !okAcct) return { error: "Çok fazla başarısız deneme. 15 dakika sonra tekrar deneyin." };

  const [user] = await db.select().from(s.users).where(eq(s.users.email, parsed.data.email)).limit(1);
  // Kullanıcı yoksa da aynı süreyi harcamak için sahte doğrulama
  const valid = user ? await verifyPassword(user.passwordHash, parsed.data.password) : (await verifyPassword(DUMMY_HASH, parsed.data.password), false);
  if (!user || !valid || user.status !== "active") {
    if (user) await audit({ actorUserId: user.id, action: "auth.login_failed", entityType: "user", entityId: user.id });
    return { error: "E-posta veya şifre hatalı." };
  }
  await createSession(user.id, { mfaPassed: !user.totpEnabled });
  await db.update(s.users).set({ lastLoginAt: new Date() }).where(eq(s.users.id, user.id));
  await audit({ actorUserId: user.id, action: "auth.login", entityType: "user", entityId: user.id });
  if (user.totpEnabled) redirect(`/giris/dogrulama?next=${encodeURIComponent(safeNext(fd.get("next"), ""))}`);
  redirect(safeNext(fd.get("next"), panelHref(user)));
}

export async function verifyMfa(_: ActionState, fd: FormData): Promise<ActionState> {
  const viewer = await getSessionViewer();
  if (!viewer) redirect("/giris");
  if (!(await rateLimit(`mfa:${viewer.id}`, 6, 600))) return { error: "Çok fazla deneme. 10 dakika sonra tekrar deneyin." };
  const [user] = await db.select().from(s.users).where(eq(s.users.id, viewer.id)).limit(1);
  const code = String(fd.get("code") ?? "").replace(/\s/g, "");
  if (!user?.totpSecretEnc || !verifyTotp(decrypt(user.totpSecretEnc), code)) return { error: "Doğrulama kodu hatalı." };
  await db.update(s.sessions).set({ mfaPassed: true }).where(eq(s.sessions.id, viewer.sessionId));
  redirect(safeNext(fd.get("next"), panelHref(viewer)));
}

export async function logout() {
  await destroySession();
  redirect("/");
}

// ───────────── Şifre sıfırlama ─────────────

export async function requestPasswordReset(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = email.safeParse(fd.get("email"));
  if (!parsed.success) return { fieldErrors: { email: "Geçerli bir e-posta adresi girin." } };
  const { ip } = await requestMeta();
  if (!(await rateLimit(`reset:${ip}`, 5, 3600))) return { error: "Çok fazla deneme. Daha sonra tekrar deneyin." };
  const [user] = await db.select().from(s.users).where(eq(s.users.email, parsed.data)).limit(1);
  if (user && user.status === "active") {
    const token = randomToken(32);
    // Yalnızca son istenen bağlantı çalışsın
    await db.update(s.authTokens).set({ usedAt: new Date() }).where(and(eq(s.authTokens.userId, user.id), eq(s.authTokens.purpose, "password_reset"), isNull(s.authTokens.usedAt)));
    await db.insert(s.authTokens).values({ userId: user.id, purpose: "password_reset", tokenHash: sha256(token), expiresAt: new Date(Date.now() + 3600_000) });
    // Yanıt süresi hesabın varlığını ele vermesin ve posta hatası sayfayı bozmasın diye gönderim yanıttan sonra yapılır
    await afterResponse(() => sendMail({
      to: user.email,
      subject: "DüğünOS şifre sıfırlama",
      text: `Şifrenizi sıfırlamak için bağlantı (1 saat geçerlidir):\n${env.APP_URL}/sifre-sifirla/${token}\n\nBu isteği siz yapmadıysanız bu e-postayı yok sayabilirsiniz.`,
    }));
  }
  // Hesabın var olup olmadığını açığa çıkarmamak için her durumda aynı yanıt
  return { ok: true, message: "Bu e-posta ile kayıtlı bir hesap varsa şifre sıfırlama bağlantısı gönderildi." };
}

export async function resetPassword(_: ActionState, fd: FormData): Promise<ActionState> {
  const token = String(fd.get("token") ?? "");
  const pw = password.safeParse(fd.get("password"));
  if (!pw.success) return { fieldErrors: { password: pw.error.issues[0].message } };
  const [row] = await db
    .select()
    .from(s.authTokens)
    .where(and(eq(s.authTokens.tokenHash, sha256(token)), eq(s.authTokens.purpose, "password_reset"), isNull(s.authTokens.usedAt), gt(s.authTokens.expiresAt, new Date())))
    .limit(1);
  if (!row) return { error: "Bağlantının süresi dolmuş veya geçersiz. Yeni bir bağlantı isteyin." };
  const v = { userId: row.userId };
  const newHash = await hashPassword(pw.data);
  await db.transaction(async (tx) => {
    // Bağlantıyı e-postasından açan kişi adresin sahibi olduğunu da göstermiş olur
    await tx.update(s.users).set({ passwordHash: newHash, emailVerifiedAt: sql`coalesce(${s.users.emailVerifiedAt}, now())` }).where(eq(s.users.id, v.userId));
    await tx.update(s.authTokens).set({ usedAt: new Date() }).where(eq(s.authTokens.id, row.id));
    await tx.delete(s.sessions).where(eq(s.sessions.userId, v.userId));
  });
  await audit({ actorUserId: v.userId, action: "auth.password_reset", entityType: "user", entityId: v.userId });
  redirect("/giris?sifre=yenilendi");
}


// ───────────── E-posta doğrulama ─────────────

export async function resendVerificationEmail(_: ActionState, _fd: FormData): Promise<ActionState> {
  const viewer = await getSessionViewer();
  if (!viewer) return { error: "Oturumunuzun süresi dolmuş. Lütfen tekrar giriş yapın." };
  if (viewer.emailVerified) return { ok: true, message: "E-posta adresiniz zaten doğrulanmış." };
  if (!(await rateLimit(`verify-mail:${viewer.id}`, 3, 3600))) return { error: "Kısa sürede çok fazla istek gönderdiniz. Bir saat sonra tekrar deneyin." };
  const sent = await sendVerificationEmail({ id: viewer.id, email: viewer.email, firstName: viewer.firstName });
  return sent
    ? { ok: true, message: `Doğrulama bağlantısı ${viewer.email} adresine gönderildi. Gelen kutunuzu ve gereksiz klasörünü kontrol edin.` }
    : { error: "E-posta şu anda gönderilemedi. Lütfen biraz sonra tekrar deneyin." };
}
