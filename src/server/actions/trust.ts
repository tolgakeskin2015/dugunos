"use server";
import { revalidatePath } from "next/cache";
import { and, desc, eq, inArray, isNull } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";
import { BUSINESS_REPORT_REASONS, type BusinessReportReason } from "@/lib/trust";
import { notifyAdminsLater } from "@/server/admins";
import { AuthzError, assertBusiness, assertCouple, getViewer } from "@/server/authz";

/**
 * Firma bildirimi (şikâyet, sahte firma, dolandırıcılık şüphesi, uygunsuz içerik). Yalnızca oturum açmış kullanıcılar;
 * kullanıcı başına günde 5 bildirim ve aynı firmaya açık tek bildirim. Bildiren kişinin kimliği firmaya gösterilmez.
 */
export async function reportBusiness(_: ActionState, fd: FormData): Promise<ActionState> {
  const viewer = await getViewer();
  if (!viewer) return { error: "Bildirim için giriş yapın." };
  const p = z
    .object({
      businessId: z.string().uuid(),
      reason: z.enum(Object.keys(BUSINESS_REPORT_REASONS) as [BusinessReportReason, ...BusinessReportReason[]]),
      body: z.string().trim().min(20, "Lütfen yaşadığınız sorunu en az 20 karakterle anlatın.").max(3000),
    })
    .safeParse(Object.fromEntries(fd));
  if (!p.success) return { fieldErrors: Object.fromEntries(p.error.issues.map((i) => [String(i.path[0]), i.message])) };
  const d = p.data;
  const [biz] = await db.select({ id: s.businesses.id, name: s.businesses.displayName }).from(s.businesses).where(eq(s.businesses.id, d.businessId));
  if (!biz) return { error: "İşletme bulunamadı." };
  const [mine] = await db.select({ id: s.businessMembers.id }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, biz.id), eq(s.businessMembers.userId, viewer.id)));
  if (mine) return { error: "Kendi işletmenizi bildiremezsiniz." };
  const [open] = await db
    .select({ id: s.supportTickets.id })
    .from(s.supportTickets)
    .where(and(eq(s.supportTickets.openedBy, viewer.id), eq(s.supportTickets.businessId, biz.id), eq(s.supportTickets.kind, "firma_bildirimi"), inArray(s.supportTickets.status, ["open", "in_progress"])));
  if (open) return { error: "Bu işletme için açık bir bildiriminiz var; ekibimiz inceliyor." };
  if (!(await rateLimit(`biz-report:${viewer.id}`, 5, 86400))) return { error: "Bugün için bildirim sınırına ulaştınız." };
  const [t] = await db
    .insert(s.supportTickets)
    .values({ openedBy: viewer.id, businessId: biz.id, kind: "firma_bildirimi", subject: `${BUSINESS_REPORT_REASONS[d.reason]}: ${biz.name}`.slice(0, 200), body: d.body })
    .returning({ id: s.supportTickets.id });
  await notifyAdminsLater("admin.support.manage", { type: "admin_case", title: `Firma bildirimi: ${biz.name}`, body: `${BUSINESS_REPORT_REASONS[d.reason]}\n${d.body.slice(0, 500)}`, link: "/yonetim/destek" });
  await audit({ actorUserId: viewer.id, action: "business.report", entityType: "business", entityId: biz.id, metadata: { reason: d.reason, ticketId: t.id } });
  return { ok: true, message: "Bildiriminiz DüğünOS ekibine iletildi. Teşekkür ederiz." };
}

/** Askıya alınan veya reddedilen işletmenin itirazı. İşletme sahibi, açık itiraz yoksa. */
export async function appealBusinessDecision(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner"]);
    if (ctx.business.status !== "suspended" && ctx.business.status !== "rejected") return { error: "İtiraz edilecek bir karar yok." };
    const body = z.string().trim().min(20, "İtirazınızı en az 20 karakterle açıklayın.").max(3000).safeParse(fd.get("body") ?? "");
    if (!body.success) return { fieldErrors: { body: body.error.issues[0].message } };
    const [open] = await db
      .select({ id: s.supportTickets.id })
      .from(s.supportTickets)
      .where(and(eq(s.supportTickets.businessId, ctx.businessId), eq(s.supportTickets.kind, "itiraz"), inArray(s.supportTickets.status, ["open", "in_progress"])));
    if (open) return { error: "İtirazınız inceleniyor; sonuç e-postayla bildirilecek." };
    await db.insert(s.supportTickets).values({ openedBy: ctx.viewer.id, businessId: ctx.businessId, kind: "itiraz", subject: `${ctx.business.status === "suspended" ? "Askıya alma" : "Başvuru reddi"} itirazı: ${ctx.business.displayName}`.slice(0, 200), body: body.data });
    await notifyAdminsLater("admin.support.manage", { type: "admin_case", title: `Karara itiraz: ${ctx.business.displayName}`, body: body.data.slice(0, 500), link: "/yonetim/destek" });
    await audit({ actorUserId: ctx.viewer.id, action: "business.appeal", entityType: "business", entityId: ctx.businessId });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "İtirazınız alındı. DüğünOS ekibi inceleyip size dönecek." };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}

