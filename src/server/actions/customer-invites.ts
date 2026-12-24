"use server";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { type ActionState, zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { customerInviteMessage, customerInviteUrl } from "@/lib/customer-invite";
import { env } from "@/lib/env";
import { rateLimit } from "@/lib/rate-limit";
import { isInviteCode, normalizeEmail, normalizePhone } from "@/lib/vendor-invite";
import { AuthzError, assertBusiness, getBusinessContext, getViewer } from "@/server/authz";
import { claimCustomerInvite, loadCustomerInvite, sameCustomerInvite, sendCustomerInviteEmail } from "@/server/customer-invites";
import { freshInviteCode } from "@/server/invite-code";

const PAGE = "/isletme/davet";
const DAILY_INVITES = 30;
const DAILY_MAILS = 10;

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}

const inviter = async () => {
  const ctx = await assertBusiness(["owner", "manager", "staff"]);
  if (ctx.business.status !== "approved") throw new AuthzError("İşletmeniz onaylandıktan sonra davet gönderebilirsiniz.");
  return ctx;
};

const blank = (v?: string) => v || null;
const schema = z.object({
  customerId: z.union([z.string().uuid(), z.literal("")]).optional().transform(blank),
  fullName: z.string().trim().min(2, "Müşterinizin adını girin.").max(200),
  partnerName: z.string().trim().max(200).optional().transform(blank),
  phone: z.string().trim().max(32).optional().transform((v, ctx) => {
    if (!v) return null;
    const p = normalizePhone(v);
    if (!p) ctx.addIssue({ code: "custom", message: "Geçerli bir telefon girin (05xx xxx xx xx)." });
    return p;
  }),
  email: z.string().trim().max(254).optional().transform((v, ctx) => {
    if (!v) return null;
    const e = normalizeEmail(v);
    if (!e) ctx.addIssue({ code: "custom", message: "Geçerli bir e-posta girin." });
    return e;
  }),
});

async function mail(businessId: string, code: string) {
  if (!(await rateLimit(`customer-invite-mail:${businessId}`, DAILY_MAILS, 86400))) return { ok: false as const, message: `Bugün en fazla ${DAILY_MAILS} davet e-postası gönderebilirsiniz. WhatsApp'ta sınır yoktur.` };
  return sendCustomerInviteEmail(code);
}

/** Müşteriye davetiye hazırlar; istenirse e-postayla da gönderir. Aynı müşteri için var olan davet yeniden kullanılır. */
export async function createCustomerInvite(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await inviter();
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const byMail = fd.get("sendEmail") === "on";
    if (byMail && !d.email) return { fieldErrors: { email: "E-postayla göndermek için adres yazın." } };
    if (byMail && fd.get("confirm") !== "on") return { fieldErrors: { confirm: "E-posta göndermek için bu kişinin müşteriniz olduğunu onaylayın." } };

    let customerId = d.customerId;
    if (customerId) {
      const [c] = await db.select({ id: s.customers.id, coupleId: s.customers.coupleId }).from(s.customers).where(and(eq(s.customers.id, customerId), eq(s.customers.businessId, ctx.businessId)));
      if (!c) return { error: "Müşteri kartı bulunamadı." };
      if (c.coupleId) return { error: "Bu müşterinin DüğünOS hesabı zaten var ve kartına bağlı." };
    }

    const existing = await sameCustomerInvite(ctx.businessId, d);
    if (existing?.registeredAt) return { error: `${existing.fullName} davetinizle zaten katıldı.` };
    let code = existing?.code;
    if (existing) {
      // Aynı kişi için ikinci davet açılmaz; yeni yazılan bilgiler eskisinin üzerine işlenir
      await db.update(s.customerInvites).set({ fullName: d.fullName, partnerName: d.partnerName, email: d.email ?? existing.email, phone: d.phone ?? existing.phone, customerId: existing.customerId ?? customerId }).where(eq(s.customerInvites.id, existing.id));
    } else {
      if (!(await rateLimit(`customer-invite:${ctx.businessId}`, DAILY_INVITES, 86400))) return { error: `Bugün en fazla ${DAILY_INVITES} müşteri davet edebilirsiniz. Genel davet bağlantınızda sınır yoktur.` };
      if (!customerId && fd.get("addCustomer") === "on") {
        const [c] = await db.insert(s.customers).values({ businessId: ctx.businessId, fullName: d.fullName, partnerName: d.partnerName, phone: d.phone, email: d.email, source: "manual", stage: "lead" }).returning({ id: s.customers.id });
        customerId = c.id;
      }
      code = await freshInviteCode();
      await db.insert(s.customerInvites).values({ code, businessId: ctx.businessId, invitedBy: ctx.viewer.id, customerId, fullName: d.fullName, partnerName: d.partnerName, email: d.email, phone: d.phone });
      await audit({ actorUserId: ctx.viewer.id, action: "customer_invite.create", entityType: "customer_invite", metadata: { code, businessId: ctx.businessId } });
    }
    let message = existing ? `${d.fullName} için daha önce hazırladığınız davetiye güncellendi.` : `${d.fullName} için davetiye hazır.`;
    if (byMail) {
      const r = await mail(ctx.businessId, code!);
      message += r.ok ? " E-postayla gönderildi." : ` E-posta gönderilmedi: ${r.message}`;
    }
    revalidatePath(PAGE);
    const loaded = await loadCustomerInvite(code!);
    const url = customerInviteUrl(env.APP_URL, code!);
    return { ok: true, message, data: { code: code!, name: d.fullName, phone: loaded?.invite.phone ?? "", url, text: loaded ? customerInviteMessage(loaded.view, url) : url } };
  } catch (e) {
    return fail(e);
  }
}

