"use server";
import { revalidatePath } from "next/cache";
import { and, eq, inArray, isNull, or } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { type ActionState, zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { env } from "@/lib/env";
import { rateLimit } from "@/lib/rate-limit";
import { MERGED_CATEGORIES } from "@/lib/categories";
import { inviteMessage, inviteUrl, isInviteDesign, matchKey, normalizeEmail, normalizePhone, parseInviteRows, type InviteDesign } from "@/lib/vendor-invite";
import { AuthzError, assertAdmin, assertBusiness, assertCouple, getBusinessContext, getViewer } from "@/server/authz";
import { companyReady } from "@/lib/auto-invite";
import { sendQueuedInvites } from "@/server/auto-invite";
import { freshInviteCode } from "@/server/invite-code";
import { getAutoInviteSettings } from "@/server/auto-invite-settings";
import { DAILY_INVITE_EMAIL_LIMIT, invitesEmailedToday, isOptedOut, loadInvite, sendInviteEmail } from "@/server/vendor-invites";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const bool = (v: FormDataEntryValue | null) => v === "on" || v === "true";
const optUuid = z.union([z.string().uuid(), z.literal("")]).optional().transform((v) => v || null);
const optInt = z.union([z.coerce.number().int().positive(), z.literal("")]).optional().transform((v) => (v === "" || v == null ? null : v));

const inviteSchema = z.object({
  businessName: z.string().trim().min(2, "Firma adını girin.").max(160),
  contactName: z.string().trim().max(120).optional().transform((v) => v || null),
  email: z.string().trim().max(254).optional().transform((v, ctx) => {
    if (!v) return null;
    const e = normalizeEmail(v);
    if (!e) ctx.addIssue({ code: "custom", message: "Geçerli bir e-posta girin." });
    return e;
  }),
  phone: z.string().trim().max(32).optional().transform((v, ctx) => {
    if (!v) return null;
    if (!normalizePhone(v)) ctx.addIssue({ code: "custom", message: "Geçerli bir telefon girin (05xx xxx xx xx)." });
    return v;
  }),
  categoryId: optUuid,
  cityId: optInt,
  districtId: optInt,
});

/** Aynı firma daha önce kaydolmuş ya da davet edilmiş mi? (e-posta/telefon üzerinden) */
async function existingFor(email: string | null, phone: string | null) {
  if (email) {
    const [biz] = await db.select({ id: s.businesses.id }).from(s.businesses).where(eq(s.businesses.email, email)).limit(1);
    if (biz) return "registered" as const;
    const [u] = await db.select({ id: s.users.id }).from(s.users).where(eq(s.users.email, email)).limit(1);
    if (u) return "registered" as const;
  }
  const conds = [email ? eq(s.vendorInvites.email, email) : undefined, phone ? eq(s.vendorInvites.phone, phone) : undefined].filter(Boolean);
  if (!conds.length) return null;
  const [inv] = await db.select({ code: s.vendorInvites.code }).from(s.vendorInvites).where(and(eq(s.vendorInvites.source, "admin"), or(...conds))).limit(1);
  return inv ? ("invited" as const) : null;
}

const designOf = (v: FormDataEntryValue | null): InviteDesign => (isInviteDesign(v) ? v : "foto");

// ───────────── Yönetim ─────────────

export async function adminCreateInvite(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.businesses.manage");
    const parsed = inviteSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const phone = normalizePhone(d.phone);
    const dup = await existingFor(d.email, phone);
    if (dup === "registered") return { error: "Bu e-posta ile kayıtlı bir firma ya da kullanıcı zaten var." };
    if (dup === "invited") return { error: "Bu firma daha önce davet edilmiş. Listeden tekrar gönderebilirsiniz." };
    const code = await freshInviteCode();
    await db.insert(s.vendorInvites).values({ code, source: "admin", invitedBy: viewer.id, ...d, phone, design: designOf(fd.get("design")) });
    await audit({ actorUserId: viewer.id, action: "vendor_invite.create", entityType: "vendor_invite", metadata: { code } });
    let message = `${d.businessName} için davet oluşturuldu.`;
    if (bool(fd.get("sendEmail")) && d.email) {
      const r = await sendInviteEmail(code);
      message += r.ok ? " Davet e-postası gönderildi." : ` E-posta gönderilmedi: ${r.message}`;
    }
    revalidatePath("/yonetim/firma-davetleri");
    return { ok: true, message, data: { code } };
  } catch (e) {
    return fail(e);
  }
}

