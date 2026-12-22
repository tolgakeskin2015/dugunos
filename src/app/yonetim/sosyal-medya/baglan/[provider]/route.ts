import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { socialApps } from "@/db/schema";
import { randomToken } from "@/lib/crypto";
import { env, isProd } from "@/lib/env";
import { requireAdmin } from "@/server/authz";
import { metaAuthUrl } from "@/server/social/meta";
import { googleAuthUrl } from "@/server/social/youtube";
import { OAUTH_COOKIE, redirectUri } from "../oauth";

export const dynamic = "force-dynamic";

/** Hesap bağlama: yöneticiyi Facebook ya da Google izin ekranına gönderir. */
export async function GET(_req: Request, { params }: { params: Promise<{ provider: string }> }) {
  await requireAdmin("admin.social.manage");
  const { provider } = await params;
  if (provider !== "meta" && provider !== "google") return new Response("Bulunamadı", { status: 404 });
  const [app] = await db.select({ clientId: socialApps.clientId }).from(socialApps).where(eq(socialApps.provider, provider)).limit(1);
  if (!app) return Response.redirect(`${env.APP_URL}/yonetim/sosyal-medya/hesaplar?sonuc=uygulama-yok`, 302);
  const state = randomToken(24);
  (await cookies()).set(OAUTH_COOKIE, `${provider}.${state}`, { httpOnly: true, secure: isProd, sameSite: "lax", path: "/yonetim/sosyal-medya", maxAge: 900 });
  const url = (provider === "meta" ? metaAuthUrl : googleAuthUrl)(app.clientId, redirectUri(provider), state);
  return new Response(null, { status: 302, headers: { Location: url, "Cache-Control": "no-store" } });
}
