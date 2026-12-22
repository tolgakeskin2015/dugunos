import { and, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { proofByToken } from "@/server/photo-proofs";
import { readStored } from "@/server/storage";

const NOT_FOUND = () => new Response("Bulunamadı", { status: 404 });

/** Seçim karesini yalnızca geçerli bağlantı anahtarıyla sunar. ?k=1 küçük kopya. */
export async function GET(req: Request, { params }: { params: Promise<{ token: string; id: string }> }) {
  const { token, id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NOT_FOUND();
  const found = await proofByToken(token);
  if (!found) return NOT_FOUND();
  const small = new URL(req.url).searchParams.has("k");
  const [row] = await db
    .select({ key: s.mediaAssets.storageKey, mime: s.mediaAssets.mimeType })
    .from(s.photoProofItems)
    .innerJoin(s.mediaAssets, eq(s.mediaAssets.id, small ? s.photoProofItems.thumbId : s.photoProofItems.mediaId))
    .where(and(eq(s.photoProofItems.id, id), eq(s.photoProofItems.proofId, found.proof.id), isNull(s.mediaAssets.deletedAt)));
  if (!row) return NOT_FOUND();
  const body = await readStored(row.key).catch(() => null);
  if (!body) return NOT_FOUND();
  return new Response(new Uint8Array(body), {
    headers: { "Content-Type": row.mime, "X-Content-Type-Options": "nosniff", "Cache-Control": "private, max-age=86400", "Content-Security-Policy": "default-src 'none'; img-src 'self'; sandbox", "Referrer-Policy": "no-referrer" },
  });
}
