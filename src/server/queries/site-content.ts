import "server-only";
import { and, eq, inArray, isNull } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { SITE_CONTENT_KEY, parseSiteContent, type SiteContent } from "@/lib/site-content";
import { readStored } from "@/server/storage";

export const SITE_PHOTO_PURPOSES = ["site_photo", "card_photo"];

/** Düğün sitesinin zengin içeriği ve sürüm numarası (iki eş aynı anda düzenlerse üzerine yazmayı önler). */
export async function getSiteContent(projectId: string): Promise<{ content: SiteContent; rev: number }> {
  const [row] = await db.select({ data: s.coupleToolData.data }).from(s.coupleToolData).where(and(eq(s.coupleToolData.projectId, projectId), eq(s.coupleToolData.key, SITE_CONTENT_KEY)));
  const d = row?.data as { rev?: number; content?: unknown } | undefined;
  return { content: parseSiteContent(d?.content), rev: typeof d?.rev === "number" ? d.rev : 0 };
}

/** Çifte ait, silinmemiş site/davetiye fotoğrafını yanıt olarak döner; yetki kontrolü çağırandadır. */
export async function sitePhotoResponse(id: string, coupleId: string): Promise<Response | null> {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const [m] = await db
    .select({ key: s.mediaAssets.storageKey, mime: s.mediaAssets.mimeType })
    .from(s.mediaAssets)
    .where(and(eq(s.mediaAssets.id, id), eq(s.mediaAssets.coupleId, coupleId), inArray(s.mediaAssets.purpose, SITE_PHOTO_PURPOSES), isNull(s.mediaAssets.deletedAt)));
  if (!m) return null;
  const body = await readStored(m.key).catch(() => null);
  if (!body) return null;
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": m.mime,
      "Content-Length": String(body.length),
      "X-Content-Type-Options": "nosniff",
      // Yalnızca ziyaretçinin kendi tarayıcısında saklanır; ortak önbelleğe girmez
      "Cache-Control": "private, max-age=86400",
      "Content-Security-Policy": "default-src 'none'; img-src 'self'; sandbox",
      "Referrer-Policy": "no-referrer",
    },
  });
}
