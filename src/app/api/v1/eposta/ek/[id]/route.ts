import { eq } from "drizzle-orm";
import { db } from "@/db";
import { mailAttachments } from "@/db/schema";
import { AuthzError, assertAdmin } from "@/server/authz";
import { readStored } from "@/server/storage";

export const dynamic = "force-dynamic";
const INLINE = new Set(["image/jpeg", "image/png", "image/gif", "image/webp"]);

/** E-posta eki. Yalnızca e-posta yetkisi olan yönetici; gövde içi görseller dışında her dosya indirme olarak sunulur. */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const notFound = () => new Response("Bulunamadı", { status: 404 });
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return notFound();
  try {
    await assertAdmin("admin.mail.manage");
  } catch (e) {
    if (e instanceof AuthzError) return notFound();
    throw e;
  }
  const [a] = await db.select().from(mailAttachments).where(eq(mailAttachments.id, id)).limit(1);
  if (!a) return notFound();
  const buf = await readStored(a.storageKey).catch(() => null);
  if (!buf) return notFound();
  const inline = new URL(req.url).searchParams.get("satirici") === "1" && INLINE.has(a.mimeType);
  return new Response(new Uint8Array(buf), {
    headers: {
      "Content-Type": inline ? a.mimeType : "application/octet-stream",
      "Content-Disposition": inline ? "inline" : `attachment; filename="ek"; filename*=UTF-8''${encodeURIComponent(a.filename).replace(/['()*]/g, (c) => `%${c.charCodeAt(0).toString(16)}`)}`,
      "Content-Length": String(buf.length),
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
      "Cache-Control": "private, max-age=3600",
    },
  });
}
