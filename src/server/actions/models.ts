"use server";
import { revalidatePath } from "next/cache";
import { and, count, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { ALL_SIZES, FABRICS, MAX_MODEL_PHOTOS, MAX_MODELS, MODEL_PHOTO_LABELS, isCatalogCategory, readAttributes, slugifyTr, type ModelAttributes, type ModelPhoto } from "@/lib/model-catalog";
import { styleGroups } from "@/lib/model-styles";
import { parseTRYToKurus } from "@/lib/money";
import { maskContactInfo } from "@/lib/quotes";
import { AuthzError, assertBusiness, getViewer } from "@/server/authz";
import { collectFormFiles, storeUpload, UploadError } from "@/server/storage";

const CONTACT_ERR = "Metne telefon, e-posta veya bağlantı yazmayın; çiftler size teklif formundan ulaşır.";
const MAX_KURUS = 10_000_000_000;

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError || e instanceof UploadError) return { error: e.message };
  throw e;
}
const refresh = (slug?: string) => {
  revalidatePath("/isletme/urunler");
  revalidatePath("/modeller");
  if (slug) revalidatePath(`/firma/${slug}`);
};

const jsonArr = (max: number) =>
  z
    .string()
    .default("[]")
    .transform((v, ctx) => {
      try {
        const a = JSON.parse(v);
        if (Array.isArray(a) && a.length <= max && a.every((x) => typeof x === "string" && x.length <= 80)) return a as string[];
      } catch {}
      ctx.addIssue({ code: "custom", message: "Liste okunamadı." });
      return z.NEVER;
    });

const schema = z.object({
  id: z.string().uuid().or(z.literal("")).default(""),
  name: z.string().trim().min(3, "Model adını yazın.").max(200),
  categoryId: z.string().uuid("Kategori seçin."),
  description: z.string().trim().max(3000).optional(),
  brand: z.string().trim().max(120).optional(),
  model: z.string().trim().max(120).optional(),
  forSale: z.string().optional(),
  forRent: z.string().optional(),
  price: z.string().trim().max(20).optional(),
  rentalPrice: z.string().trim().max(20).optional(),
  deposit: z.string().trim().max(20).optional(),
  styles: jsonArr(40),
  sizes: jsonArr(20),
  fabrics: jsonArr(20),
  color: z.string().trim().max(60).optional(),
  collection: z.string().trim().max(60).optional(),
  leadTimeDays: z.string().trim().max(4).optional(),
  rentalDays: z.string().trim().max(3).optional(),
  photos: z.string().max(5000).default("[]"),
  newPhotoLabels: z.string().max(3000).default("[]"),
  publish: z.string().optional(),
});

const money = (v: string | undefined, field: string): number | null | { error: Record<string, string> } => {
  if (!v) return null;
  const k = parseTRYToKurus(v);
  if (!k || k <= 0 || k > MAX_KURUS) return { error: { [field]: "Geçerli bir tutar girin." } };
  return k;
};
const posInt = (v: string | undefined, max: number) => (v ? (/^\d+$/.test(v) && Number(v) > 0 && Number(v) <= max ? Number(v) : NaN) : undefined);