export async function emailCustomerInvite(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await inviter();
    const code = String(fd.get("code") ?? "").slice(0, 16);
    const [inv] = await db.select({ sent: s.customerInvites.emailSentAt }).from(s.customerInvites).where(and(eq(s.customerInvites.code, code), eq(s.customerInvites.businessId, ctx.businessId)));
    if (!inv) return { error: "Davet bulunamadı." };
    if (inv.sent) return { error: "Bu davet e-postayla zaten gönderildi." };
    const r = await mail(ctx.businessId, code);
    revalidatePath(PAGE);
    return r.ok ? { ok: true, message: "E-posta gönderildi." } : { error: r.message };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteCustomerInvite(fd: FormData) {
  const ctx = await inviter();
  const id = z.string().uuid().parse(fd.get("id"));
  await db.delete(s.customerInvites).where(and(eq(s.customerInvites.id, id), eq(s.customerInvites.businessId, ctx.businessId), eq(s.customerInvites.kind, "personal")));
  revalidatePath(PAGE);
}

/** WhatsApp paylaşım düğmesine basıldığında işaretlenir. */
export async function markCustomerInviteWhatsapp(code: string) {
  const ctx = await getBusinessContext();
  if (!ctx) return;
  const [inv] = await db.select({ id: s.customerInvites.id, at: s.customerInvites.whatsappAt }).from(s.customerInvites).where(and(eq(s.customerInvites.code, String(code).slice(0, 16)), eq(s.customerInvites.businessId, ctx.businessId)));
  if (inv && !inv.at) await db.update(s.customerInvites).set({ whatsappAt: new Date() }).where(eq(s.customerInvites.id, inv.id));
}

/** Zaten hesabı olan çift daveti kabul eder. */
export async function acceptCustomerInvite(_: ActionState, fd: FormData): Promise<ActionState> {
  const viewer = await getViewer();
  if (!viewer || viewer.accountType !== "couple") return { error: "Daveti kabul etmek için çift hesabınızla giriş yapın." };
  const code = String(fd.get("code") ?? "");
  const r = isInviteCode(code) ? await claimCustomerInvite(code, viewer.id) : { ok: false, firmName: undefined };
  if (!r.ok) return { error: "Bu davet artık kullanılamıyor. Firmanızdan yeni bir davet isteyebilirsiniz." };
  revalidatePath("/panel", "layout");
  return { ok: true, message: `Tamam. ${r.firmName} davetini kabul ettiniz; firmanız rezervasyonunuzu hesabınıza bağlayabilir.` };
}