export async function adminImportInvites(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.businesses.manage");
    let text = String(fd.get("rows") ?? "");
    const file = fd.get("file");
    if (file instanceof File && file.size > 0) {
      if (file.size > 1_000_000) return { error: "Dosya en fazla 1 MB olabilir." };
      text = await file.text();
    }
    const { rows, errors } = parseInviteRows(text);
    if (!rows.length) return { error: errors[0] ?? "Liste boş. Her satıra bir firma yazın ya da CSV dosyası seçin." };

    const [cats, cities] = await Promise.all([
      db.select({ id: s.categories.id, name: s.categories.name, slug: s.categories.slug, parentId: s.categories.parentId }).from(s.categories).where(eq(s.categories.isActive, true)),
      db.select({ id: s.cities.id, name: s.cities.name }).from(s.cities),
    ]);
    const catBy = new Map<string, string>();
    // Önce alt kategoriler (firmanın asıl hizmeti), ardından ana gruplar
    for (const c of [...cats].sort((a, b) => Number(Boolean(b.parentId)) - Number(Boolean(a.parentId)))) {
      for (const k of [matchKey(c.name), matchKey(c.slug)]) if (!catBy.has(k)) catBy.set(k, c.id);
    }
    for (const [slug, m] of Object.entries(MERGED_CATEGORIES)) {
      const id = catBy.get(matchKey(m.to));
      if (id) for (const k of [slug, ...m.names].map(matchKey)) if (!catBy.has(k)) catBy.set(k, id);
    }
    const cityBy = new Map(cities.map((c) => [matchKey(c.name), c.id]));
    const cityIds = Array.from(new Set(rows.map((r) => (r.city ? cityBy.get(matchKey(r.city)) : undefined)).filter((v): v is number => Boolean(v))));
    const dists = cityIds.length ? await db.select({ id: s.districts.id, name: s.districts.name, cityId: s.districts.cityId }).from(s.districts).where(inArray(s.districts.cityId, cityIds)) : [];
    const distBy = new Map(dists.map((d) => [`${d.cityId}:${matchKey(d.name)}`, d.id]));

    const design = designOf(fd.get("design"));
    const warnings = [...errors];
    const created: string[] = [];
    let skipped = 0;
    const seen = new Set<string>();
    for (const [i, r] of rows.entries()) {
      const email = normalizeEmail(r.email);
      const phone = normalizePhone(r.phone);
      const key = email ?? phone ?? `${matchKey(r.businessName)}:${r.city ?? ""}`;
      if (seen.has(key) || (await existingFor(email, phone))) {
        skipped++;
        continue;
      }
      seen.add(key);
      const categoryId = r.category ? (catBy.get(matchKey(r.category)) ?? null) : null;
      if (r.category && !categoryId) warnings.push(`${r.businessName}: "${r.category}" kategorisi bulunamadı, kategorisiz eklendi.`);
      const cityId = r.city ? (cityBy.get(matchKey(r.city)) ?? null) : null;
      if (r.city && !cityId) warnings.push(`${r.businessName}: "${r.city}" ili bulunamadı.`);
      const districtId = cityId && r.district ? (distBy.get(`${cityId}:${matchKey(r.district)}`) ?? null) : null;
      if (r.phone && !phone) warnings.push(`${r.businessName}: telefon geçersiz, boş bırakıldı.`);
      const code = await freshInviteCode();
      await db.insert(s.vendorInvites).values({
        code,
        source: "admin",
        invitedBy: viewer.id,
        businessName: r.businessName.slice(0, 160),
        contactName: r.contactName?.slice(0, 120) || null,
        email,
        phone,
        categoryId,
        cityId,
        districtId,
        design,
      });
      created.push(code);
      if (i > 2000) break;
    }
    await audit({ actorUserId: viewer.id, action: "vendor_invite.import", entityType: "vendor_invite", metadata: { created: created.length, skipped } });

    revalidatePath("/yonetim/firma-davetleri");
    const parts = [`${created.length} firma eklendi.`];
    if (skipped) parts.push(`${skipped} firma zaten kayıtlı ya da davetli olduğu için atlandı.`);
    if (created.length) parts.push("E-postası olanlar İYS denetiminden sonra Tanıtım ve Davet ekranındaki sıraya girer.");
    if (warnings.length) parts.push(`Uyarılar: ${warnings.slice(0, 8).join(" ")}${warnings.length > 8 ? ` (+${warnings.length - 8} uyarı daha)` : ""}`);
    return { ok: true, message: parts.join(" ") };
  } catch (e) {
    return fail(e);
  }
}

