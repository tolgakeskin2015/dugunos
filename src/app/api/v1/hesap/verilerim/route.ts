import { audit } from "@/lib/audit";
import { rateLimit } from "@/lib/rate-limit";
import { getViewer } from "@/server/authz";
import { buildPersonalDataExport } from "@/server/data-export";

export const dynamic = "force-dynamic";

/** Oturum sahibinin kişisel verilerini JSON dosyası olarak indirir. Günde en fazla 5 kez. */
export async function GET() {
  const viewer = await getViewer();
  if (!viewer) return new Response("Giriş yapın.", { status: 401 });
  if (!(await rateLimit(`data-export:${viewer.id}`, 5, 86400))) return new Response("Bugün için indirme sınırına ulaştınız.", { status: 429 });
  const data = await buildPersonalDataExport(viewer.id);
  await audit({ actorUserId: viewer.id, action: "kvkk.data_export", entityType: "user", entityId: viewer.id, sensitive: true });
  const day = new Date().toISOString().slice(0, 10);
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="dugunos-verilerim-${day}.json"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
