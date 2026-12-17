"use server";
import { revalidatePath } from "next/cache";
import { and, count, eq, gte, ne } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { todayISO } from "@/lib/dates";
import { DEAL_KINDS, MAX_ACTIVE_DEALS, MAX_DEAL_DAYS, daysBetween } from "@/lib/deals";
import { maskContactInfo } from "@/lib/quotes";
import { parseTRYToKurus } from "@/lib/money";
import { AuthzError, assertBusiness } from "@/server/authz";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const refresh = (slug?: string) => {
  revalidatePath("/isletme/pazarlama");
  revalidatePath("/kampanyalar");
  if (slug) revalidatePath(`/firma/${slug}`);
};
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin.");

const dealSchema = z.object({
  id: z.string().uuid().or(z.literal("")).default(""),
  title: z.string().trim().min(4, "Kampanya başlığı yazın.").max(120),
  description: z.string().trim().max(1000).optional(),
  kind: z.enum(Object.keys(DEAL_KINDS) as [keyof typeof DEAL_KINDS, ...(keyof typeof DEAL_KINDS)[]]),
  percent: z.string().trim().optional(),
  amount: z.string().trim().optional(),
  terms: z.string().trim().max(1000).optional(),
  validFrom: isoDate,
  validUntil: isoDate,
});

/**
 * Kampanya oluşturur veya günceller. Kurallar: yalnızca onaylı işletme; bitiş tarihi zorunlu ve en çok 1 yıl;
 * aynı anda en fazla 5 aktif kampanya; metinlerde iletişim bilgisi paylaşılamaz (teklif akışı dışına çıkılmasın).
 */
export async function saveDeal(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    if (ctx.business.status !== "approved") return { error: "İşletmeniz onaylandıktan sonra kampanya yayınlayabilirsiniz." };
    const parsed = dealSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const today = todayISO();
    if (d.validUntil < today) return { fieldErrors: { validUntil: "Bitiş tarihi bugünden önce olamaz." } };
    if (d.validUntil < d.validFrom) return { fieldErrors: { validUntil: "Bitiş tarihi başlangıçtan önce olamaz." } };
    if (daysBetween(d.validFrom, d.validUntil) > MAX_DEAL_DAYS) return { fieldErrors: { validUntil: "Kampanya en fazla 1 yıl sürebilir." } };
    let value: number | null = null;
    if (d.kind === "percent") {
      const p = Number(d.percent);
      if (!Number.isInteger(p) || p < 1 || p > 90) return { fieldErrors: { percent: "1 ile 90 arasında bir yüzde girin." } };
      value = p;
    } else if (d.kind === "amount") {
      const k = parseTRYToKurus(d.amount ?? "");
      if (!k || k <= 0 || k > 1_000_000_000) return { fieldErrors: { amount: "Geçerli bir indirim tutarı girin." } };
      value = k;
    }
    for (const [field, text] of [["title", d.title], ["description", d.description ?? ""], ["terms", d.terms ?? ""]] as const)
      if (maskContactInfo(text).masked) return { fieldErrors: { [field]: "Kampanya metnine telefon, e-posta veya bağlantı yazmayın; çiftler size teklif formundan ulaşır." } };

    const values = { title: d.title, description: d.description || null, kind: d.kind, value, terms: d.terms || null, validFrom: d.validFrom, validUntil: d.validUntil, updatedAt: new Date() };
    if (d.id) {
      const res = await db
        .update(s.businessDeals)
        .set(values)
        .where(and(eq(s.businessDeals.id, d.id), eq(s.businessDeals.businessId, ctx.businessId), ne(s.businessDeals.status, "removed")))
        .returning({ id: s.businessDeals.id });
      if (!res.length) return { error: "Kampanya bulunamadı." };
    } else {
      const [{ n }] = await db
        .select({ n: count() })
        .from(s.businessDeals)
        .where(and(eq(s.businessDeals.businessId, ctx.businessId), eq(s.businessDeals.status, "active"), gte(s.businessDeals.validUntil, today)));
      if (n >= MAX_ACTIVE_DEALS) return { error: `Aynı anda en fazla ${MAX_ACTIVE_DEALS} aktif kampanya yayınlayabilirsiniz.` };
      await db.insert(s.businessDeals).values({ businessId: ctx.businessId, ...values, isDemo: ctx.business.isDemo });
    }
    await audit({ actorUserId: ctx.viewer.id, action: d.id ? "deal.update" : "deal.create", entityType: "business", entityId: ctx.businessId });
    refresh(ctx.business.slug);
    return { ok: true, message: d.id ? "Kampanya güncellendi." : "Kampanya yayında." };
  } catch (e) {
    return fail(e);
  }
}