/** Yazışmanın iki tarafından biri mi? Değilse hata; ait olduğu tarafı ve yazışmayı döndürür. */
async function myConversation(fd: FormData) {
  const p = z.object({ requestId: z.string().uuid(), businessId: z.string().uuid() }).safeParse(Object.fromEntries(fd));
  const viewer = await getViewer();
  if (!p.success || !viewer) throw new AuthzError("Yazışma bulunamadı.");
  const [conv] = await db
    .select()
    .from(s.conversations)
    .where(and(eq(s.conversations.contextType, "request"), eq(s.conversations.contextId, p.data.requestId), eq(s.conversations.businessId, p.data.businessId)));
  if (!conv?.coupleId || !conv.businessId) throw new AuthzError("Yazışma bulunamadı.");
  const both = { conv, coupleId: conv.coupleId, businessId: conv.businessId, viewer };
  if (viewer.accountType === "couple") {
    const ctx = await assertCouple("offers", { edit: true });
    if (ctx.coupleId === conv.coupleId) return { ...both, side: "couple" as const };
  } else if (viewer.accountType === "business") {
    const ctx = await assertBusiness(["owner", "manager"]);
    if (ctx.businessId === conv.businessId) return { ...both, side: "business" as const };
  }
  throw new AuthzError("Yazışma bulunamadı.");
}

/** Karşı tarafı engeller veya engeli kaldırır. Engel, iki taraf arasındaki bütün yazışmalarda geçerlidir; karşı tarafa bildirim gitmez. */
export async function toggleConversationBlock(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { coupleId, businessId, side, viewer } = await myConversation(fd);
    const between = and(eq(s.conversations.coupleId, coupleId), eq(s.conversations.businessId, businessId));
    const block = fd.get("engelle") === "1";
    if (block) await db.update(s.conversations).set({ blockedAt: new Date(), blockedSide: side }).where(and(between, isNull(s.conversations.blockedAt)));
    else await db.update(s.conversations).set({ blockedAt: null, blockedSide: null }).where(and(between, eq(s.conversations.blockedSide, side)));
    await audit({ actorUserId: viewer.id, action: block ? "conversation.block" : "conversation.unblock", entityType: "business", entityId: businessId, metadata: { side } });
    revalidatePath("/panel", "layout");
    revalidatePath("/isletme", "layout");
    return { ok: true, message: block ? "Engellendi. Artık birbirinize mesaj gönderemezsiniz." : "Engel kaldırıldı." };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}

/** Uygunsuz mesaj bildirimi: DüğünOS ekibine düşer, karşı tarafa gösterilmez. Aynı yazışma için açık tek bildirim olur. */
export async function reportConversation(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { conv, businessId, side, viewer } = await myConversation(fd);
    const body = z.string().trim().min(10, "Lütfen sorunu en az 10 karakterle anlatın.").max(3000).safeParse(fd.get("body") ?? "");
    if (!body.success) return { fieldErrors: { body: body.error.issues[0].message } };
    const [biz] = await db.select({ name: s.businesses.displayName }).from(s.businesses).where(eq(s.businesses.id, businessId));
    const [open] = await db
      .select({ id: s.supportTickets.id })
      .from(s.supportTickets)
      .where(and(eq(s.supportTickets.openedBy, viewer.id), eq(s.supportTickets.businessId, businessId), eq(s.supportTickets.kind, "mesaj_bildirimi"), inArray(s.supportTickets.status, ["open", "in_progress"])));
    if (open) return { error: "Bu yazışma için açık bir bildiriminiz var; ekibimiz inceliyor." };
    if (!(await rateLimit(`msg-report:${viewer.id}`, 10, 86400))) return { error: "Bugün için bildirim sınırına ulaştınız." };
    // İnceleme için karşı tarafın son mesajları bildirime eklenir
    const last = await db
      .select({ body: s.messages.body, at: s.messages.createdAt })
      .from(s.messages)
      .innerJoin(s.users, eq(s.users.id, s.messages.senderUserId))
      .where(and(eq(s.messages.conversationId, conv.id), eq(s.users.accountType, side === "couple" ? "business" : "couple")))
      .orderBy(desc(s.messages.createdAt))
      .limit(5);
    const quoted = last.map((m) => `- ${m.body.slice(0, 400)}`).join("\n");
    await db.insert(s.supportTickets).values({ openedBy: viewer.id, businessId, kind: "mesaj_bildirimi", subject: `Uygunsuz mesaj (${side === "couple" ? "firmadan çifte" : "çiftten firmaya"}): ${biz?.name ?? ""}`.slice(0, 200), body: `${body.data}${quoted ? `\n\nKarşı tarafın son mesajları:\n${quoted}` : ""}` });
    await notifyAdminsLater("admin.support.manage", { type: "admin_case", title: `Uygunsuz mesaj bildirimi: ${biz?.name ?? ""}`, body: body.data.slice(0, 500), link: "/yonetim/destek" });
    await audit({ actorUserId: viewer.id, action: "conversation.report", entityType: "business", entityId: businessId, metadata: { side } });
    return { ok: true, message: "Bildiriminiz DüğünOS ekibine iletildi." };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}
