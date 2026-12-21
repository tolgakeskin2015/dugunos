"use server";
import { revalidatePath } from "next/cache";
import { and, count, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { MAX_PACKAGES, MAX_PACKAGE_ITEMS, MAX_SERVICES, PACKAGE_TIERS, PRICING_MODELS, type PackageItemInput } from "@/lib/catalog";
import { parseTRYToKurus } from "@/lib/money";
import { maskContactInfo } from "@/lib/quotes";
import { AuthzError, assertBusiness } from "@/server/authz";
import { moderationHeldIds } from "@/server/queries/catalog";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const refresh = (slug?: string) => {
  revalidatePath("/isletme/urunler");
  revalidatePath("/isletme");
  revalidatePath("/paketler");
  if (slug) revalidatePath(`/firma/${slug}`);
};
const CONTACT_ERR = "Metne telefon, e-posta veya bağlantı yazmayın; çiftler size teklif formundan ulaşır.";
const MAX_KURUS = 10_000_000_000; // 100 milyon ₺

/** İşletmenin hizmet verebileceği kategoriler: ana kategori + ek kategoriler. */
async function allowedCategoryIds(businessId: string, primary: string) {
  const extra = await db.select({ id: s.businessCategories.categoryId }).from(s.businessCategories).where(eq(s.businessCategories.businessId, businessId));
  return new Set([primary, ...extra.map((e) => e.id)]);
}

const serviceSchema = z.object({
  id: z.string().uuid().or(z.literal("")).default(""),
  name: z.string().trim().min(3, "Hizmet adı yazın.").max(200),
  categoryId: z.string().uuid("Kategori seçin."),
  description: z.string().trim().max(2000).optional(),
  pricingModel: z.enum(Object.keys(PRICING_MODELS) as [keyof typeof PRICING_MODELS, ...(keyof typeof PRICING_MODELS)[]]),
  basePrice: z.string().trim().optional(),
  minGuests: z.string().trim().optional(),
  maxGuests: z.string().trim().optional(),
  weekendPrice: z.string().trim().optional(),
  publish: z.string().optional(),
});

const optInt = (v: string | undefined) => {
  if (!v) return null;
  const n = Number(v);
  return Number.isInteger(n) && n > 0 && n <= 100_000 ? n : NaN;
};

/** Hizmet ekler veya günceller. Yayına alma yalnızca onaylı işletmede; fiyatlar gerçek ve TL cinsinden. */
const HELD_MSG = "Bu kayıt DüğünOS denetim ekibi tarafından yayından kaldırıldı. Bildirimdeki notu düzeltip kaydettiğinizde yeniden yayına alınır.";

async function moderationHold(kind: "package" | "service", id: string) {
  return (await moderationHeldIds(kind, [id])).has(id);
}

export async function saveService(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = serviceSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const cats = await allowedCategoryIds(ctx.businessId, ctx.business.primaryCategoryId);
    if (!cats.has(d.categoryId)) return { fieldErrors: { categoryId: "Yalnızca firmanızın kayıtlı kategorilerinde hizmet ekleyebilirsiniz." } };
    let basePrice: number | null = null;
    if (d.pricingModel !== "quote") {
      basePrice = parseTRYToKurus(d.basePrice);
      if (!basePrice || basePrice <= 0 || basePrice > MAX_KURUS) return { fieldErrors: { basePrice: "Geçerli bir fiyat girin ya da “Teklifle fiyatlandırılır” seçin." } };
    }
    let weekend: number | null = null;
    if (d.weekendPrice) {
      weekend = parseTRYToKurus(d.weekendPrice);
      if (!weekend || weekend <= 0 || weekend > MAX_KURUS) return { fieldErrors: { weekendPrice: "Geçerli bir hafta sonu fiyatı girin veya boş bırakın." } };
    }
    const minGuests = optInt(d.minGuests);
    const maxGuests = optInt(d.maxGuests);
    if (Number.isNaN(minGuests)) return { fieldErrors: { minGuests: "Geçerli bir kişi sayısı girin." } };
    if (Number.isNaN(maxGuests)) return { fieldErrors: { maxGuests: "Geçerli bir kişi sayısı girin." } };
    if (minGuests && maxGuests && maxGuests < minGuests) return { fieldErrors: { maxGuests: "En çok kişi sayısı en az sayıdan küçük olamaz." } };
    for (const [f, t] of [["name", d.name], ["description", d.description ?? ""]] as const) if (maskContactInfo(t).masked) return { fieldErrors: { [f]: CONTACT_ERR } };
    const wantsPublish = d.publish === "1";
    if (wantsPublish && ctx.business.status !== "approved") return { error: "İşletmeniz onaylandıktan sonra hizmet yayınlayabilirsiniz. Taslak olarak kaydedebilirsiniz." };

    const values = {
      name: d.name,
      categoryId: d.categoryId,
      description: d.description || null,
      pricingModel: d.pricingModel,
      basePrice,
      minGuests,
      maxGuests,
      priceRules: weekend ? [{ kind: "weekend", amount: weekend }] : [],
      updatedAt: new Date(),
    };
    if (d.id) {
      const res = await db
        .update(s.services)
        .set({ ...values, ...(wantsPublish ? { status: "active" as const } : {}) })
        .where(and(eq(s.services.id, d.id), eq(s.services.businessId, ctx.businessId)))
        .returning({ id: s.services.id });
      if (!res.length) return { error: "Hizmet bulunamadı." };
      if (wantsPublish && (await moderationHold("service", d.id))) await audit({ actorUserId: ctx.viewer.id, action: "service.resubmit", entityType: "service", entityId: d.id });
    } else {
      const [{ n }] = await db.select({ n: count() }).from(s.services).where(eq(s.services.businessId, ctx.businessId));
      if (n >= MAX_SERVICES) return { error: `En fazla ${MAX_SERVICES} hizmet ekleyebilirsiniz.` };
      await db.insert(s.services).values({ businessId: ctx.businessId, ...values, status: wantsPublish ? "active" : "draft", isDemo: ctx.business.isDemo });
    }
    await audit({ actorUserId: ctx.viewer.id, action: d.id ? "service.update" : "service.create", entityType: "business", entityId: ctx.businessId });
    refresh(ctx.business.slug);
    return { ok: true, message: wantsPublish ? "Hizmet yayında." : "Hizmet kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function setServiceStatus(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager"]);
  const id = z.string().uuid().parse(fd.get("id"));
  const op = z.enum(["active", "paused", "delete"]).parse(fd.get("op"));
  const where = and(eq(s.services.id, id), eq(s.services.businessId, ctx.businessId));
  if (op === "delete") {
    // Pakette kullanılan hizmet silinmez, arşive alınır (paket kalemi bozulmasın)
    const [used] = await db.select({ n: count() }).from(s.packageItems).where(eq(s.packageItems.serviceId, id));
    if (used.n > 0) await db.update(s.services).set({ status: "archived", updatedAt: new Date() }).where(where);
    else await db.delete(s.services).where(where);
  } else {
    if (op === "active" && ctx.business.status !== "approved") throw new AuthzError("İşletmeniz onaylandıktan sonra yayınlayabilirsiniz.");
    if (op === "active" && (await moderationHold("service", id))) throw new AuthzError(HELD_MSG);
    await db.update(s.services).set({ status: op, updatedAt: new Date() }).where(where);
  }
  refresh(ctx.business.slug);
}

