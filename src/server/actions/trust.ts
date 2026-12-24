"use server";
import { revalidatePath } from "next/cache";
import { and, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";
import { BUSINESS_REPORT_REASONS, type BusinessReportReason } from "@/lib/trust";
import { notifyAdminsLater } from "@/server/admins";
import { AuthzError, assertBusiness, getViewer } from "@/server/authz";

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
