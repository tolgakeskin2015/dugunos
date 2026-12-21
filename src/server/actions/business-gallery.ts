"use server";
import { revalidatePath } from "next/cache";
import { and, count, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { MAX_VIDEOS, parseVideoUrl, type VideoLink } from "@/lib/video";
import { AuthzError, assertBusiness } from "@/server/authz";
import { collectFormFiles, storeUpload, UploadError } from "@/server/storage";

/** Profil galerisinde en fazla bu kadar fotoğraf tutulur (sayfa hızı ve depolama için). */
const MAX_GALLERY_PHOTOS = 30;

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError || e instanceof UploadError) return { error: e.message };
  throw e;
}

const galleryWhere = (businessId: string) =>
  and(eq(s.mediaAssets.businessId, businessId), eq(s.mediaAssets.purpose, "gallery"), eq(s.mediaAssets.accessLevel, "public"), isNull(s.mediaAssets.deletedAt));

function refresh(slug: string) {
  revalidatePath("/isletme/ayarlar");
  revalidatePath(`/firma/${slug}`);
}

/** Galeriye fotoğraf ekler. Yalnızca firma sahibi ve yöneticisi; dosyalar içerik imzasıyla doğrulanır. */
export async function addGalleryPhotos(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const { files, cleanup } = await collectFormFiles(fd, "photos");
    if (!files.length) return { error: "Fotoğraf seçin." };
    const [{ n }] = await db.select({ n: count() }).from(s.mediaAssets).where(galleryWhere(ctx.businessId));
    const room = MAX_GALLERY_PHOTOS - n;
    if (room <= 0) return { error: `Galeride en fazla ${MAX_GALLERY_PHOTOS} fotoğraf olabilir. Önce eskilerden silin.` };
    const take = files.slice(0, room);
    for (const f of take) await storeUpload(f, { purpose: "gallery", ownerUserId: ctx.viewer.id, businessId: ctx.businessId, accessLevel: "public", allow: ["image"] });
    await cleanup();
    await audit({ actorUserId: ctx.viewer.id, action: "business.gallery_add", entityType: "business", entityId: ctx.businessId, metadata: { count: take.length } });
    refresh(ctx.business.slug);
    const skipped = files.length - take.length;
    return { ok: true, message: `${take.length} fotoğraf eklendi.${skipped ? ` ${skipped} fotoğraf sınır nedeniyle eklenmedi.` : ""}` };
  } catch (e) {
    return fail(e);
  }
}

/** Fotoğrafı galeriden kaldırır (yumuşak silme). Başka firmanın fotoğrafına dokunamaz: sorgu firma kimliğiyle sınırlıdır. */
export async function removeGalleryPhoto(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager"]);
  const id = String(fd.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  const [row] = await db.update(s.mediaAssets).set({ deletedAt: new Date() }).where(and(eq(s.mediaAssets.id, id), galleryWhere(ctx.businessId))).returning({ id: s.mediaAssets.id });
  if (!row) return;
  if (ctx.business.coverAssetId === id) await db.update(s.businesses).set({ coverAssetId: null }).where(eq(s.businesses.id, ctx.businessId));
  await audit({ actorUserId: ctx.viewer.id, action: "business.gallery_remove", entityType: "media_asset", entityId: id });
  refresh(ctx.business.slug);
}

/** Galerideki bir fotoğrafı profil kapağı yapar. */
export async function setCoverPhoto(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager"]);
  const id = String(fd.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;
  const [row] = await db.select({ id: s.mediaAssets.id }).from(s.mediaAssets).where(and(eq(s.mediaAssets.id, id), galleryWhere(ctx.businessId)));
  if (!row) return;
  await db.update(s.businesses).set({ coverAssetId: id }).where(eq(s.businesses.id, ctx.businessId));
  await audit({ actorUserId: ctx.viewer.id, action: "business.cover_set", entityType: "business", entityId: ctx.businessId });
  refresh(ctx.business.slug);
}

/** Video bağlantılarını kaydeder: her satır bir YouTube/Vimeo adresi, isteğe bağlı "| başlık". */
export async function saveBusinessVideos(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const lines = String(fd.get("videos") ?? "")
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length > MAX_VIDEOS) return { fieldErrors: { videos: `En fazla ${MAX_VIDEOS} video ekleyebilirsiniz.` } };
    const videos: VideoLink[] = [];
    for (const line of lines) {
      const [url, ...rest] = line.split("|");
      const v = parseVideoUrl(url);
      if (!v) return { fieldErrors: { videos: `Tanınmayan bağlantı: ${url.trim().slice(0, 80)} (YouTube veya Vimeo adresi yazın).` } };
      if (!videos.some((x) => x.provider === v.provider && x.id === v.id)) videos.push({ ...v, title: rest.join("|").trim().slice(0, 120) });
    }
    await db
      .update(s.businesses)
      .set({ settings: { ...ctx.business.settings, videos } })
      .where(eq(s.businesses.id, ctx.businessId));
    await audit({ actorUserId: ctx.viewer.id, action: "business.videos_update", entityType: "business", entityId: ctx.businessId, metadata: { count: videos.length } });
    refresh(ctx.business.slug);
    return { ok: true, message: videos.length ? `${videos.length} video kaydedildi.` : "Videolar kaldırıldı." };
  } catch (e) {
    return fail(e);
  }
}

/** Hizmet verilen illeri günceller. Firmanın kendi ili her zaman listede kalır. */
export async function saveServiceAreas(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const ids = [...new Set(fd.getAll("cityIds").map((v) => Number(v)))].filter((n) => Number.isInteger(n) && n >= 1 && n <= 81);
    if (!ids.includes(ctx.business.cityId)) ids.unshift(ctx.business.cityId);
    await db.transaction(async (tx) => {
      await tx.delete(s.serviceAreas).where(and(eq(s.serviceAreas.businessId, ctx.businessId), isNull(s.serviceAreas.districtId)));
      await tx.insert(s.serviceAreas).values(ids.map((cityId) => ({ businessId: ctx.businessId, cityId, districtId: null }))).onConflictDoNothing();
    });
    await audit({ actorUserId: ctx.viewer.id, action: "business.service_areas_update", entityType: "business", entityId: ctx.businessId, metadata: { count: ids.length } });
    refresh(ctx.business.slug);
    return { ok: true, message: `${ids.length} il kaydedildi.` };
  } catch (e) {
    return fail(e);
  }
}
