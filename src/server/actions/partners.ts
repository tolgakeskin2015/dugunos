"use server";
import { revalidatePath } from "next/cache";
import { and, count, eq, inArray, or } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { MAX_PARTNERS } from "@/lib/partners";
import { maskContactInfo } from "@/lib/quotes";
import { AuthzError, assertBusiness } from "@/server/authz";
import { notify } from "@/server/notify";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
async function notifyManagers(businessId: string, n: { type: string; title: string; link: string }) {
  const ms = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, businessId), inArray(s.businessMembers.role, ["owner", "manager"])));
  for (const m of ms) await notify(m.userId, n).catch(() => undefined);
}
const refresh = (...slugs: (string | undefined)[]) => {
  revalidatePath("/isletme/is-ortaklari");
  revalidatePath("/isletme");
  for (const sl of slugs) if (sl) revalidatePath(`/firma/${sl}`);
};
const pairWhere = (a: string, b: string) =>
  or(and(eq(s.businessPartnerships.requesterBusinessId, a), eq(s.businessPartnerships.partnerBusinessId, b)), and(eq(s.businessPartnerships.requesterBusinessId, b), eq(s.businessPartnerships.partnerBusinessId, a)));

const requestSchema = z.object({
  partnerId: z.string().uuid("İşletme seçin."),
  terms: z.string().trim().min(10, "Ortaklık önerinizi kısaca yazın (en az 10 karakter).").max(1500),
  referral: z.enum(["none", "mutual", "commission"]).default("none"),
  commission: z.string().trim().max(5).default(""),
});

/**
 * İş ortaklığı talebi. Yalnızca onaylı işletmeler arasında; karşı taraf kabul edene kadar hiçbir yerde görünmez.
 * Müşteri verisi paylaşılmaz; yönlendirme koşulları açıkça yazılır.
 */
export async function requestPartnership(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    if (ctx.business.status !== "approved") return { error: "İşletmeniz onaylandıktan sonra iş ortaklığı kurabilirsiniz." };
    const parsed = requestSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (d.partnerId === ctx.businessId) return { error: "Kendi işletmenize talep gönderemezsiniz." };
    const [partner] = await db.select({ id: s.businesses.id, name: s.businesses.displayName, status: s.businesses.status, isDemo: s.businesses.isDemo }).from(s.businesses).where(eq(s.businesses.id, d.partnerId));
    if (!partner || partner.status !== "approved" || partner.isDemo !== ctx.business.isDemo) return { error: "İşletme bulunamadı." };
    if (maskContactInfo(d.terms).masked) return { fieldErrors: { terms: "Öneri metnine telefon, e-posta veya bağlantı yazmayın; kabul edildiğinde iletişim bilgileriniz karşı tarafa açılır." } };
    let pct: number | null = null;
    if (d.referral === "commission") {
      pct = Number(d.commission.replace(",", "."));
      if (!Number.isFinite(pct) || pct <= 0 || pct > 30) return { fieldErrors: { commission: "%0,5 ile %30 arasında bir oran yazın." } };
    }
    const [{ n }] = await db
      .select({ n: count() })
      .from(s.businessPartnerships)
      .where(and(or(eq(s.businessPartnerships.requesterBusinessId, ctx.businessId), eq(s.businessPartnerships.partnerBusinessId, ctx.businessId)), inArray(s.businessPartnerships.status, ["pending", "active"])));
    if (n >= MAX_PARTNERS) return { error: `En fazla ${MAX_PARTNERS} aktif veya bekleyen ortaklığınız olabilir.` };
    const [existing] = await db.select().from(s.businessPartnerships).where(pairWhere(ctx.businessId, d.partnerId));
    if (existing && (existing.status === "pending" || existing.status === "active")) return { error: existing.status === "active" ? "Bu işletmeyle zaten iş ortağısınız." : "Bu işletmeyle bekleyen bir talep var." };
    const values = { requesterBusinessId: ctx.businessId, partnerBusinessId: d.partnerId, status: "pending", terms: d.terms, referralTerms: { kind: d.referral, ...(pct ? { percent: pct } : {}) }, respondedAt: null, createdAt: new Date() };
    if (existing) await db.update(s.businessPartnerships).set(values).where(eq(s.businessPartnerships.id, existing.id));
    else await db.insert(s.businessPartnerships).values(values);
    await notifyManagers(d.partnerId, { type: "new_request", title: `${ctx.business.displayName} size iş ortaklığı önerdi`, link: "/isletme/is-ortaklari" });
    await audit({ actorUserId: ctx.viewer.id, action: "partnership.request", entityType: "business", entityId: ctx.businessId, metadata: { partner: d.partnerId } });
    refresh();
    return { ok: true, message: `${partner.name} işletmesine ortaklık talebiniz iletildi.` };
  } catch (e) {
    return fail(e);
  }
}

/** Gelen talebi kabul/ret, mevcut ortaklığı sonlandırma, gönderilen talebi geri çekme. */
export async function respondPartnership(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager"]);
  const id = z.string().uuid().parse(fd.get("id"));
  const op = z.enum(["accept", "decline", "end", "withdraw"]).parse(fd.get("op"));
  const [p] = await db.select().from(s.businessPartnerships).where(eq(s.businessPartnerships.id, id));
  if (!p || (p.requesterBusinessId !== ctx.businessId && p.partnerBusinessId !== ctx.businessId)) throw new AuthzError("Ortaklık bulunamadı.");
  const other = p.requesterBusinessId === ctx.businessId ? p.partnerBusinessId : p.requesterBusinessId;
  if ((op === "accept" || op === "decline") && (p.partnerBusinessId !== ctx.businessId || p.status !== "pending")) throw new AuthzError("Bu talep yanıtlanamaz.");
  if (op === "withdraw" && (p.requesterBusinessId !== ctx.businessId || p.status !== "pending")) throw new AuthzError("Bu talep geri çekilemez.");
  if (op === "end" && p.status !== "active") throw new AuthzError("Ortaklık aktif değil.");
  const status = op === "accept" ? "active" : op === "decline" ? "declined" : "ended";
  await db.update(s.businessPartnerships).set({ status, respondedAt: new Date() }).where(eq(s.businessPartnerships.id, id));
  if (op !== "withdraw")
    await notifyManagers(other, {
      type: "new_request",
      title: op === "accept" ? `${ctx.business.displayName} iş ortaklığı talebinizi kabul etti` : op === "decline" ? `${ctx.business.displayName} iş ortaklığı talebinizi kabul etmedi` : `${ctx.business.displayName} iş ortaklığını sonlandırdı`,
      link: "/isletme/is-ortaklari",
    });
  await audit({ actorUserId: ctx.viewer.id, action: `partnership.${op}`, entityType: "business", entityId: ctx.businessId, metadata: { partnership: id } });
  const [o] = await db.select({ slug: s.businesses.slug }).from(s.businesses).where(eq(s.businesses.id, other));
  refresh(ctx.business.slug, o?.slug);
}
