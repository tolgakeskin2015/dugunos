"use server";
import { revalidatePath } from "next/cache";
import { and, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { hashPassword } from "@/lib/auth/password";
import { randomToken, sha256 } from "@/lib/crypto";
import { env } from "@/lib/env";
import { ADMIN_ROLES } from "@/lib/permissions";
import { slugify } from "@/lib/slug";
import { deliverDirectoryRequests } from "@/server/directory-requests";
import { AuthzError, assertAdmin } from "@/server/authz";
import { sendMail } from "@/server/mail";
import { rewardInviter } from "@/server/firm-referral";
import { notify } from "@/server/notify";
import { eraseUser } from "@/server/privacy";
import { collectFormFiles, storeUpload, UploadError } from "@/server/storage";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError || e instanceof UploadError) return { error: e.message };
  throw e;
}
const uuid = z.string().uuid();
const bool = (v: FormDataEntryValue | null) => v === "on" || v === "true";

// ───────────── İşletme onayı ─────────────

export async function reviewBusiness(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.businesses.review");
    const id = uuid.parse(fd.get("id"));
    const decision = z.enum(["approve", "reject"]).parse(fd.get("decision"));
    const reason = String(fd.get("reason") ?? "").trim().slice(0, 1000);
    if (decision === "reject" && reason.length < 10) return { fieldErrors: { reason: "Ret gerekçesini işletmenin anlayacağı şekilde yazın (en az 10 karakter)." } };
    const [b] = await db.select().from(s.businesses).where(eq(s.businesses.id, id));
    if (!b) return { error: "İşletme bulunamadı." };
    if (b.status !== "pending" && !(b.status === "rejected" && decision === "approve")) return { error: "Bu başvuru daha önce sonuçlandırılmış. Sayfayı yenileyin." };
    if (decision === "approve") {
      await db.update(s.businesses).set({ status: "approved", verifiedAt: new Date(), verifiedBy: viewer.id, rejectionReason: null }).where(eq(s.businesses.id, id));
      await db.update(s.documents).set({ reviewStatus: "accepted", reviewedBy: viewer.id }).where(and(eq(s.documents.businessId, id), eq(s.documents.reviewStatus, "pending")));
    } else {
      await db.update(s.businesses).set({ status: "rejected", rejectionReason: reason, verifiedBy: viewer.id }).where(eq(s.businesses.id, id));
    }
    await audit({ actorUserId: viewer.id, action: `business.${decision}`, entityType: "business", entityId: id, metadata: reason ? { reason } : {} });
    // Firmayı davet eden firma ödülünü alır; ödül hatası onayı durdurmaz
    if (decision === "approve") await rewardInviter(id).catch((e) => console.error("[firma-davet-odul]", e instanceof Error ? e.message : e));
    // Firma üye değilken istenen teklifler paneline düşer
    if (decision === "approve") await deliverDirectoryRequests(id).catch((e) => console.error("[rehber-talep]", e instanceof Error ? e.message : e));
    const owners = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, id), eq(s.businessMembers.role, "owner")));
    for (const o of owners)
      await notify(o.userId, decision === "approve"
        ? { type: "business_status", title: "İşletmeniz onaylandı", body: `${b.displayName} artık DüğünOS pazaryerinde yayında.`, link: "/isletme" }
        : { type: "business_status", title: "Başvurunuz için düzeltme gerekiyor", body: reason, link: "/isletme/belgeler" });
    revalidatePath("/yonetim", "layout");
    return { ok: true, message: decision === "approve" ? "İşletme onaylandı ve bilgilendirildi." : "Başvuru reddedildi; işletme gerekçeyle bilgilendirildi." };
  } catch (e) {
    return fail(e);
  }
}