export async function adminSendInvite(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await assertAdmin("admin.businesses.manage");
    const r = await sendInviteEmail(z.string().max(32).parse(fd.get("code")));
    revalidatePath("/yonetim/firma-davetleri");
    return r.ok ? { ok: true, message: "Davet gönderildi." } : { error: r.message };
  } catch (e) {
    return fail(e);
  }
}

/** İYS denetiminden geçmiş, henüz gönderilmemiş davetleri günlük sınıra kadar hemen gönderir. */
export async function adminSendPending(): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.businesses.manage");
    const room = DAILY_INVITE_EMAIL_LIMIT - (await invitesEmailedToday());
    if (room <= 0) return { error: `Bugünkü davet e-postası sınırına (${DAILY_INVITE_EMAIL_LIMIT}) ulaşıldı. Kalanlar yarın gönderilebilir.` };
    if (!companyReady((await getAutoInviteSettings()).sender)) return { error: "Önce Tanıtım ve Davet ekranında şirket unvanını ve MERSİS numarasını kaydedin. Mevzuat bu bilgilerin davette yazmasını istiyor." };
    const r = await sendQueuedInvites(room);
    await audit({ actorUserId: viewer.id, action: "vendor_invite.send_pending", entityType: "vendor_invite", metadata: { sent: r.sent, failed: r.failed } });
    revalidatePath("/yonetim/firma-davetleri");
    if (r.stopped) return { error: `${r.sent} davet gönderildi, sonra durdu: ${r.stopped}` };
    if (!r.sent && !r.failed) return { error: "Gönderilebilecek davet yok. Toplu davet için adreslerin önce İYS'de denetlenmesi gerekir (Tanıtım ve Davet ekranı)." };
    return { ok: true, message: `${r.sent} davet e-postası gönderildi.${r.failed ? ` ${r.failed} gönderilemedi (satırdaki nedene bakın).` : ""}` };
  } catch (e) {
    return fail(e);
  }
}

export async function adminDeleteInvite(fd: FormData) {
  const { viewer } = await assertAdmin("admin.businesses.manage");
  const id = z.string().uuid().parse(fd.get("id"));
  await db.delete(s.vendorInvites).where(eq(s.vendorInvites.id, id));
  await audit({ actorUserId: viewer.id, action: "vendor_invite.delete", entityType: "vendor_invite", entityId: id });
  revalidatePath("/yonetim/firma-davetleri");
}

/** WhatsApp ile paylaşıldı işareti (yönetici ya da daveti oluşturan çift). */
export async function markInviteWhatsapp(code: string) {
  const viewer = await getViewer();
  if (!viewer) return;
  const [inv] = await db.select().from(s.vendorInvites).where(eq(s.vendorInvites.code, String(code).slice(0, 16))).limit(1);
  if (!inv) return;
  if (viewer.accountType === "admin") {
    await assertAdmin("admin.businesses.manage");
  } else if (viewer.accountType === "business") {
    const ctx = await getBusinessContext();
    if (!ctx || ctx.businessId !== inv.inviterBusinessId) return;
  } else {
    const ctx = await assertCouple().catch(() => null);
    if (!ctx || ctx.coupleId !== inv.coupleId) return;
  }
  if (!inv.whatsappAt) await db.update(s.vendorInvites).set({ whatsappAt: new Date() }).where(eq(s.vendorInvites.id, inv.id));
}

// ───────────── Çift ─────────────

