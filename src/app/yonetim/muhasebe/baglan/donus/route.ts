import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { accountingConnections } from "@/db/schema";
import { audit } from "@/lib/audit";
import { decrypt, safeEqual } from "@/lib/crypto";
import { env } from "@/lib/env";
import { PARASUT, ParasutError, exchangeCode, getConnection, listCompanies, saveTokens } from "@/server/accounting/parasut";
import { requireAdmin } from "@/server/authz";

export const dynamic = "force-dynamic";

/** Paraşüt izin ekranından dönüş. Erişim anahtarları yalnızca şifreli saklanır. */
export async function GET(req: Request) {
  const { viewer } = await requireAdmin("admin.accounting.manage");
  const back = (sonuc: string, ayrinti?: string) => new Response(null, { status: 302, headers: { Location: `${env.APP_URL}/yonetim/muhasebe/ayarlar?${new URLSearchParams({ sonuc, ...(ayrinti ? { ayrinti: ayrinti.slice(0, 300) } : {}) })}`, "Cache-Control": "no-store" } });
  const jar = await cookies();
  const [state = "", verifier = ""] = (jar.get("dos_muhasebe_state")?.value ?? "").split(".");
  jar.delete({ name: "dos_muhasebe_state", path: "/yonetim/muhasebe" });
  const q = new URL(req.url).searchParams;
  if (!state || !verifier || !safeEqual(state, q.get("state") ?? "")) return back("gecersiz");
  const code = q.get("code");
  if (!code) return back("vazgecildi");
  const c = await getConnection();
  if (!c) return back("uygulama-yok");
  try {
    await saveTokens(await exchangeCode(c.clientId, decrypt(c.secretEnc), code, verifier), viewer.id);
    // Tek firma varsa kendiliğinden seçilir; liste alınamazsa numara elle yazılır
    const companies = await listCompanies().catch(() => []);
    const only = companies.length === 1 ? companies[0] : null;
    if (!only) return back("firma-sec");
    await db.update(accountingConnections).set({ companyId: only.id, companyName: only.name.slice(0, 200), status: "connected", lastError: null }).where(eq(accountingConnections.provider, PARASUT));
    await audit({ actorUserId: viewer.id, action: "accounting.connection.connected", entityType: "accounting_connection", sensitive: true, metadata: { companyId: only.id } });
    return back("tamam");
  } catch (e) {
    if (e instanceof ParasutError) return back("hata", e.message);
    throw e;
  }
}
