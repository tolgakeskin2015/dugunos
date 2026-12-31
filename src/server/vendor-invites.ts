import "server-only";
import { and, eq, gte, isNull, or, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { db } from "@/db";
import * as s from "@/db/schema";
import { env } from "@/lib/env";
import { vendorInviteMailHtml } from "@/lib/mail-template";
import { INVITE_BENEFITS, inviteCopy, inviteMessage, inviteUrl, inviteSource, isInviteDesign, normalizePhone, type InviteView } from "@/lib/vendor-invite";
import { getAutoInviteSettings } from "@/server/auto-invite-settings";
import { IYS_VALID_DAYS, companyReady, senderLine } from "@/lib/auto-invite";
import { hasWaitingRequest } from "@/server/directory-requests";
import { sendMail } from "@/server/mail";
import { notify } from "@/server/notify";
import { categoryPhoto } from "@/server/vendor-invite-image";

/** Resend ücretsiz paketi günde 100 e-posta; sistem e-postalarına pay bırakılır. */
export const DAILY_INVITE_EMAIL_LIMIT = 80;

const inviter = alias(s.businesses, "inviter_business");
const parentCat = alias(s.categories, "parent_cat");

/** Davet + görselde gereken adlar (kategori, il, ilçe, çift). */
export async function loadInvite(code: string) {
  const [row] = await db
    .select({
      inv: s.vendorInvites,
      categoryName: s.categories.name,
      categoryImage: sql<string | null>`coalesce(${s.categories.imageUrl}, ${parentCat.imageUrl})`,
      cityName: s.cities.name,
      districtName: s.districts.name,
      coupleName: s.couples.displayName,
      inviterName: inviter.displayName,
      requested: hasWaitingRequest,
    })
    .from(s.vendorInvites)
    .leftJoin(s.categories, eq(s.categories.id, s.vendorInvites.categoryId))
    .leftJoin(parentCat, eq(parentCat.id, s.categories.parentId))
    .leftJoin(s.cities, eq(s.cities.id, s.vendorInvites.cityId))
    .leftJoin(s.districts, eq(s.districts.id, s.vendorInvites.districtId))
    .leftJoin(s.couples, eq(s.couples.id, s.vendorInvites.coupleId))
    .leftJoin(inviter, eq(inviter.id, s.vendorInvites.inviterBusinessId))
    .where(eq(s.vendorInvites.code, code))
    .limit(1);
  if (!row) return null;
  const view: InviteView = {
    code: row.inv.code,
    source: inviteSource(row.inv.source),
    businessName: row.inv.businessName,
    contactName: row.inv.contactName,
    categoryName: row.categoryName,
    cityName: row.cityName,
    districtName: row.districtName,
    coupleName: row.coupleName,
    inviterName: row.inviterName,
    requested: row.requested,
    design: isInviteDesign(row.inv.design) ? row.inv.design : "foto",
  };
  return { invite: row.inv, view, photoPath: categoryPhoto(row.categoryImage) };
}

export async function isOptedOut(email: string | null, phone: string | null) {
  const p = normalizePhone(phone);
  if (!email && !p) return false;
  const conds = [email ? eq(s.marketingOptouts.email, email) : undefined, p ? eq(s.marketingOptouts.phone, p) : undefined].filter(Boolean);
  const [r] = await db.select({ id: s.marketingOptouts.id }).from(s.marketingOptouts).where(or(...conds)).limit(1);
  return Boolean(r);
}

/** Son 24 saatte giden firma ve müşteri davetleri (ortak gönderim havuzu). */
export async function invitesEmailedToday() {
  const [r] = await db
    .select({ n: sql<number>`count(*)`.mapWith(Number) })
    .from(s.vendorInvites)
    .where(gte(s.vendorInvites.emailSentAt, sql`now() - interval '24 hours'`));
  const [c] = await db
    .select({ n: sql<number>`count(*)`.mapWith(Number) })
    .from(s.customerInvites)
    .where(gte(s.customerInvites.emailSentAt, sql`now() - interval '24 hours'`));
  return (r?.n ?? 0) + (c?.n ?? 0);
}

type SendResult = { ok: true } | { ok: false; reason: "no_email" | "opted_out" | "already_registered" | "daily_limit" | "error" | "temporary"; message: string };

/** Davet e-postasını gönderir; sonuç vendor_invites satırına yazılır. */
export async function sendInviteEmail(code: string, opts: { force?: boolean } = {}): Promise<SendResult> {
  const loaded = await loadInvite(code);
  if (!loaded) return { ok: false, reason: "error", message: "Davet bulunamadı." };
  const { invite, view } = loaded;
  if (!invite.email) return { ok: false, reason: "no_email", message: "Bu firmanın e-posta adresi yok." };
  if (invite.registeredAt) return { ok: false, reason: "already_registered", message: "Firma zaten kaydoldu." };
  if (await isOptedOut(invite.email, null)) return { ok: false, reason: "opted_out", message: "Bu adres davet e-postası almak istemiyor (abonelikten çıktı)." };
  if (view.source !== "couple" && invite.iysStatus === "ret") return { ok: false, reason: "opted_out", message: "Bu adres İYS'de ret bildirmiş. Davet gönderilemez." };
  // Rehberdeki firmayla ilk teması biz kurarız: şirketin kaydı ve adresin güncel İYS onayı olmadan tek tek de gönderilmez
  if (invite.directoryFirmId) {
    if (!view.requested) return { ok: false, reason: "error", message: "Bu firmayı bekleyen açık bir teklif talebi kalmadı." };
    const fresh = invite.iysStatus === "onay" && invite.iysCheckedAt && invite.iysCheckedAt.getTime() > Date.now() - IYS_VALID_DAYS * 86_400_000;
    if (!fresh || !companyReady((await getAutoInviteSettings()).sender)) return { ok: false, reason: "opted_out", message: "Bu adres İYS'de denetlenmeden e-posta gönderilemez (Tanıtım ve Davet ekranı)." };
  }
  if (!opts.force && (await invitesEmailedToday()) >= DAILY_INVITE_EMAIL_LIMIT)
    return { ok: false, reason: "daily_limit", message: `Bugünkü davet e-postası sınırına (${DAILY_INVITE_EMAIL_LIMIT}) ulaşıldı. Kalanlar yarın gönderilebilir.` };

  const base = env.APP_URL.replace(/\/$/, "");
  const url = inviteUrl(base, code);
  const c = inviteCopy(view);
  const personal = (view.source === "couple" && view.coupleName) || (view.source === "business" && view.inviterName);
  const subject = view.requested ? `${view.businessName}, bir çift sizden teklif istiyor` : view.source === "couple" && view.coupleName ? `Müşteriniz ${view.coupleName} sizi DüğünOS'a davet ediyor` : view.source === "business" && view.inviterName ? `${view.inviterName} sizi DüğünOS'a davet ediyor` : `${view.businessName}, DüğünOS'ta ücretsiz yerinizi ayırdık`;
  const optoutUrl = `${base}/abonelikten-cik/${code}`;
  const sender = senderLine((await getAutoInviteSettings()).sender);
  const senderText = sender ? `\n\n${sender}` : "";
  const text = `${inviteMessage(view, url)}\n\nBenzer davetleri almak istemiyorsanız: ${optoutUrl}${senderText}`;
  const html = vendorInviteMailHtml({
    senderLine: sender,
    subject,
    appUrl: base,
    url,
    imageUrl: `${url}/gorsel?boyut=kare&e=1`,
    optoutUrl,
    greeting: view.contactName ? `Merhaba ${view.contactName},` : `Merhaba ${view.businessName} ekibi,`,
    intro: personal ? c.message : view.requested ? `${c.message} ${c.highlight}` : `DüğünOS, Türkiye'nin yeni düğün planlama platformu. ${c.message} ${c.highlight}`,
    benefits: [...INVITE_BENEFITS],
    cta: c.cta,
  });
  try {
    const r = await sendMail({ to: invite.email, subject, text, html, headers: { "List-Unsubscribe": `<${optoutUrl}>` } });
    await db.update(s.vendorInvites).set({ emailSentAt: new Date(), emailError: r.delivered ? null : "Geliştirme ortamı: e-posta yalnızca günlüğe yazıldı." }).where(eq(s.vendorInvites.id, invite.id));
    return { ok: true };
  } catch (e) {
    const message = e instanceof Error ? e.message.slice(0, 300) : "E-posta gönderilemedi.";
    // Kota, anahtar ya da sunucu sorunu adresin hatası değildir: davet sırada kalır
    if (/Resend (?!400|422)\d{3}/.test(message)) return { ok: false, reason: "temporary", message };
    await db.update(s.vendorInvites).set({ emailError: message }).where(eq(s.vendorInvites.id, invite.id));
    return { ok: false, reason: "error", message };
  }
}

/** Sayfa ya da e-postadaki görsel açıldığında. */
export async function markInviteOpened(id: string) {
  await db
    .update(s.vendorInvites)
    .set({ openCount: sql`${s.vendorInvites.openCount} + 1`, openedAt: sql`coalesce(${s.vendorInvites.openedAt}, now())` })
    .where(eq(s.vendorInvites.id, id));
}

/**
 * Davetle gelen firma kaydolunca: davet "kaydoldu" olur, aynı e-postaya ait diğer açık davetler de kapanır,
 * firmayı davet eden çifte ya da firmaya bildirim gider. Bağlantıya dokunmadan kaydolan firma e-posta ya da telefonundan tanınır.
 */
export async function markInviteRegistered(code: string | null | undefined, businessId: string, businessEmail: string | null, businessPhone: string | null = null) {
  // Kaydın geldiği davet, e-posta/telefondan eşleşenlerden önce sayılır (ödül ilk davete verilir)
  const now = new Date();
  const updated = code
    ? await db
        .update(s.vendorInvites)
        .set({ registeredAt: now, businessId })
        .where(and(eq(s.vendorInvites.code, code), isNull(s.vendorInvites.registeredAt)))
        .returning()
    : [];
  const phone = normalizePhone(businessPhone);
  const same = [businessEmail ? eq(s.vendorInvites.email, businessEmail.toLowerCase()) : undefined, phone ? eq(s.vendorInvites.phone, phone) : undefined].filter(Boolean);
  const matched = same.length
    ? await db
        .update(s.vendorInvites)
        .set({ registeredAt: new Date(now.getTime() + 1), businessId })
        .where(and(or(...same), isNull(s.vendorInvites.registeredAt)))
        .returning()
    : [];
  for (const inv of updated) {
    if (inv.source === "couple" && inv.invitedBy)
      await notify(inv.invitedBy, {
        type: "vendor_invite_joined",
        title: `${inv.businessName} DüğünOS'a katıldı`,
        body: "Davet ettiğiniz firma kaydını tamamladı. Onaylandığında profilini görebilir, teklif isteyebilirsiniz.",
        link: "/panel/firma-davet",
      }).catch(() => undefined);
  }
  for (const inv of [...updated, ...matched]) {
    if (inv.source === "business" && inv.invitedBy)
      await notify(inv.invitedBy, {
        type: "vendor_invite_joined",
        title: `${inv.businessName} davetinizle kaydoldu`,
        body: "Belgeleri onaylandığında kazandığınız öne çıkma süresini size bildireceğiz.",
        link: "/isletme/davet/firma",
      }).catch(() => undefined);
  }
}

export async function inviteStats(where?: ReturnType<typeof eq>) {
  const [r] = await db
    .select({
      total: sql<number>`count(*)`.mapWith(Number),
      emailed: sql<number>`count(${s.vendorInvites.emailSentAt})`.mapWith(Number),
      whatsapp: sql<number>`count(${s.vendorInvites.whatsappAt})`.mapWith(Number),
      opened: sql<number>`count(${s.vendorInvites.openedAt})`.mapWith(Number),
      registered: sql<number>`count(${s.vendorInvites.registeredAt})`.mapWith(Number),
    })
    .from(s.vendorInvites)
    .where(where);
  return r;
}

