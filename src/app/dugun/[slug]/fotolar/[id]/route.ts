import { and, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { resolvePhotoAccess } from "@/server/queries/guest-photos";
import { readStored } from "@/server/storage";

const NOT_FOUND = () => new Response("Bulunamadı", { status: 404 });

/** Misafir galerisindeki onaylı fotoğrafı, yalnızca geçerli davetiye bağlantısı (t) veya QR anahtarı (k) ile sunar. */
export async function GET(req: Request, { params }: { params: Promise<{ slug: string; id: string }> }) {
  const { slug, id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NOT_FOUND();
  const url = new URL(req.url);
  const access = await resolvePhotoAccess(slug, { t: url.searchParams.get("t"), k: url.searchParams.get("k") });
  if (!access) return NOT_FOUND();
  const [row] = await db
    .select({ key: s.mediaAssets.storageKey, mime: s.mediaAssets.mimeType })
    .from(s.guestPhotos)
    .innerJoin(s.mediaAssets, eq(s.mediaAssets.id, s.guestPhotos.mediaId))
    .where(and(eq(s.guestPhotos.id, id), eq(s.guestPhotos.invitationId, access.inv.id), eq(s.guestPhotos.status, "approved"), isNull(s.mediaAssets.deletedAt)));
  if (!row) return NOT_FOUND();
  const body = await readStored(row.key).catch(() => null);
  if (!body) return NOT_FOUND();
  return new Response(new Uint8Array(body), {
    headers: { "Content-Type": row.mime, "X-Content-Type-Options": "nosniff", "Cache-Control": "private, max-age=3600", "Content-Security-Policy": "default-src 'none'; img-src 'self'; sandbox", "Referrer-Policy": "no-referrer" },
  });
}
