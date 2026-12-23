import { eq } from "drizzle-orm";
import { db } from "@/db";
import { trackingLinks } from "@/db/schema";
import { env } from "@/lib/env";
import { isLinkCode, taggedUrl } from "@/lib/traffic";

export const dynamic = "force-dynamic";

/** Takip bağlantısı: dugunos.com/r/<kod> → hedef sayfa. Bilinmeyen kod ana sayfaya gider. */
export async function GET(_: Request, { params }: { params: Promise<{ code: string }> }) {
  const code = (await params).code.toLowerCase();
  const [link] = isLinkCode(code) ? await db.select({ target: trackingLinks.target }).from(trackingLinks).where(eq(trackingLinks.code, code)).limit(1) : [];
  // Geçici yönlendirme: hedef sonradan değiştirilebilir. Yönlendiren site bilgisi tarayıcıda korunur.
  return new Response(null, { status: 302, headers: { Location: link ? taggedUrl(env.APP_URL, link.target, code) : `${env.APP_URL}/`, "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
}