export async function coupleCreateInvite(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple(undefined, { edit: true });
    const parsed = inviteSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (!(await rateLimit(`vendor-invite:couple:${ctx.coupleId}`, 20, 86400))) return { error: "Bugün en fazla 20 firma davet edebilirsiniz. Yarın tekrar deneyin." };
    const phone = normalizePhone(d.phone);
    if (d.email) {
      const [biz] = await db.select({ slug: s.businesses.slug, status: s.businesses.status }).from(s.businesses).where(eq(s.businesses.email, d.email)).limit(1);
      if (biz) return { error: biz.status === "approved" ? `Bu firma zaten DüğünOS'ta: dugunos.com/firma/${biz.slug}` : "Bu firma DüğünOS'a kayıtlı, onay sürecinde." };
    }
    const [mine] = await db
      .select({ code: s.vendorInvites.code })
      .from(s.vendorInvites)
      .where(and(eq(s.vendorInvites.coupleId, ctx.coupleId), or(...[d.email ? eq(s.vendorInvites.email, d.email) : undefined, phone ? eq(s.vendorInvites.phone, phone) : undefined, eq(s.vendorInvites.businessName, d.businessName)].filter(Boolean))))
      .limit(1);
    if (mine) return { ok: true, message: "Bu firmayı zaten davet etmişsiniz. Aşağıdan tekrar paylaşabilirsiniz.", data: { code: mine.code } };
    const code = await freshInviteCode();
    await db.insert(s.vendorInvites).values({ code, source: "couple", invitedBy: ctx.viewer.id, coupleId: ctx.coupleId, ...d, phone, design: designOf(fd.get("design")) });
    let message = `${d.businessName} için davetiyeniz hazır. WhatsApp'tan gönderebilir ya da görseli indirebilirsiniz.`;
    if (bool(fd.get("sendEmail")) && d.email) {
      if (!(await rateLimit(`vendor-invite:couple-mail:${ctx.coupleId}`, 10, 86400))) message += " Bugünkü e-posta sınırına ulaştınız; WhatsApp ile gönderin.";
      else {
        const r = await sendInviteEmail(code);
        message += r.ok ? " Davet e-postası da gönderildi." : ` E-posta gönderilmedi: ${r.message}`;
      }
    }
    revalidatePath("/panel/firma-davet");
    return { ok: true, message, data: { code } };
  } catch (e) {
    return fail(e);
  }
}

export async function coupleSendInviteEmail(fd: FormData) {
  const ctx = await assertCouple(undefined, { edit: true });
  const code = z.string().parse(fd.get("code"));
  const [inv] = await db.select({ coupleId: s.vendorInvites.coupleId, emailSentAt: s.vendorInvites.emailSentAt }).from(s.vendorInvites).where(eq(s.vendorInvites.code, code)).limit(1);
  if (!inv || inv.coupleId !== ctx.coupleId || inv.emailSentAt) return;
  if (!(await rateLimit(`vendor-invite:couple-mail:${ctx.coupleId}`, 10, 86400))) return;
  await sendInviteEmail(code);
  revalidatePath("/panel/firma-davet");
}

