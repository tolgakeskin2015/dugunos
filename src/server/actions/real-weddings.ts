"use server";
import { revalidatePath } from "next/cache";
import { and, count, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { maskContactInfo } from "@/lib/quotes";
import { slugify } from "@/lib/slug";
import { cleanStyleTags } from "@/lib/styles";
import { AuthzError, assertAdmin, assertCouple } from "@/server/authz";
import { notifyAdminsLater } from "@/server/admins";
import { notify } from "@/server/notify";
import { eligibleVendors } from "@/server/queries/real-weddings";
import { UploadError, storeUpload } from "@/server/storage";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError || e instanceof UploadError) return { error: e.message };
  throw e;
}
const refresh = () => {
  revalidatePath("/panel/gercek-dugunumuz");
  revalidatePath("/gercek-dugunler", "layout");
  revalidatePath("/yonetim/gercek-dugunler");
};
const MIN_STORY = 300;
const MAX_PHOTOS = 20;

async function partnerCtx() {
  const ctx = await assertCouple(undefined, { edit: true });
  if (ctx.role !== "partner") throw new AuthzError("Gerçek düğün hikâyesini yalnızca eşler yayınlayabilir.");
  return ctx;
}

const schema = z.object({
  title: z.string().trim().min(6, "Bir başlık yazın.").max(140),
  story: z.string().trim().max(8000).default(""),
  cityId: z.coerce.number().int().min(1).max(81).optional().or(z.literal("").transform(() => undefined)),
  weddingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).or(z.literal("")).default(""),
  guestCount: z.coerce.number().int().min(1).max(5000).optional().or(z.literal("").transform(() => undefined)),
  op: z.enum(["save", "submit"]).default("save"),
  consent: z.literal("on").optional(),
});

/**
 * Hikâyeyi kaydeder veya incelemeye gönderir. Yayındaki hikâye düzenlenirse yeniden incelemeye düşer
 * (onaylanmamış içerik yayında kalmaz). Etiketlenen firmalar yalnızca çiftin kesinleşmiş/tamamlanmış rezervasyonlarından seçilebilir.
 */
