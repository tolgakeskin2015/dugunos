"use server";
import { revalidatePath } from "next/cache";
import { after } from "next/server";
import { refreshReviewSummary } from "@/server/review-summary";
import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { zodFieldErrors, type ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { env, isProd } from "@/lib/env";
import { CRITERIA_KEYS, REPORT_REASONS, REVIEW_MIN_BODY, reservationReviewEligibility, reviewFlags } from "@/lib/reviews";
import { AuthzError, assertAdmin, assertBusiness, assertCouple } from "@/server/authz";
import { sendMail } from "@/server/mail";
import { notifyAdminsLater } from "@/server/admins";
import { afterResponse } from "@/server/after-response";
import { notify } from "@/server/notify";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const uuid = z.string().uuid();

async function notifyBusinessManagers(businessId: string, n: { type: string; title: string; body?: string; link?: string }) {
  const members = await db
    .select({ userId: s.businessMembers.userId })
    .from(s.businessMembers)
    .where(and(eq(s.businessMembers.businessId, businessId), inArray(s.businessMembers.role, ["owner", "manager"])));
  for (const m of members) await notify(m.userId, n);
}

// ───────────── İşletme: çifti rezervasyona bağlama ─────────────

/**
 * İşletme, rezervasyonu DüğünOS hesabı olan çifte bağlamak için e-posta daveti gönderir.
 * Çift kendi hesabından kabul etmeden rezervasyon hesabına bağlanmaz ve değerlendirme yazılamaz.
 */
/** Rezervasyonun müşteri kartı bir çift hesabına bağlıysa eşlerden birinin adresi. */
async function linkedCoupleEmail(businessId: string, reservationId: string) {
  const [u] = await db
    .select({ email: s.users.email })
    .from(s.reservations)
    .innerJoin(s.customers, eq(s.customers.id, s.reservations.customerId))
    .innerJoin(s.coupleMembers, and(eq(s.coupleMembers.coupleId, s.customers.coupleId), eq(s.coupleMembers.role, "partner")))
    .innerJoin(s.users, eq(s.users.id, s.coupleMembers.userId))
    .where(and(eq(s.reservations.id, reservationId), eq(s.reservations.businessId, businessId)))
    .orderBy(s.coupleMembers.createdAt)
    .limit(1);
  return u?.email.toLowerCase();
}

export async function inviteCoupleToReservation(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const typed = String(fd.get("email") ?? "").trim();
    const id = uuid.parse(fd.get("id"));
    // Davetle katılmış müşteride adres yazılmaz: istek çiftin kendi hesabına gider, adres firmaya gösterilmez
    const email = typed ? z.string().toLowerCase().email().max(320).safeParse(typed).data : await linkedCoupleEmail(ctx.businessId, id);
    if (!email) return { fieldErrors: { email: "Geçerli bir e-posta girin." } };
    const [r] = await db.select().from(s.reservations).where(and(eq(s.reservations.id, id), eq(s.reservations.businessId, ctx.businessId)));
    if (!r) return { error: "Rezervasyon bulunamadı." };
    if (r.status === "cancelled") return { error: "İptal edilmiş rezervasyon için davet gönderilemez." };
    if (r.coupleId) return { error: "Bu rezervasyon zaten bir çift hesabına bağlı." };
    await db.update(s.reservations).set({ inviteEmail: email, inviteSentAt: new Date() }).where(eq(s.reservations.id, id));
    await afterResponse(() => sendMail({
      to: email,
      subject: `${ctx.business.displayName} rezervasyonunuzu DüğünOS hesabınıza eklemek istiyor`,
      text: `${ctx.business.displayName}, "${r.title}" rezervasyonunu DüğünOS hesabınıza eklemek için onayınızı istiyor.\n\nOnaylamak için bu e-posta adresiyle giriş yapın veya ücretsiz hesap oluşturun:\n${env.APP_URL}/panel/rezervasyonlar\n\nOnayladığınızda rezervasyonu panelinizden takip edebilir, hizmet tamamlandıktan sonra doğrulanmış değerlendirme yazabilirsiniz. Bu isteği tanımıyorsanız yok sayın.`,
    }));
    const [u] = await db.select({ id: s.users.id }).from(s.users).where(eq(sql`lower(${s.users.email})`, email));
    if (u) await notify(u.id, { type: "review_invite", title: `${ctx.business.displayName} bir rezervasyonu hesabınıza eklemek istiyor`, link: "/panel/rezervasyonlar" });
    await audit({ actorUserId: ctx.viewer.id, action: "reservation.invite_couple", entityType: "reservation", entityId: id, metadata: { businessId: ctx.businessId } });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Davet gönderildi. Çift onayladığında rezervasyon hesabına bağlanacak." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Çift: daveti kabul / ret ─────────────

export async function respondReservationInvite(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    return await answerReservationInvite(fd);
  } catch (e) {
    return fail(e);
  }
}

async function answerReservationInvite(fd: FormData): Promise<ActionState> {
  const ctx = await assertCouple("reservations", { edit: true });
  const id = uuid.parse(fd.get("id"));
  const accept = fd.get("decision") === "accept";
  const [u] = await db.select({ email: s.users.email, verified: s.users.emailVerifiedAt }).from(s.users).where(eq(s.users.id, ctx.viewer.id));
  if (isProd && !u?.verified) throw new AuthzError("Onaylamak için önce e-posta adresinizi doğrulayın. Sayfanın üstündeki \"Bağlantıyı tekrar gönder\" düğmesiyle yeni bağlantı isteyebilirsiniz.");
  const email = (u?.email ?? "").toLowerCase();
  const [r] = await db
    .select()
    .from(s.reservations)
    .where(and(eq(s.reservations.id, id), isNull(s.reservations.coupleId), eq(s.reservations.inviteEmail, email)));
  if (!r) throw new AuthzError("Davet bulunamadı.");
  if (accept) {
    await db.update(s.reservations).set({ coupleId: ctx.coupleId, confirmedByCoupleAt: new Date(), inviteEmail: null }).where(eq(s.reservations.id, id));
    if (r.customerId) await db.update(s.customers).set({ coupleId: ctx.coupleId }).where(and(eq(s.customers.id, r.customerId), eq(s.customers.businessId, r.businessId)));
    await notifyBusinessManagers(r.businessId, { type: "reservation_confirmed", title: `"${r.title}" rezervasyonu çift tarafından onaylandı`, link: "/isletme/takvim" });
  } else {
    await db.update(s.reservations).set({ inviteEmail: null }).where(eq(s.reservations.id, id));
  }
  await audit({ actorUserId: ctx.viewer.id, action: accept ? "reservation.couple_accept" : "reservation.couple_decline", entityType: "reservation", entityId: id });
  revalidatePath("/panel", "layout");
  return { ok: true, message: accept ? "Rezervasyon hesabınıza eklendi." : "Bildiriminiz alındı; rezervasyon hesabınıza eklenmedi." };
}

// ───────────── Çift: değerlendirme yazma ─────────────

const stars = z.coerce.number({ message: "Puan seçin." }).int().min(1, "Puan seçin.").max(5);

export async function submitReview(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("reservations", { edit: true });
    const parsed = z
      .object({
        reservationId: uuid,
        rating: stars,
        title: z.string().trim().max(120).optional(),
        body: z.string().trim().min(REVIEW_MIN_BODY, `En az ${REVIEW_MIN_BODY} karakterlik bir açıklama yazın.`).max(3000),
        recommend: z.enum(["yes", "no"], { message: "Tavsiye eder misiniz?" }),
        ...Object.fromEntries(CRITERIA_KEYS.map((k) => [k, stars])),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data as Record<string, unknown> & { reservationId: string; rating: number; title?: string; body: string; recommend: "yes" | "no" };
    const [r] = await db
      .select({ r: s.reservations, businessStatus: s.businesses.status })
      .from(s.reservations)
      .innerJoin(s.businesses, eq(s.businesses.id, s.reservations.businessId))
      .where(eq(s.reservations.id, d.reservationId));
    if (!r) return { error: "Rezervasyon bulunamadı." };
    const el = reservationReviewEligibility({ ...r.r, businessStatus: r.businessStatus }, { coupleId: ctx.coupleId, role: ctx.role });
    if (!el.ok) return { error: el.reason };
    const criteria = Object.fromEntries(CRITERIA_KEYS.map((k) => [k, d[k] as number]));
    const text = `${d.title ?? ""}\n${d.body}`;
    const values = {
      rating: d.rating,
      criteria,
      recommend: d.recommend === "yes",
      title: d.title || null,
      body: d.body,
      flags: reviewFlags(text),
      status: "pending",
      publishedAt: null,
      moderatedAt: null,
      moderatedBy: null,
      moderationNote: null,
    };
    const [existing] = await db.select().from(s.reviews).where(eq(s.reviews.reservationId, r.r.id));
    if (existing) {
      if (existing.coupleId !== ctx.coupleId) return { error: "Bu rezervasyon için değerlendirme yazılmış." };
      await db.update(s.reviews).set({ ...values, authorUserId: ctx.viewer.id }).where(eq(s.reviews.id, existing.id));
      await audit({ actorUserId: ctx.viewer.id, action: "review.update", entityType: "review", entityId: existing.id });
    } else {
      const [row] = await db
        .insert(s.reviews)
        .values({ ...values, businessId: r.r.businessId, authorUserId: ctx.viewer.id, coupleId: ctx.coupleId, reservationId: r.r.id })
        .returning({ id: s.reviews.id });
      await audit({ actorUserId: ctx.viewer.id, action: "review.create", entityType: "review", entityId: row.id });
    }
    await notifyAdminsLater("admin.reviews.moderate", { type: "admin_review", title: "Yayın onayı bekleyen değerlendirme", body: `${d.rating}/5 puanlı bir değerlendirme denetiminizi bekliyor.`, link: "/yonetim/yorumlar" });
    revalidatePath("/panel", "layout");
    return { ok: true, message: "Değerlendirmeniz alındı. Denetimden sonra yayınlanacak." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── İşletme: yanıt ve itiraz ─────────────

export async function replyToReview(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = z.object({ id: uuid, reply: z.string().trim().max(2000) }).safeParse({ id: fd.get("id"), reply: fd.get("reply") ?? "" });
    if (!parsed.success) return { fieldErrors: { reply: "Yanıt en fazla 2000 karakter olabilir." } };
    const { id, reply } = parsed.data;
    const [rv] = await db.select().from(s.reviews).where(and(eq(s.reviews.id, id), eq(s.reviews.businessId, ctx.businessId), eq(s.reviews.status, "published")));
    if (!rv) return { error: "Değerlendirme bulunamadı." };
    await db
      .update(s.reviews)
      .set({ businessReply: reply || null, businessRepliedAt: reply ? new Date() : null, businessReplyBy: reply ? ctx.viewer.id : null })
      .where(eq(s.reviews.id, id));
    await audit({ actorUserId: ctx.viewer.id, action: reply ? "review.reply" : "review.reply_delete", entityType: "review", entityId: id });
    if (reply) await notify(rv.authorUserId, { type: "review_status", title: `${ctx.business.displayName} değerlendirmenize yanıt verdi`, link: `/firma/${ctx.business.slug}` });
    revalidatePath("/", "layout");
    return { ok: true, message: reply ? "Yanıtınız yayınlandı." : "Yanıt kaldırıldı." };
  } catch (e) {
    return fail(e);
  }
}

export async function reportReview(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = z
      .object({ id: uuid, reason: z.enum(Object.keys(REPORT_REASONS) as [keyof typeof REPORT_REASONS]), details: z.string().trim().min(10, "Kısaca açıklayın (en az 10 karakter).").max(2000) })
      .safeParse({ id: fd.get("id"), reason: fd.get("reason"), details: fd.get("details") ?? "" });
    if (!parsed.success) return { fieldErrors: { details: parsed.error.issues[0].message } };
    const d = parsed.data;
    const [rv] = await db.select({ id: s.reviews.id }).from(s.reviews).where(and(eq(s.reviews.id, d.id), eq(s.reviews.businessId, ctx.businessId), eq(s.reviews.status, "published")));
    if (!rv) return { error: "Değerlendirme bulunamadı." };
    const ins = await db
      .insert(s.reviewReports)
      .values({ reviewId: d.id, reporterUserId: ctx.viewer.id, businessId: ctx.businessId, reason: d.reason, details: d.details })
      .onConflictDoNothing()
      .returning({ id: s.reviewReports.id });
    if (!ins.length) return { error: "Bu değerlendirme için zaten itiraz ettiniz." };
    await notifyAdminsLater("admin.reviews.moderate", { type: "admin_review", title: `Yoruma itiraz: ${ctx.business.displayName}`, body: d.details.slice(0, 500), link: "/yonetim/yorumlar?durum=itiraz" });
    await audit({ actorUserId: ctx.viewer.id, action: "review.report", entityType: "review", entityId: d.id, metadata: { reason: d.reason } });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "İtirazınız yönetime iletildi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Yönetim: yorum denetimi ─────────────

export async function moderateReview(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.reviews.moderate");
    const parsed = z
      .object({ id: uuid, decision: z.enum(["publish", "reject", "hide"]), note: z.string().trim().max(1000) })
      .safeParse({ id: fd.get("id"), decision: fd.get("decision"), note: fd.get("note") ?? "" });
    if (!parsed.success) return { error: "Geçersiz istek." };
    const d = parsed.data;
    if (d.decision !== "publish" && d.note.length < 5) return { fieldErrors: { note: "Ret veya gizleme için gerekçe yazın (çifte iletilir)." } };
    const [rv] = await db.select().from(s.reviews).where(eq(s.reviews.id, d.id));
    if (!rv) return { error: "Değerlendirme bulunamadı." };
    const status = d.decision === "publish" ? "published" : d.decision === "reject" ? "rejected" : "hidden";
    await db
      .update(s.reviews)
      .set({ status, moderatedBy: viewer.id, moderatedAt: new Date(), moderationNote: d.note || null, publishedAt: status === "published" ? (rv.publishedAt ?? new Date()) : rv.publishedAt })
      .where(eq(s.reviews.id, d.id));
    await audit({ actorUserId: viewer.id, action: `review.${d.decision}`, entityType: "review", entityId: d.id, metadata: { businessId: rv.businessId } });
    const titles = { published: "Değerlendirmeniz yayınlandı", rejected: "Değerlendirmeniz yayınlanmadı", hidden: "Değerlendirmeniz yayından kaldırıldı" } as const;
    await notify(rv.authorUserId, { type: "review_status", title: titles[status], body: d.note || undefined, link: "/panel/rezervasyonlar" });
    if (status === "published") await notifyBusinessManagers(rv.businessId, { type: "new_review", title: `Yeni değerlendirme: ${rv.rating}/5`, link: "/isletme/yorumlar" });
    // Yapay zekâ özeti yanıtı bekletmeden, istek bittikten sonra yenilenir
    after(() => refreshReviewSummary(rv.businessId).catch((e) => console.error("[ai] summary refresh", e)));
    revalidatePath("/", "layout");
    return { ok: true, message: "Karar kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function resolveReviewReport(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.reviews.moderate");
    const parsed = z.object({ id: uuid, decision: z.enum(["upheld", "dismissed"]), note: z.string().trim().max(1000) }).safeParse({ id: fd.get("id"), decision: fd.get("decision"), note: fd.get("note") ?? "" });
    if (!parsed.success) return { error: "Geçersiz istek." };
    const d = parsed.data;
    if (d.note.length < 5) return { fieldErrors: { note: "Karar gerekçesi yazın." } };
    const [rep] = await db.select().from(s.reviewReports).where(and(eq(s.reviewReports.id, d.id), eq(s.reviewReports.status, "open")));
    if (!rep) return { error: "İtiraz bulunamadı." };
    await db.transaction(async (tx) => {
      await tx.update(s.reviewReports).set({ status: d.decision, resolvedBy: viewer.id, resolvedAt: new Date() }).where(eq(s.reviewReports.id, d.id));
      if (d.decision === "upheld") await tx.update(s.reviews).set({ status: "hidden", moderatedBy: viewer.id, moderatedAt: new Date(), moderationNote: d.note }).where(eq(s.reviews.id, rep.reviewId));
    });
    await audit({ actorUserId: viewer.id, action: `review_report.${d.decision}`, entityType: "review", entityId: rep.reviewId, metadata: { reportId: d.id } });
    if (rep.reporterUserId) await notify(rep.reporterUserId, { type: "new_review", title: d.decision === "upheld" ? "İtirazınız kabul edildi; yorum yayından kaldırıldı" : "İtirazınız incelendi; yorum yayında kalacak", body: d.note, link: "/isletme/yorumlar" });
    revalidatePath("/", "layout");
    return { ok: true, message: "İtiraz sonuçlandırıldı." };
  } catch (e) {
    return fail(e);
  }
}