/** Model ekler veya günceller. Yalnızca gelinlik/damatlık/nişanlık/abiye kategorisi kayıtlı mağazalar. */
export async function saveModel(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const p = schema.safeParse(Object.fromEntries([...new Set(fd.keys())].filter((k) => !k.startsWith("newPhotos")).map((k) => [k, fd.get(k)])));
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const d = p.data;

    const extra = await db.select({ id: s.businessCategories.categoryId }).from(s.businessCategories).where(eq(s.businessCategories.businessId, ctx.businessId));
    const allowed = new Set([ctx.business.primaryCategoryId, ...extra.map((e) => e.id)]);
    const [cat] = await db.select({ id: s.categories.id, slug: s.categories.slug }).from(s.categories).where(eq(s.categories.id, d.categoryId));
    if (!cat || !allowed.has(cat.id) || !isCatalogCategory(cat.slug)) return { fieldErrors: { categoryId: "Model yalnızca firmanızın kayıtlı gelinlik, damatlık, nişanlık veya abiye kategorisine eklenebilir." } };
    const catalog = cat.slug;

    const isForSale = d.forSale === "1";
    const isForRent = d.forRent === "1";
    if (!isForSale && !isForRent) return { fieldErrors: { forSale: "Satış, kiralama veya ikisini birden seçin." } };
    const price = isForSale ? money(d.price, "price") : null;
    const rentalPrice = isForRent ? money(d.rentalPrice, "rentalPrice") : null;
    const deposit = isForRent ? money(d.deposit, "deposit") : null;
    for (const m of [price, rentalPrice, deposit]) if (m && typeof m === "object") return { fieldErrors: m.error };
    const leadTimeDays = posInt(d.leadTimeDays, 365);
    const rentalDays = isForRent ? posInt(d.rentalDays, 60) : undefined;
    if (Number.isNaN(leadTimeDays)) return { fieldErrors: { leadTimeDays: "Gün sayısını rakamla yazın." } };
    if (Number.isNaN(rentalDays)) return { fieldErrors: { rentalDays: "Gün sayısını rakamla yazın." } };

    const validStyles = new Set(styleGroups(catalog).flatMap((g) => g.options.map((o) => o.slug)));
    const styles = [...new Set(d.styles.filter((x) => validStyles.has(x)))];
    const sizes = ALL_SIZES.filter((x) => d.sizes.includes(x));
    const fabrics = FABRICS.filter((x) => d.fabrics.includes(x));
    for (const [f, t] of [["name", d.name], ["description", d.description ?? ""], ["brand", d.brand ?? ""], ["model", d.model ?? ""], ["color", d.color ?? ""], ["collection", d.collection ?? ""]] as const)
      if (maskContactInfo(t).masked) return { fieldErrors: { [f]: CONTACT_ERR } };

    // Fotoğraflar: korunanlar bu modele ait olmalı; yenileri herkese açık "model_photo" olarak saklanır
    const label = (l: unknown) => (typeof l === "string" && MODEL_PHOTO_LABELS.includes(l) ? l : MODEL_PHOTO_LABELS[MODEL_PHOTO_LABELS.length - 1]);
    let keep: ModelPhoto[];
    let newLabels: string[];
    try {
      keep = z.array(z.object({ id: z.string().uuid(), label: z.string().max(40) })).max(MAX_MODEL_PHOTOS).parse(JSON.parse(d.photos));
      newLabels = z.array(z.string().max(40)).max(MAX_MODEL_PHOTOS).parse(JSON.parse(d.newPhotoLabels));
    } catch {
      return { fieldErrors: { photos: "Fotoğraf bilgisi okunamadı. Sayfayı yenileyip tekrar deneyin." } };
    }
    let prev: ModelPhoto[] = [];
    if (d.id) {
      const [row] = await db.select({ attributes: s.products.attributes }).from(s.products).where(and(eq(s.products.id, d.id), eq(s.products.businessId, ctx.businessId)));
      if (!row) return { error: "Model bulunamadı." };
      prev = readAttributes(row.attributes).photos;
    } else {
      const [{ n }] = await db.select({ n: count() }).from(s.products).where(eq(s.products.businessId, ctx.businessId));
      if (n >= MAX_MODELS) return { error: `En fazla ${MAX_MODELS} model ekleyebilirsiniz.` };
    }
    const prevIds = new Set(prev.map((x) => x.id));
    keep = keep.filter((x) => prevIds.has(x.id)).map((x) => ({ id: x.id, label: label(x.label) }));
    const removed = prev.filter((x) => !keep.some((k) => k.id === x.id)).map((x) => x.id);

    const wantsPublish = d.publish === "1";
    if (wantsPublish && ctx.business.status !== "approved") return { error: "İşletmeniz onaylandıktan sonra model yayınlayabilirsiniz. Taslak olarak kaydedebilirsiniz." };

    const { files, cleanup } = await collectFormFiles(fd, "newPhotos");
    const photos: ModelPhoto[] = [...keep];
    try {
      if (keep.length + files.length > MAX_MODEL_PHOTOS) return { fieldErrors: { photos: `Bir modele en fazla ${MAX_MODEL_PHOTOS} fotoğraf ekleyebilirsiniz.` } };
      if (wantsPublish && keep.length + files.length === 0) return { fieldErrors: { photos: "Yayına almak için en az bir fotoğraf ekleyin." } };
      for (const [i, f] of files.entries()) {
        const asset = await storeUpload(f, { purpose: "model_photo", ownerUserId: ctx.viewer.id, businessId: ctx.businessId, accessLevel: "public", allow: ["image"] });
        photos.push({ id: asset.id, label: label(newLabels[i]) });
      }
    } finally {
      await cleanup();
    }

    const attributes: ModelAttributes = { catalog, styles, sizes, fabrics, photos, ...(d.color ? { color: d.color } : {}), ...(d.collection ? { collection: d.collection } : {}), ...(leadTimeDays ? { leadTimeDays } : {}), ...(rentalDays ? { rentalDays } : {}) };
    const values = {
      categoryId: cat.id,
      name: d.name,
      description: d.description || null,
      brand: d.brand || null,
      model: d.model || null,
      price: price as number | null,
      rentalPrice: rentalPrice as number | null,
      depositAmount: deposit as number | null,
      isForSale,
      isForRent,
      attributes,
      updatedAt: new Date(),
    };
    let id = d.id;
    if (d.id) {
      await db
        .update(s.products)
        .set({ ...values, ...(wantsPublish ? { status: "active" as const } : {}) })
        .where(and(eq(s.products.id, d.id), eq(s.products.businessId, ctx.businessId)));
    } else {
      const slug = `${slugifyTr(d.name)}-${crypto.randomUUID().slice(0, 6)}`;
      const [row] = await db.insert(s.products).values({ businessId: ctx.businessId, slug, ...values, status: wantsPublish ? "active" : "draft", isDemo: ctx.business.isDemo }).returning({ id: s.products.id });
      id = row.id;
    }
    if (removed.length) await db.update(s.mediaAssets).set({ deletedAt: new Date() }).where(and(inArray(s.mediaAssets.id, removed), eq(s.mediaAssets.businessId, ctx.businessId)));
    await audit({ actorUserId: ctx.viewer.id, action: d.id ? "product.update" : "product.create", entityType: "product", entityId: id });
    refresh(ctx.business.slug);
    return { ok: true, message: wantsPublish ? "Model yayında." : "Model kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function setModelStatus(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager"]);
  const id = z.string().uuid().parse(fd.get("id"));
  const op = z.enum(["active", "paused", "delete"]).parse(fd.get("op"));
  const where = and(eq(s.products.id, id), eq(s.products.businessId, ctx.businessId));
  if (op === "delete") {
    const [row] = await db.delete(s.products).where(where).returning({ attributes: s.products.attributes });
    const ids = row ? readAttributes(row.attributes).photos.map((x) => x.id) : [];
    if (ids.length) await db.update(s.mediaAssets).set({ deletedAt: new Date() }).where(and(inArray(s.mediaAssets.id, ids), eq(s.mediaAssets.businessId, ctx.businessId)));
    if (row) await db.delete(s.favorites).where(and(eq(s.favorites.targetType, "product"), eq(s.favorites.targetId, id)));
  } else {
    if (op === "active") {
      if (ctx.business.status !== "approved") throw new AuthzError("İşletmeniz onaylandıktan sonra yayınlayabilirsiniz.");
      const [row] = await db.select({ attributes: s.products.attributes }).from(s.products).where(where);
      if (row && readAttributes(row.attributes).photos.length === 0) throw new AuthzError("Yayına almak için en az bir fotoğraf ekleyin.");
    }
    await db.update(s.products).set({ status: op, updatedAt: new Date() }).where(where);
  }
  refresh(ctx.business.slug);
}