export async function saveRealWedding(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await partnerCtx();
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    for (const [k, v] of [["title", d.title], ["story", d.story]] as const)
      if (maskContactInfo(v).masked) return { fieldErrors: { [k]: "Telefon, e-posta veya bağlantı paylaşmayın; firmalar etiketle hikâyenize bağlanır." } };
    const styleTags = cleanStyleTags(fd.getAll("styleTags"));
    const allowed = new Set((await eligibleVendors(ctx.coupleId)).map((v) => v.id));
    const vendorIds = [...new Set(fd.getAll("vendorIds").map(String))].filter((id) => allowed.has(id));

    const [existing] = await db.select().from(s.realWeddings).where(eq(s.realWeddings.coupleId, ctx.coupleId));
    if (d.op === "submit") {
      const errors: Record<string, string> = {};
      if (d.story.length < MIN_STORY) errors.story = `Hikâyeniz en az ${MIN_STORY} karakter olmalı (şu an ${d.story.length}).`;
      if (!d.consent) errors.consent = "Onay kutusunu işaretleyin.";
      if (Object.keys(errors).length) return { fieldErrors: errors };
      const [{ n }] = existing ? await db.select({ n: count() }).from(s.realWeddingPhotos).where(eq(s.realWeddingPhotos.realWeddingId, existing.id)) : [{ n: 0 }];
      if (n < 3) return { error: "İncelemeye göndermeden önce en az 3 fotoğraf yükleyin." };
    }
    const values = {
      title: d.title,
      story: d.story,
      cityId: d.cityId ?? null,
      weddingDate: d.weddingDate || null,
      guestCount: d.guestCount ?? null,
      styleTags,
      updatedAt: new Date(),
      ...(d.op === "submit" ? { status: "submitted", consentAt: new Date(), reviewNote: null } : existing?.status === "published" ? { status: "submitted" } : {}),
    };
    let id = existing?.id;
    if (existing) await db.update(s.realWeddings).set(values).where(eq(s.realWeddings.id, existing.id));
    else {
      const slug = `${slugify(d.title).slice(0, 100) || "gercek-dugun"}-${crypto.randomUUID().slice(0, 6)}`;
      [{ id }] = await db.insert(s.realWeddings).values({ coupleId: ctx.coupleId, slug, ...values }).returning({ id: s.realWeddings.id });
    }
    await db.transaction(async (tx) => {
      await tx.delete(s.realWeddingVendors).where(eq(s.realWeddingVendors.realWeddingId, id!));
      if (vendorIds.length) await tx.insert(s.realWeddingVendors).values(vendorIds.map((businessId) => ({ realWeddingId: id!, businessId })));
    });
    if ("status" in values && existing?.status !== "submitted") await notifyAdminsLater("admin.content.manage", { type: "admin_review", title: `Gerçek düğün hikâyesi onay bekliyor: ${d.title}`, link: "/yonetim/gercek-dugunler?durum=submitted" });
    refresh();
    return { ok: true, message: d.op === "submit" ? "Hikâyeniz incelemeye gönderildi. Onaylanınca yayınlanacak." : existing?.status === "published" ? "Kaydedildi. Değişiklikler onaylanana kadar hikâye yayından kaldırıldı." : "Taslak kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function uploadRealWeddingPhoto(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await partnerCtx();
    const [rw] = await db.select().from(s.realWeddings).where(eq(s.realWeddings.coupleId, ctx.coupleId));
    if (!rw) return { error: "Önce hikâyenizi taslak olarak kaydedin." };
    const [{ n }] = await db.select({ n: count() }).from(s.realWeddingPhotos).where(eq(s.realWeddingPhotos.realWeddingId, rw.id));
    if (n >= MAX_PHOTOS) return { error: `En fazla ${MAX_PHOTOS} fotoğraf ekleyebilirsiniz.` };
    const caption = z.string().trim().max(200).parse(fd.get("caption") ?? "");
    const media = await storeUpload(fd.get("file") as File, { purpose: "real_wedding", ownerUserId: ctx.viewer.id, coupleId: ctx.coupleId, accessLevel: rw.status === "published" ? "public" : "private", allow: ["image"] });
    await db.insert(s.realWeddingPhotos).values({ realWeddingId: rw.id, mediaId: media.id, caption: caption || null, sortOrder: n });
    if (!rw.coverMediaId) await db.update(s.realWeddings).set({ coverMediaId: media.id }).where(eq(s.realWeddings.id, rw.id));
    refresh();
    return { ok: true, message: "Fotoğraf eklendi." };
  } catch (e) {
    return fail(e);
  }
}

export async function updateRealWeddingPhoto(fd: FormData) {
  const ctx = await partnerCtx();
  const id = z.string().uuid().parse(fd.get("id"));
  const op = z.enum(["cover", "delete"]).parse(fd.get("op"));
  const [row] = await db
    .select({ p: s.realWeddingPhotos, rw: s.realWeddings })
    .from(s.realWeddingPhotos)
    .innerJoin(s.realWeddings, eq(s.realWeddings.id, s.realWeddingPhotos.realWeddingId))
    .where(and(eq(s.realWeddingPhotos.id, id), eq(s.realWeddings.coupleId, ctx.coupleId)));
  if (!row) return;
  if (op === "cover") await db.update(s.realWeddings).set({ coverMediaId: row.p.mediaId }).where(eq(s.realWeddings.id, row.rw.id));
  else {
    await db.delete(s.realWeddingPhotos).where(eq(s.realWeddingPhotos.id, id));
    await db.update(s.mediaAssets).set({ deletedAt: new Date() }).where(eq(s.mediaAssets.id, row.p.mediaId));
    if (row.rw.coverMediaId === row.p.mediaId) {
      const [next] = await db.select({ mediaId: s.realWeddingPhotos.mediaId }).from(s.realWeddingPhotos).where(eq(s.realWeddingPhotos.realWeddingId, row.rw.id)).limit(1);
      await db.update(s.realWeddings).set({ coverMediaId: next?.mediaId ?? null }).where(eq(s.realWeddings.id, row.rw.id));
    }
  }
  refresh();
}

