import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { socialApps } from "@/db/schema";
import { audit } from "@/lib/audit";
import { decrypt, encrypt, safeEqual } from "@/lib/crypto";
import { env } from "@/lib/env";
import { requireAdmin } from "@/server/authz";
import { saveAccount } from "@/server/social";
import { metaExchange } from "@/server/social/meta";
import { ApiError } from "@/server/social/types";
import { googleExchange } from "@/server/social/youtube";
import { OAUTH_COOKIE, redirectUri } from "../../oauth";

export const dynamic = "force-dynamic";

/** Facebook / Google izin ekranından dönüş. Erişim anahtarları yalnızca şifreli olarak saklanır. */
export async function GET(req: Request, { params }: { params: Promise<{ provider: string }> }) {
  const { viewer } = await requireAdmin("admin.social.manage");
  const { provider } = await params;
  if (provider !== "meta" && provider !== "google") return new Response("Bulunamadı", { status: 404 });
  const back = (sonuc: string, ayrinti?: string) =>
    new Response(null, { status: 302, headers: { Location: `${env.APP_URL}/yonetim/sosyal-medya/hesaplar?${new URLSearchParams({ sonuc, ...(ayrinti ? { ayrinti: ayrinti.slice(0, 300) } : {}) })}`, "Cache-Control": "no-store" } });

  const jar = await cookies();
  const expected = jar.get(OAUTH_COOKIE)?.value ?? "";
  jar.delete({ name: OAUTH_COOKIE, path: "/yonetim/sosyal-medya" });
  const q = new URL(req.url).searchParams;
  if (!expected || !safeEqual(expected, `${provider}.${q.get("state") ?? ""}`)) return back("gecersiz");
  const code = q.get("code");
  if (!code) return back("vazgecildi");
  const [app] = await db.select().from(socialApps).where(eq(socialApps.provider, provider)).limit(1);
  if (!app) return back("uygulama-yok");
  const secret = decrypt(app.secretEnc);
  try {
    if (provider === "meta") {
      const pages = await metaExchange(app.clientId, secret, redirectUri("meta"), code);
      if (!pages.length) return back("sayfa-yok");
      // Birden çok işletmenin Sayfası olabilir: hangisinin DüğünOS olduğunu her zaman yönetici seçer
      await db.update(socialApps).set({ pendingEnc: encrypt(JSON.stringify(pages)) }).where(eq(socialApps.provider, "meta"));
      return back("sayfa-sec");
    }
    const ch = await googleExchange(app.clientId, secret, redirectUri("google"), code);
    await saveAccount({ platform: "youtube", displayName: ch.title, externalId: ch.channelId, profileUrl: `https://www.youtube.com/channel/${ch.channelId}`, token: "", refreshToken: ch.refreshToken, userId: viewer.id });
    await audit({ actorUserId: viewer.id, action: "social.connected", entityType: "social_account", entityId: null, sensitive: true, metadata: { youtube: ch.title } });
    return back("youtube-tamam");
  } catch (e) {
    if (e instanceof ApiError) return back("hata", e.message);
    throw e;
  }
}