// ───────────── Paketler ─────────────

const packageSchema = z.object({
  id: z.string().uuid().or(z.literal("")).default(""),
  name: z.string().trim().min(3, "Paket adı yazın.").max(200),
  tier: z.enum(Object.keys(PACKAGE_TIERS) as [keyof typeof PACKAGE_TIERS, ...(keyof typeof PACKAGE_TIERS)[]]),
  description: z.string().trim().max(2000).optional(),
  items: z.string().default("[]"),
  publish: z.string().optional(),
});

const itemSchema = z.array(
  z.object({
    description: z.string().trim().max(255),
    amount: z.string().trim().max(20).default(""),
    serviceId: z.string().uuid().or(z.literal("")).optional(),
    responsibility: z.string().trim().max(255).optional(),
  }),
);

/** Paket ve kalemlerini kaydeder. Kalemler her kayıtta baştan yazılır (sıra korunur). */
export async function savePackage(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = packageSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    let raw: PackageItemInput[];
    try {
      raw = itemSchema.parse(JSON.parse(d.items));
    } catch {
      return { fieldErrors: { items: "Paket kalemleri okunamadı. Sayfayı yenileyip tekrar deneyin." } };
    }
    const rows = raw.filter((r) => r.description || r.amount || r.serviceId);
    if (rows.length === 0) return { fieldErrors: { items: "Pakete en az bir kalem ekleyin." } };
    if (rows.length > MAX_PACKAGE_ITEMS) return { fieldErrors: { items: `Bir pakette en fazla ${MAX_PACKAGE_ITEMS} kalem olabilir.` } };

    const serviceIds = [...new Set(rows.map((r) => r.serviceId).filter((x): x is string => Boolean(x)))];
    const own = serviceIds.length
      ? await db.select({ id: s.services.id, name: s.services.name, categoryId: s.services.categoryId }).from(s.services).where(and(eq(s.services.businessId, ctx.businessId), inArray(s.services.id, serviceIds)))
      : [];
    const svc = new Map(own.map((o) => [o.id, o]));
    const items: { description: string; amount: number | null; serviceId: string | null; categoryId: string | null; responsibility: string | null }[] = [];
    for (const [i, r] of rows.entries()) {
      const linked = r.serviceId ? svc.get(r.serviceId) : undefined;
      if (r.serviceId && !linked) return { fieldErrors: { items: `${i + 1}. kalemdeki hizmet bulunamadı.` } };
      const description = r.description || linked?.name || "";
      if (description.length < 2) return { fieldErrors: { items: `${i + 1}. kalemin açıklamasını yazın.` } };
      if (maskContactInfo(description).masked || maskContactInfo(r.responsibility ?? "").masked) return { fieldErrors: { items: CONTACT_ERR } };
      let amount: number | null = null;
      if (r.amount) {
        amount = parseTRYToKurus(r.amount);
        if (amount === null || amount < 0 || amount > MAX_KURUS) return { fieldErrors: { items: `${i + 1}. kalemin tutarı geçersiz.` } };
      }
      items.push({ description, amount, serviceId: linked?.id ?? null, categoryId: linked?.categoryId ?? null, responsibility: r.responsibility || null });
    }
    for (const [f, t] of [["name", d.name], ["description", d.description ?? ""]] as const) if (maskContactInfo(t).masked) return { fieldErrors: { [f]: CONTACT_ERR } };
    const wantsPublish = d.publish === "1";
    if (wantsPublish && ctx.business.status !== "approved") return { error: "İşletmeniz onaylandıktan sonra paket yayınlayabilirsiniz. Taslak olarak kaydedebilirsiniz." };

    const values = { name: d.name, tier: d.tier, description: d.description || null, updatedAt: new Date() };
    await db.transaction(async (tx) => {
      let packageId = d.id;
      if (d.id) {
        const res = await tx
          .update(s.packages)
          .set({ ...values, ...(wantsPublish ? { status: "active" } : {}) })
          .where(and(eq(s.packages.id, d.id), eq(s.packages.ownerBusinessId, ctx.businessId)))
          .returning({ id: s.packages.id });
        if (!res.length) throw new AuthzError("Paket bulunamadı.");
        if (wantsPublish && (await moderationHold("package", d.id))) await audit({ actorUserId: ctx.viewer.id, action: "package.resubmit", entityType: "package", entityId: d.id }, tx);
        await tx.delete(s.packageItems).where(eq(s.packageItems.packageId, d.id));
      } else {
        const [{ n }] = await tx.select({ n: count() }).from(s.packages).where(eq(s.packages.ownerBusinessId, ctx.businessId));
        if (n >= MAX_PACKAGES) throw new AuthzError(`En fazla ${MAX_PACKAGES} paket oluşturabilirsiniz.`);
        const [p] = await tx.insert(s.packages).values({ ownerBusinessId: ctx.businessId, ...values, status: wantsPublish ? "active" : "draft", isDemo: ctx.business.isDemo }).returning({ id: s.packages.id });
        packageId = p.id;
      }
      await tx.insert(s.packageItems).values(items.map((it, i) => ({ packageId, ...it, providerBusinessId: ctx.businessId, sortOrder: i })));
    });
    await audit({ actorUserId: ctx.viewer.id, action: d.id ? "package.update" : "package.create", entityType: "business", entityId: ctx.businessId });
    refresh(ctx.business.slug);
    return { ok: true, message: wantsPublish ? "Paket yayında." : "Paket kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function setPackageStatus(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager"]);
  const id = z.string().uuid().parse(fd.get("id"));
  const op = z.enum(["active", "draft", "delete"]).parse(fd.get("op"));
  const where = and(eq(s.packages.id, id), eq(s.packages.ownerBusinessId, ctx.businessId));
  if (op === "delete") await db.delete(s.packages).where(where);
  else {
    if (op === "active" && ctx.business.status !== "approved") throw new AuthzError("İşletmeniz onaylandıktan sonra yayınlayabilirsiniz.");
    if (op === "active" && (await moderationHold("package", id))) throw new AuthzError(HELD_MSG);
    await db.update(s.packages).set({ status: op, updatedAt: new Date() }).where(where);
  }
  refresh(ctx.business.slug);
}