/** Yönetici denetimi: yayınla (fotoğraflar herkese açılır, etiketli firmalara haber verilir), reddet (gerekçe zorunlu) veya yayından kaldır. */
export async function moderateRealWedding(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.content.manage");
    const id = z.string().uuid().parse(fd.get("id"));
    const decision = z.enum(["publish", "reject", "unpublish"]).parse(fd.get("decision"));
    const note = z.string().trim().max(1000).parse(fd.get("note") ?? "");
    if (decision !== "publish" && note.length < 5) return { fieldErrors: { note: "Çifte iletilecek gerekçeyi yazın." } };
    const [rw] = await db.select().from(s.realWeddings).where(eq(s.realWeddings.id, id));
    if (!rw) return { error: "Kayıt bulunamadı." };
    const photos = await db.select({ mediaId: s.realWeddingPhotos.mediaId }).from(s.realWeddingPhotos).where(eq(s.realWeddingPhotos.realWeddingId, id));
    const mediaIds = photos.map((p) => p.mediaId);
    await db.transaction(async (tx) => {
      await tx
        .update(s.realWeddings)
        .set(decision === "publish" ? { status: "published", publishedAt: rw.publishedAt ?? new Date(), reviewNote: null } : { status: decision === "reject" ? "rejected" : "draft", reviewNote: note })
        .where(eq(s.realWeddings.id, id));
      if (mediaIds.length) await tx.update(s.mediaAssets).set({ accessLevel: decision === "publish" ? "public" : "private" }).where(inArray(s.mediaAssets.id, mediaIds));
    });
    await audit({ actorUserId: viewer.id, action: `real_wedding.${decision}`, entityType: "real_wedding", entityId: id });
    const partners = await db.select({ userId: s.coupleMembers.userId }).from(s.coupleMembers).where(and(eq(s.coupleMembers.coupleId, rw.coupleId), eq(s.coupleMembers.role, "partner")));
    const title = decision === "publish" ? "Gerçek düğün hikâyeniz yayında!" : "Gerçek düğün hikâyeniz için düzenleme gerekiyor";
    for (const p of partners) await notify(p.userId, { type: "real_wedding", title, body: decision === "publish" ? undefined : note, link: decision === "publish" ? `/gercek-dugunler/${rw.slug}` : "/panel/gercek-dugunumuz" });
    if (decision === "publish" && !rw.publishedAt) {
      const vendors = await db
        .select({ userId: s.businessMembers.userId })
        .from(s.realWeddingVendors)
        .innerJoin(s.businessMembers, eq(s.businessMembers.businessId, s.realWeddingVendors.businessId))
        .where(and(eq(s.realWeddingVendors.realWeddingId, id), inArray(s.businessMembers.role, ["owner", "manager"])));
      for (const v of vendors) await notify(v.userId, { type: "real_wedding", title: "Firmanız bir gerçek düğün hikâyesinde etiketlendi", link: `/gercek-dugunler/${rw.slug}` });
    }
    refresh();
    revalidatePath(`/gercek-dugunler/${rw.slug}`);
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/** Çift hikâyesini istediği an yayından kaldırır (taslağa döner, fotoğraflar yeniden özel olur). */
export async function withdrawRealWedding() {
  const ctx = await partnerCtx();
  const [rw] = await db.select().from(s.realWeddings).where(eq(s.realWeddings.coupleId, ctx.coupleId));
  if (!rw || (rw.status !== "published" && rw.status !== "submitted")) return;
  const photos = await db.select({ mediaId: s.realWeddingPhotos.mediaId }).from(s.realWeddingPhotos).where(eq(s.realWeddingPhotos.realWeddingId, rw.id));
  await db.transaction(async (tx) => {
    await tx.update(s.realWeddings).set({ status: "draft", updatedAt: new Date() }).where(eq(s.realWeddings.id, rw.id));
    if (photos.length) await tx.update(s.mediaAssets).set({ accessLevel: "private" }).where(inArray(s.mediaAssets.id, photos.map((p) => p.mediaId)));
  });
  await audit({ actorUserId: ctx.viewer.id, action: "real_wedding.withdraw", entityType: "real_wedding", entityId: rw.id });
  refresh();
  revalidatePath(`/gercek-dugunler/${rw.slug}`);
}