/** Çift modeli favorilerine ekler/çıkarır (eşiyle ortak listede görünür). */
export async function toggleModelFavorite(fd: FormData) {
  const viewer = await getViewer();
  if (!viewer || viewer.accountType !== "couple") throw new AuthzError("Favoriler için çift hesabıyla giriş yapın.");
  const id = z.string().uuid().parse(fd.get("productId"));
  const [p] = await db
    .select({ id: s.products.id })
    .from(s.products)
    .innerJoin(s.businesses, eq(s.businesses.id, s.products.businessId))
    .where(and(eq(s.products.id, id), eq(s.products.status, "active"), eq(s.businesses.status, "approved")));
  if (!p) throw new AuthzError("Model bulunamadı.");
  const where = and(eq(s.favorites.userId, viewer.id), eq(s.favorites.targetType, "product"), eq(s.favorites.targetId, id));
  const [existing] = await db.select({ id: s.favorites.id }).from(s.favorites).where(where);
  if (existing) await db.delete(s.favorites).where(eq(s.favorites.id, existing.id));
  else await db.insert(s.favorites).values({ userId: viewer.id, targetType: "product", targetId: id, isShared: true }).onConflictDoNothing();
  revalidatePath(`/modeller/${id}`);
  revalidatePath("/panel/favoriler");
}