/** Yayındaki firmayı gerekçeyle askıya alır ya da askıdan çıkarır. Sahibi her iki durumda da bilgilendirilir. */
export async function setBusinessStatus(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.businesses.manage");
    const id = uuid.parse(fd.get("id"));
    const status = z.enum(["approved", "suspended"]).parse(fd.get("status"));
    const suspend = status === "suspended";
    const reason = String(fd.get("reason") ?? "").trim().slice(0, 1000);
    if (suspend && reason.length < 10) return { fieldErrors: { reason: "Askıya alma gerekçesini firmanın anlayacağı şekilde yazın (en az 10 karakter)." } };
    if (!suspend) {
      const [owner] = await db.select({ id: s.users.id }).from(s.businessMembers).innerJoin(s.users, eq(s.users.id, s.businessMembers.userId)).where(and(eq(s.businessMembers.businessId, id), inArray(s.businessMembers.role, ["owner", "manager"]), eq(s.users.status, "active"))).limit(1);
      if (!owner) return { error: "Firmanın açık bir hesabı kalmamış. Yanıtlayacak kimse olmadan yayına alınamaz." };
    }
    const [b] = await db
      .update(s.businesses)
      .set({ status, rejectionReason: suspend ? reason : null })
      .where(and(eq(s.businesses.id, id), eq(s.businesses.status, suspend ? "approved" : "suspended")))
      .returning({ name: s.businesses.displayName });
    if (!b) return { error: "Firmanın durumu bu arada değişmiş. Sayfayı yenileyin." };
    await audit({ actorUserId: viewer.id, action: suspend ? "business.suspend" : "business.reactivate", entityType: "business", entityId: id, metadata: reason ? { reason } : {} });
    const owners = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, id), eq(s.businessMembers.role, "owner")));
    for (const o of owners)
      await notify(o.userId, suspend
        ? { type: "business_status", title: "İşletme hesabınız askıya alındı", body: `${b.name} profili yayından kaldırıldı.\nGerekçe: ${reason}\nPanelinizden itiraz edebilirsiniz.`, link: "/isletme" }
        : { type: "business_status", title: "İşletmeniz yeniden yayında", body: `${b.name} profili DüğünOS'ta yeniden yayına alındı.`, link: "/isletme" });
    revalidatePath("/", "layout");
    return { ok: true, message: suspend ? "Firma askıya alındı ve bilgilendirildi." : "Firma yeniden yayında ve bilgilendirildi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Kategoriler ─────────────

const categorySchema = z.object({
  name: z.string().trim().min(2, "Ad girin.").max(120),
  slug: z.string().trim().max(96).optional(),
  parentId: uuid.or(z.literal("")),
  description: z.string().trim().max(1000).optional(),
  icon: z.string().trim().max(64).optional(),
  moduleKey: z.string().trim().max(32).default("genel"),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  seoGuide: z.string().max(8000).optional(),
});

export async function saveCategory(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.categories.manage");
    const parsed = categorySchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const id = fd.get("id") ? uuid.parse(fd.get("id")) : null;
    const slug = slugify(d.slug || d.name);
    if (!slug) return { fieldErrors: { slug: "Geçerli bir adres girin." } };
    const [clash] = await db.select({ id: s.categories.id }).from(s.categories).where(eq(s.categories.slug, slug));
    if (clash && clash.id !== id) return { fieldErrors: { slug: "Bu adres başka bir kategoride kullanılıyor." } };
    if (id && d.parentId) {
      // Kendi altındaki bir kategoriye bağlanırsa ağaç kopar ve sayfalar açılmaz
      const parents = new Map((await db.select({ id: s.categories.id, parentId: s.categories.parentId }).from(s.categories)).map((c) => [c.id, c.parentId]));
      for (let p: string | null | undefined = d.parentId, i = 0; p && i < 20; p = parents.get(p), i++)
        if (p === id) return { fieldErrors: { parentId: "Kategori kendisine ya da kendi alt kategorisine bağlanamaz." } };
    }
    const values = {
      name: d.name,
      slug,
      parentId: d.parentId || null,
      ...(fd.has("description") ? { description: d.description || null } : {}),
      icon: d.icon || null,
      moduleKey: d.moduleKey || "genel",
      sortOrder: d.sortOrder,
      isActive: bool(fd.get("isActive")),
      showOnHome: bool(fd.get("showOnHome")),
      requiresLicense: bool(fd.get("requiresLicense")),
      ...(fd.has("seoGuide") ? { seoGuide: d.seoGuide?.trim() || null } : {}),
    };
    const [row] = id
      ? await db.update(s.categories).set(values).where(eq(s.categories.id, id)).returning()
      : await db.insert(s.categories).values(values).returning();
    await audit({ actorUserId: viewer.id, action: id ? "category.update" : "category.create", entityType: "category", entityId: row.id, metadata: { slug } });
    revalidatePath("/", "layout");
    return { ok: true, message: id ? "Kategori güncellendi." : "Kategori eklendi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── İller ─────────────

export async function setCityFlags(fd: FormData) {
  const { viewer } = await assertAdmin("admin.geo.manage");
  const id = z.coerce.number().int().min(1).max(81).parse(fd.get("id"));
  const field = z.enum(["isActive", "seoEnabled"]).parse(fd.get("field"));
  const value = bool(fd.get("value"));
  await db.update(s.cities).set({ [field]: value }).where(eq(s.cities.id, id));
  await audit({ actorUserId: viewer.id, action: "city.update", entityType: "city", entityId: String(id), metadata: { [field]: value } });
  revalidatePath("/", "layout");
}

// ───────────── Ana sayfa içerikleri ─────────────

const heroSchema = z.object({
  eyebrow: z.string().trim().max(120),
  titleLine1: z.string().trim().min(2).max(80),
  titleLine2: z.string().trim().min(2).max(80),
  subtitle: z.string().trim().max(300),
  badge: z.string().trim().max(80),
  imageUrl: z.string().trim().max(500),
});
const tilesSchema = z.array(z.object({ label: z.string().min(1).max(60), slug: z.string().regex(/^[a-z0-9-]+$/), image: z.string().max(500), icon: z.string().max(64) })).max(12);
const featuresSchema = z.array(z.object({ icon: z.string().max(64), title: z.string().min(1).max(80), text: z.string().max(200), href: z.string().max(200), status: z.enum(["live", "planned"]) })).max(8);
const statsSchema = z.object({ minBusinesses: z.coerce.number().int().min(0), minCouples: z.coerce.number().int().min(0), show: z.boolean() });

async function putContent(key: string, value: unknown, userId: string) {
  await db.insert(s.siteContent).values({ key, value, updatedBy: userId }).onConflictDoUpdate({ target: s.siteContent.key, set: { value, updatedBy: userId, updatedAt: new Date() } });
  await audit({ actorUserId: userId, action: "content.update", entityType: "site_content", entityId: key });
  revalidatePath("/", "layout");
}

export async function saveHero(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.content.manage");
    const parsed = heroSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const value = { ...parsed.data };
    const { files: [img], cleanup } = await collectFormFiles(fd, "image");
    if (img) {
      const asset = await storeUpload(img, { purpose: "gallery", ownerUserId: viewer.id, accessLevel: "public", allow: ["image"] });
      value.imageUrl = `/api/v1/media/${asset.id}`;
      await cleanup();
    }
    await putContent("home.hero", value, viewer.id);
    return { ok: true, message: "Hero alanı güncellendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function saveJsonContent(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.content.manage");
    const key = z.enum(["home.categoryTiles", "home.features", "home.stats"]).parse(fd.get("key"));
    let json: unknown;
    try {
      json = JSON.parse(String(fd.get("value") ?? ""));
    } catch {
      return { fieldErrors: { value: "Geçerli JSON girin." } };
    }
    const schema = key === "home.categoryTiles" ? tilesSchema : key === "home.features" ? featuresSchema : statsSchema;
    const parsed = schema.safeParse(json);
    if (!parsed.success) return { fieldErrors: { value: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).slice(0, 3).join(" · ") } };
    await putContent(key, parsed.data, viewer.id);
    return { ok: true, message: "İçerik kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── İçerik sayfaları (SEO, akademi) ─────────────

export async function saveContentPage(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.content.manage");
    const parsed = z
      .object({
        title: z.string().trim().min(2, "Başlık girin.").max(200),
        slug: z.string().trim().max(160).optional(),
        section: z.enum(["sayfa", "akademi", "rehber"]),
        excerpt: z.string().trim().max(500).optional(),
        body: z.string().max(100_000),
        metaTitle: z.string().trim().max(200).optional(),
        metaDescription: z.string().trim().max(320).optional(),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const id = fd.get("id") ? uuid.parse(fd.get("id")) : null;
    const slug = slugify(d.slug || d.title);
    const [clash] = await db.select({ id: s.contentPages.id }).from(s.contentPages).where(eq(s.contentPages.slug, slug));
    if (clash && clash.id !== id) return { fieldErrors: { slug: "Bu adres kullanılıyor." } };
    const isPublished = bool(fd.get("isPublished"));
    const [before] = id ? await db.select({ publishedAt: s.contentPages.publishedAt }).from(s.contentPages).where(eq(s.contentPages.id, id)) : [];
    // İlk yayın tarihi düzeltmelerde korunur
    const values = { ...d, slug, excerpt: d.excerpt || null, metaTitle: d.metaTitle || null, metaDescription: d.metaDescription || null, isPublished, publishedAt: isPublished ? (before?.publishedAt ?? new Date()) : null };
    const [row] = id ? await db.update(s.contentPages).set(values).where(eq(s.contentPages.id, id)).returning() : await db.insert(s.contentPages).values(values).returning();
    await audit({ actorUserId: viewer.id, action: id ? "page.update" : "page.create", entityType: "content_page", entityId: row.id });
    revalidatePath("/", "layout");
    return { ok: true, message: "Sayfa kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Destek ─────────────

const TICKET_STATUS = { in_progress: "işleme alındı", resolved: "sonuçlandırıldı", closed: "kapatıldı" } as const;

/** Talebin durumunu değiştirir ve/veya talebi açan kişiye yanıt yazar. Yanıtlar denetim kaydında saklanır, kişiye bildirim ve e-posta gider. */
export async function answerTicket(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.support.manage");
    const id = uuid.parse(fd.get("id"));
    const status = z.enum(["open", "in_progress", "resolved", "closed"]).parse(fd.get("status"));
    const note = String(fd.get("note") ?? "").trim().slice(0, 2000);
    const [t] = await db
      .select({ t: s.supportTickets, userStatus: s.users.status, accountType: s.users.accountType })
      .from(s.supportTickets)
      .innerJoin(s.users, eq(s.users.id, s.supportTickets.openedBy))
      .where(eq(s.supportTickets.id, id));
    if (!t) return { error: "Talep bulunamadı." };
    if (t.t.status === status && !note) return { error: "Yeni bir durum seçin ya da yanıt yazın." };
    if (status === "resolved" && t.t.status !== "resolved" && note.length < 10) return { fieldErrors: { note: "Sonucu, talebi açan kişinin anlayacağı şekilde yazın (en az 10 karakter)." } };
    await db.update(s.supportTickets).set({ status, assignedTo: viewer.id }).where(eq(s.supportTickets.id, id));
    await audit({ actorUserId: viewer.id, action: `ticket.${status}`, entityType: "support_ticket", entityId: id, metadata: note ? { note } : {} });
    const told = t.userStatus === "active" && (note !== "" || status in TICKET_STATUS);
    if (told)
      await notify(t.t.openedBy, {
        type: "ticket",
        title: `${t.t.subject}: ${status in TICKET_STATUS ? TICKET_STATUS[status as keyof typeof TICKET_STATUS] : "yanıtlandı"}`.slice(0, 200),
        body: note || undefined,
        link: t.accountType === "business" ? "/isletme/bildirimler" : "/panel/bildirimler",
      });
    revalidatePath("/yonetim", "layout");
    return { ok: true, message: told ? "Kaydedildi, talebi açan kişi bilgilendirildi." : "Kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

/** KVKK: hesabını kapatan kişinin verilerini kalıcı siler (geri alınamaz). */
export async function eraseUserData(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await assertAdmin("admin.support.manage");
    const { viewer } = await assertAdmin("admin.sensitive.view");
    if (String(fd.get("onay") ?? "").trim().toLocaleUpperCase("tr") !== "SİL") return { fieldErrors: { onay: "Onaylamak için SİL yazın." } };
    const r = await eraseUser(uuid.parse(fd.get("userId")), viewer.id);
    if (!r.ok) return { error: r.error };
    revalidatePath("/yonetim", "layout");
    return { ok: true, message: "Kişisel veriler kalıcı olarak silindi ve kişiye bilgi verildi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Yönetici kullanıcılar ─────────────

export async function inviteAdmin(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.users.manage");
    const parsed = z
      .object({
        firstName: z.string().trim().min(2).max(100),
        lastName: z.string().trim().min(2).max(100),
        email: z.string().trim().toLowerCase().email("Geçerli e-posta girin."),
        role: z.enum(Object.keys(ADMIN_ROLES) as [string, ...string[]]),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const [exists] = await db.select({ id: s.users.id }).from(s.users).where(eq(s.users.email, d.email));
    if (exists) return { fieldErrors: { email: "Bu e-posta ile kayıtlı bir hesap var." } };
    const [role] = await db.select().from(s.roles).where(eq(s.roles.key, d.role));
    if (!role) return { error: "Rol bulunamadı. Temel verileri yükleyin (npm run db:seed)." };
    const token = randomToken(32);
    await db.transaction(async (tx) => {
      // Rastgele, kimsenin bilmediği bir şifre; kullanıcı davet bağlantısıyla kendi şifresini belirler
      const [u] = await tx.insert(s.users).values({ email: d.email, passwordHash: await hashPassword(randomToken(32)), accountType: "admin" }).returning();
      await tx.insert(s.userProfiles).values({ userId: u.id, firstName: d.firstName, lastName: d.lastName });
      await tx.insert(s.userRoles).values({ userId: u.id, roleId: role.id, grantedBy: viewer.id });
      await tx.insert(s.authTokens).values({ userId: u.id, purpose: "password_reset", tokenHash: sha256(token), expiresAt: new Date(Date.now() + 72 * 3600_000) });
      await audit({ actorUserId: viewer.id, action: "admin.invite", entityType: "user", entityId: u.id, metadata: { role: d.role } }, tx);
    });
    const link = `${env.APP_URL}/sifre-sifirla/${token}`;
    const sent = await sendAdminInvite(d.email, link);
    revalidatePath("/yonetim/yetkilendirme");
    if (!sent) return { error: "Hesap oluşturuldu ama davet e-postası gönderilemedi. Birkaç dakika sonra listeden “Daveti yeniden gönder” düğmesini kullanın.", data: { link } };
    return { ok: true, message: "Davet gönderildi.", data: { link } };
  } catch (e) {
    return fail(e);
  }
}

const sendAdminInvite = (to: string, link: string) =>
  sendMail({ to, subject: "DüğünOS yönetim paneli daveti", text: `DüğünOS yönetim paneline davet edildiniz. Şifrenizi belirlemek için (72 saat geçerli):\n${link}\n\nGirişten sonra iki adımlı doğrulamayı açmanız zorunludur.` }).then(
    () => true,
    (e) => (console.error("[mail] yönetici daveti gönderilemedi", e instanceof Error ? e.message : e), false),
  );

/** Hiç giriş yapmamış yöneticiye yeni bağlantı gönderir; önceki bağlantı geçersiz olur. */
export async function resendAdminInvite(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.users.manage");
    const userId = uuid.parse(fd.get("userId"));
    const [u] = await db.select().from(s.users).where(and(eq(s.users.id, userId), eq(s.users.accountType, "admin")));
    if (!u || u.status !== "active") return { error: "Kullanıcı bulunamadı." };
    if (u.lastLoginAt) return { error: "Bu yönetici zaten giriş yapmış. Şifresini unuttuysa giriş sayfasından yenileyebilir." };
    const token = randomToken(32);
    await db.transaction(async (tx) => {
      await tx.delete(s.authTokens).where(and(eq(s.authTokens.userId, userId), eq(s.authTokens.purpose, "password_reset")));
      await tx.insert(s.authTokens).values({ userId, purpose: "password_reset", tokenHash: sha256(token), expiresAt: new Date(Date.now() + 72 * 3600_000) });
    });
    await audit({ actorUserId: viewer.id, action: "admin.invite_resend", entityType: "user", entityId: userId });
    if (!(await sendAdminInvite(u.email, `${env.APP_URL}/sifre-sifirla/${token}`))) return { error: "E-posta gönderilemedi. Birkaç dakika sonra yeniden deneyin." };
    return { ok: true, message: "Davet yeniden gönderildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function setAdminRole(fd: FormData) {
  const { viewer } = await assertAdmin("admin.users.manage");
  const userId = uuid.parse(fd.get("userId"));
  const roleKey = z.enum(Object.keys(ADMIN_ROLES) as [string, ...string[]]).parse(fd.get("role"));
  if (userId === viewer.id) throw new AuthzError("Kendi rolünüzü değiştiremezsiniz.");
  const [target] = await db.select().from(s.users).where(and(eq(s.users.id, userId), eq(s.users.accountType, "admin")));
  if (!target) throw new AuthzError("Kullanıcı bulunamadı.");
  const platformRoles = await db.select().from(s.roles).where(eq(s.roles.scope, "platform"));
  const role = platformRoles.find((r) => r.key === roleKey)!;
  await db.transaction(async (tx) => {
    await tx.delete(s.userRoles).where(and(eq(s.userRoles.userId, userId), inArray(s.userRoles.roleId, platformRoles.map((r) => r.id))));
    await tx.insert(s.userRoles).values({ userId, roleId: role.id, grantedBy: viewer.id });
    await tx.delete(s.sessions).where(eq(s.sessions.userId, userId)); // yetki değişince oturumlar yenilenir
  });
  await audit({ actorUserId: viewer.id, action: "admin.role_change", entityType: "user", entityId: userId, metadata: { role: roleKey } });
  revalidatePath("/yonetim/yetkilendirme");
}

export async function setUserSuspended(fd: FormData) {
  const { viewer } = await assertAdmin("admin.users.manage");
  const userId = uuid.parse(fd.get("userId"));
  const suspend = bool(fd.get("suspend"));
  if (userId === viewer.id) throw new AuthzError("Kendi hesabınızı askıya alamazsınız.");
  const [changed] = await db
    .update(s.users)
    .set({ status: suspend ? "suspended" : "active" })
    .where(and(eq(s.users.id, userId), eq(s.users.status, suspend ? "active" : "suspended")))
    .returning({ id: s.users.id });
  if (!changed) throw new AuthzError("Hesabın durumu bu arada değişmiş.");
  if (suspend) await db.delete(s.sessions).where(eq(s.sessions.userId, userId));
  await audit({ actorUserId: viewer.id, action: suspend ? "user.suspend" : "user.reactivate", entityType: "user", entityId: userId });
  revalidatePath("/yonetim", "layout");
}

// ───────────── Pazaryeri denetimi ─────────────

/** Kurallara aykırı paket veya hizmeti yayından kaldırır (duraklatır) ya da yeniden yayına alır; işletme sahibi gerekçeyle bilgilendirilir. */
export async function moderateListing(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.businesses.manage");
    const kind = z.enum(["package", "service"]).parse(fd.get("kind"));
    const id = uuid.parse(fd.get("id"));
    const status = z.enum(["paused", "active"]).parse(fd.get("status"));
    const reason = z.string().trim().max(500).parse(fd.get("reason") ?? "");
    if (status === "paused" && reason.length < 5) return { error: "Yayından kaldırma gerekçesini yazın (işletme görür)." };
    const table = kind === "package" ? s.packages : s.services;
    const [row] =
      kind === "package"
        ? await db.select({ name: s.packages.name, businessId: s.packages.ownerBusinessId }).from(s.packages).where(eq(s.packages.id, id))
        : await db.select({ name: s.services.name, businessId: s.services.businessId }).from(s.services).where(eq(s.services.id, id));
    if (!row?.businessId) return { error: "Kayıt bulunamadı." };
    await db.update(table).set({ status }).where(eq(table.id, id));
    await audit({ actorUserId: viewer.id, action: `${kind}.${status === "paused" ? "moderate_pause" : "moderate_restore"}`, entityType: kind, entityId: id, metadata: { reason } });
    const owners = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, row.businessId), eq(s.businessMembers.role, "owner")));
    const label = kind === "package" ? "paketiniz" : "hizmetiniz";
    for (const o of owners)
      await notify(o.userId, status === "paused"
        ? { type: "business_status", title: `“${row.name}” ${label} yayından kaldırıldı`, body: `DüğünOS denetim ekibinin notu: ${reason}\nDüzenleyip yeniden yayına alabilirsiniz.`, link: "/isletme/urunler" }
        : { type: "business_status", title: `“${row.name}” ${label} yeniden yayında`, link: "/isletme/urunler" });
    revalidatePath("/yonetim/moduller");
    revalidatePath("/paketler");
    return { ok: true, message: status === "paused" ? "Yayından kaldırıldı, işletme bilgilendirildi." : "Yeniden yayına alındı." };
  } catch (e) {
    return fail(e);
  }
}
