"use server";
import { revalidatePath } from "next/cache";
import { and, count, eq, inArray, isNull, lt, notInArray } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { rateLimit } from "@/lib/rate-limit";
import { SITE_CONTENT_KEY, photoIds, siteContentSchema, type SitePhoto } from "@/lib/site-content";
import { AuthzError, assertCouple } from "@/server/authz";
import { UploadError, storeUpload } from "@/server/storage";

/** Bir çiftin saklayabileceği dosya sayısı (her fotoğrafın büyük ve küçük kopyası vardır) */
const MAX_FILES = 400;

/**
 * Düğün sitesi veya davetiye fotoğrafı yükler. Tarayıcı fotoğrafı küçültüp iki kopya gönderir; tür ve boyut
 * burada yeniden doğrulanır. Dosyalar özeldir: yalnızca çiftin sitesine erişimi olanlar görebilir.
 */
export async function uploadSitePhoto(fd: FormData): Promise<{ photo: SitePhoto } | { error: string }> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const p = z.object({ kind: z.enum(["site_photo", "card_photo"]), w: z.coerce.number().int().min(1).max(10_000), h: z.coerce.number().int().min(1).max(10_000) }).safeParse({ kind: fd.get("kind"), w: fd.get("w"), h: fd.get("h") });
    const file = fd.get("file");
    const thumb = fd.get("thumb");
    if (!p.success || !(file instanceof File)) return { error: "Fotoğraf okunamadı. Lütfen yeniden seçin." };
    if (!(await rateLimit(`site-photo:${ctx.coupleId}`, 200, 3600))) return { error: "Kısa sürede çok fazla fotoğraf yüklendi. Biraz sonra tekrar deneyin." };
    const [{ n }] = await db.select({ n: count() }).from(s.mediaAssets).where(and(eq(s.mediaAssets.coupleId, ctx.coupleId), inArray(s.mediaAssets.purpose, ["site_photo", "card_photo"]), isNull(s.mediaAssets.deletedAt)));
    if (n >= MAX_FILES) return { error: "Fotoğraf sınırına ulaştınız. Yeni fotoğraf eklemek için kullanmadıklarınızı silin." };
    const meta = { purpose: p.data.kind, ownerUserId: ctx.viewer.id, coupleId: ctx.coupleId, accessLevel: "private", allow: ["image"] } as const;
    const full = await storeUpload(file, { ...meta, allow: ["image"] });
    const small = thumb instanceof File && thumb.size > 0 ? await storeUpload(thumb, { ...meta, allow: ["image"] }) : full;
    return { photo: { id: full.id, thumb: small.id, w: p.data.w, h: p.data.h } };
  } catch (e) {
    if (e instanceof AuthzError || e instanceof UploadError) return { error: e.message };
    throw e;
  }
}

/** Site içeriğini kaydeder. rev uyuşmazsa (diğer eş bu sırada kaydettiyse) üzerine yazmaz. */
export async function saveSiteContent(input: { rev: number; content: unknown }): Promise<{ rev: number } | { error: string; conflict?: boolean }> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const parsed = siteContentSchema.safeParse(input?.content);
    if (!parsed.success || !Number.isInteger(input?.rev)) return { error: "Kaydedilemedi: bazı alanlar çok uzun veya geçersiz." };
    const content = parsed.data;
    const ids = photoIds(content);
    if (ids.length) {
      const own = await db
        .select({ id: s.mediaAssets.id })
        .from(s.mediaAssets)
        .where(and(inArray(s.mediaAssets.id, ids), eq(s.mediaAssets.coupleId, ctx.coupleId), eq(s.mediaAssets.purpose, "site_photo"), isNull(s.mediaAssets.deletedAt)));
      if (own.length !== ids.length) return { error: "Fotoğraflardan biri artık bulunamıyor. Sayfayı yenileyip tekrar deneyin." };
    }
    const next = input.rev + 1;
    const ok = await db.transaction(async (tx) => {
      // Aynı projeye eşzamanlı kayıtlar sıraya girsin
      await tx.select({ id: s.weddingProjects.id }).from(s.weddingProjects).where(eq(s.weddingProjects.id, ctx.projectId)).for("update");
      const where = and(eq(s.coupleToolData.projectId, ctx.projectId), eq(s.coupleToolData.key, SITE_CONTENT_KEY));
      const [row] = await tx.select({ id: s.coupleToolData.id, data: s.coupleToolData.data }).from(s.coupleToolData).where(where);
      const cur = (row?.data as { rev?: number } | undefined)?.rev ?? 0;
      if (cur !== input.rev) return false;
      const data = { rev: next, content };
      if (row) await tx.update(s.coupleToolData).set({ data, updatedAt: new Date() }).where(eq(s.coupleToolData.id, row.id));
      else await tx.insert(s.coupleToolData).values({ projectId: ctx.projectId, key: SITE_CONTENT_KEY, data });
      // Siteden çıkarılan fotoğraflar bir gün sonra silinir
      await tx
        .update(s.mediaAssets)
        .set({ deletedAt: new Date() })
        .where(and(eq(s.mediaAssets.coupleId, ctx.coupleId), eq(s.mediaAssets.purpose, "site_photo"), isNull(s.mediaAssets.deletedAt), lt(s.mediaAssets.createdAt, new Date(Date.now() - 86_400_000)), ids.length ? notInArray(s.mediaAssets.id, ids) : undefined));
      return true;
    });
    if (!ok) return { error: "Bu sayfa başka bir cihazda değiştirildi. Son hâlini görmek için sayfayı yenileyin.", conflict: true };
    const [inv] = await db.select({ slug: s.invitations.slug }).from(s.invitations).where(eq(s.invitations.projectId, ctx.projectId));
    if (inv) revalidatePath(`/dugun/${inv.slug}`);
    return { rev: next };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}
