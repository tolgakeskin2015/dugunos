import { cookies } from "next/headers";
import { randomToken } from "@/lib/crypto";
import { env, isProd } from "@/lib/env";
import { getConnection, parasutAuthUrl } from "@/server/accounting/parasut";
import { requireAdmin } from "@/server/authz";

export const dynamic = "force-dynamic";

/** Yöneticiyi Paraşüt izin ekranına gönderir. */
export async function GET() {
  await requireAdmin("admin.accounting.manage");
  const c = await getConnection();
  if (!c) return Response.redirect(`${env.APP_URL}/yonetim/muhasebe/ayarlar?sonuc=uygulama-yok`, 302);
  const state = randomToken(24);
  const verifier = randomToken(48);
  (await cookies()).set("dos_muhasebe_state", `${state}.${verifier}`, { httpOnly: true, secure: isProd, sameSite: "lax", path: "/yonetim/muhasebe", maxAge: 900 });
  return new Response(null, { status: 302, headers: { Location: parasutAuthUrl(c.clientId, state, verifier), "Cache-Control": "no-store" } });
}
