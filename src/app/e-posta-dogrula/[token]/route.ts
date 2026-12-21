import { consumeVerificationToken } from "@/server/email-verification";
import { env } from "@/lib/env";

export const dynamic = "force-dynamic";

/** E-postadaki doğrulama bağlantısı. Sonucu giriş sayfasında gösterir (oturum açıksa panele yönlenir). */
export async function GET(_req: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const result = await consumeVerificationToken(token);
  const target = new URL(`/giris?eposta=${result === "ok" ? "dogrulandi" : "gecersiz"}`, env.APP_URL);
  return Response.redirect(target, 303);
}