export async function coupleDeleteInvite(fd: FormData) {
  const ctx = await assertCouple(undefined, { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  await db.delete(s.vendorInvites).where(and(eq(s.vendorInvites.id, id), eq(s.vendorInvites.coupleId, ctx.coupleId)));
  revalidatePath("/panel/firma-davet");
}

// ───────────── İşletme (firma daveti) ─────────────

const FIRM_PAGE = "/isletme/davet/firma";
const FIRM_DAILY_INVITES = 20;
const FIRM_DAILY_MAILS = 10;

const firmInviter = async () => {
  const ctx = await assertBusiness(["owner", "manager"]);
  if (ctx.business.status !== "approved") throw new AuthzError("İşletmeniz onaylandıktan sonra firma davet edebilirsiniz.");
  return ctx;
};

async function firmMail(businessId: string, code: string) {
  if (!(await rateLimit(`vendor-invite:firm-mail:${businessId}`, FIRM_DAILY_MAILS, 86400))) return { ok: false as const, message: "Bugünkü e-posta sınırına ulaştınız; WhatsApp ile gönderin." };
  return sendInviteEmail(code);
}

/** Kayıttan hemen sonra formun altında çıkan paylaşım düğmelerinin bilgileri. */
async function shareData(code: string): Promise<Record<string, string>> {
  const loaded = await loadInvite(code);
  const url = inviteUrl(env.APP_URL, code);
  return { code, name: loaded?.view.businessName ?? "", phone: loaded?.invite.phone ?? "", url, text: loaded ? inviteMessage(loaded.view, url) : url };
}

export async function businessCreateInvite(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await firmInviter();
    const parsed = inviteSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const phone = normalizePhone(d.phone);
    const byMail = bool(fd.get("sendEmail"));
    if (!d.email && !phone) return { fieldErrors: { phone: "Telefon ya da e-posta yazın; firma kaydolunca davetiniz bununla tanınır." } };
    if (byMail && !d.email) return { fieldErrors: { email: "E-postayla göndermek için adres yazın." } };
    if (d.email) {
      const [biz] = await db.select({ status: s.businesses.status }).from(s.businesses).where(eq(s.businesses.email, d.email)).limit(1);
      if (biz) return { error: biz.status === "approved" ? "Bu firma zaten DüğünOS'ta. Tedarikçiler & İş Ortakları sayfasından iş ortaklığı önerebilirsiniz." : "Bu firma DüğünOS'a kayıtlı, onay sürecinde." };
    }
    const [mine] = await db
      .select({ code: s.vendorInvites.code })
      .from(s.vendorInvites)
      .where(and(eq(s.vendorInvites.inviterBusinessId, ctx.businessId), or(d.email ? eq(s.vendorInvites.email, d.email) : undefined, phone ? eq(s.vendorInvites.phone, phone) : undefined)))
      .limit(1);
    if (mine) return { ok: true, message: "Bu firmayı zaten davet etmişsiniz. Davetiyenizi tekrar paylaşabilirsiniz.", data: await shareData(mine.code) };
    if (!(await rateLimit(`vendor-invite:firm:${ctx.businessId}`, FIRM_DAILY_INVITES, 86400))) return { error: `Bugün en fazla ${FIRM_DAILY_INVITES} firma davet edebilirsiniz. Yarın tekrar deneyin.` };
    const code = await freshInviteCode();
    await db.insert(s.vendorInvites).values({ code, source: "business", invitedBy: ctx.viewer.id, inviterBusinessId: ctx.businessId, ...d, phone, design: "foto" });
    await audit({ actorUserId: ctx.viewer.id, action: "vendor_invite.create", entityType: "vendor_invite", metadata: { code, businessId: ctx.businessId } });
    let message = `${d.businessName} için davetiye hazır.`;
    if (byMail) {
      const r = await firmMail(ctx.businessId, code);
      message += r.ok ? " E-postayla gönderildi." : ` E-posta gönderilmedi: ${r.message}`;
    }
    revalidatePath(FIRM_PAGE);
    return { ok: true, message, data: await shareData(code) };
  } catch (e) {
    return fail(e);
  }
}

export async function businessSendInviteEmail(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await firmInviter();
    const code = String(fd.get("code") ?? "").slice(0, 16);
    const [inv] = await db.select({ sent: s.vendorInvites.emailSentAt }).from(s.vendorInvites).where(and(eq(s.vendorInvites.code, code), eq(s.vendorInvites.inviterBusinessId, ctx.businessId))).limit(1);
    if (!inv) return { error: "Davet bulunamadı." };
    if (inv.sent) return { error: "Bu davet e-postayla zaten gönderildi." };
    const r = await firmMail(ctx.businessId, code);
    revalidatePath(FIRM_PAGE);
    return r.ok ? { ok: true, message: "E-posta gönderildi." } : { error: r.message };
  } catch (e) {
    return fail(e);
  }
}

/** Kaydolmuş firmanın daveti silinmez; ödül ona bağlıdır. */
export async function businessDeleteInvite(fd: FormData) {
  const ctx = await firmInviter();
  const id = z.string().uuid().parse(fd.get("id"));
  await db.delete(s.vendorInvites).where(and(eq(s.vendorInvites.id, id), eq(s.vendorInvites.inviterBusinessId, ctx.businessId), isNull(s.vendorInvites.registeredAt)));
  revalidatePath(FIRM_PAGE);
}

// ───────────── Abonelikten çık (herkese açık) ─────────────

export async function optOutInvite(_: ActionState, fd: FormData): Promise<ActionState> {
  const code = String(fd.get("code") ?? "").slice(0, 16);
  const [firm] = await db.select({ email: s.vendorInvites.email, phone: s.vendorInvites.phone }).from(s.vendorInvites).where(eq(s.vendorInvites.code, code)).limit(1);
  const [customer] = firm ? [] : await db.select({ email: s.customerInvites.email, phone: s.customerInvites.phone }).from(s.customerInvites).where(eq(s.customerInvites.code, code)).limit(1);
  const inv = firm ?? customer;
  if (!inv) return { error: "Bağlantı geçersiz." };
  const phone = normalizePhone(inv.phone);
  if (!(await isOptedOut(inv.email, phone))) {
    if (inv.email) await db.insert(s.marketingOptouts).values({ email: inv.email }).onConflictDoNothing();
    if (phone) await db.insert(s.marketingOptouts).values({ phone }).onConflictDoNothing();
  }
  return { ok: true, message: "Tamam. Bu adrese bir daha davet ya da tanıtım iletisi gönderilmeyecek." };
}