export async function setDealStatus(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager"]);
  const id = z.string().uuid().parse(fd.get("id"));
  const op = z.enum(["active", "paused", "delete"]).parse(fd.get("op"));
  const where = and(eq(s.businessDeals.id, id), eq(s.businessDeals.businessId, ctx.businessId), ne(s.businessDeals.status, "removed"));
  if (op === "delete") await db.delete(s.businessDeals).where(where);
  else {
    if (op === "active") {
      const [{ n }] = await db
        .select({ n: count() })
        .from(s.businessDeals)
        .where(and(eq(s.businessDeals.businessId, ctx.businessId), eq(s.businessDeals.status, "active"), gte(s.businessDeals.validUntil, todayISO())));
      if (n >= MAX_ACTIVE_DEALS) throw new AuthzError(`Aynı anda en fazla ${MAX_ACTIVE_DEALS} aktif kampanya olabilir.`);
    }
    await db.update(s.businessDeals).set({ status: op, updatedAt: new Date() }).where(where);
  }
  refresh(ctx.business.slug);
}

// ───────────── Hazır yanıtlar ─────────────

const MAX_TEMPLATES = 20;

export async function saveReplyTemplate(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager", "staff"]);
    const parsed = z
      .object({ title: z.string().trim().min(2, "Kısa bir ad verin.").max(80), body: z.string().trim().min(10, "Şablon metni yazın.").max(2000) })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const [{ n }] = await db.select({ n: count() }).from(s.businessReplyTemplates).where(eq(s.businessReplyTemplates.businessId, ctx.businessId));
    if (n >= MAX_TEMPLATES) return { error: `En fazla ${MAX_TEMPLATES} şablon kaydedebilirsiniz.` };
    await db.insert(s.businessReplyTemplates).values({ businessId: ctx.businessId, ...parsed.data });
    revalidatePath("/isletme/mesajlar");
    revalidatePath("/isletme/teklifler", "layout");
    return { ok: true, message: "Şablon kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteReplyTemplate(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager", "staff"]);
  const id = z.string().uuid().parse(fd.get("id"));
  await db.delete(s.businessReplyTemplates).where(and(eq(s.businessReplyTemplates.id, id), eq(s.businessReplyTemplates.businessId, ctx.businessId)));
  revalidatePath("/isletme/mesajlar");
}

// ───────────── Otomatik karşılama ─────────────

export async function saveAutoReply(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const enabled = fd.get("enabled") === "on";
    const body = String(fd.get("body") ?? "").trim();
    if (body.length > 2000) return { fieldErrors: { body: "En fazla 2000 karakter." } };
    if (enabled && body.length < 20) return { fieldErrors: { body: "Açmak için en az 20 karakterlik bir karşılama metni yazın." } };
    const { text, masked } = maskContactInfo(body);
    if (masked) return { fieldErrors: { body: "Telefon, e-posta veya bağlantı yazmayın; teklif kabul edilince iletişim bilgileri zaten paylaşılır." } };
    await db.update(s.businesses).set({ autoReplyEnabled: enabled, autoReplyBody: text || null, updatedAt: new Date() }).where(eq(s.businesses.id, ctx.businessId));
    await audit({ actorUserId: ctx.viewer.id, action: "business.auto_reply", entityType: "business", entityId: ctx.businessId, metadata: { enabled } });
    revalidatePath("/isletme/mesajlar");
    return { ok: true, message: enabled ? "Otomatik karşılama açık." : "Otomatik karşılama kapalı." };
  } catch (e) {
    return fail(e);
  }
}
