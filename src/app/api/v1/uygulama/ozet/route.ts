import { getViewer } from "@/server/authz";
import { offlineSummary } from "@/server/queries/offline-summary";

export const dynamic = "force-dynamic";

/** Uygulamanın internetsiz ekranı için küçük özet. Yalnızca oturum sahibinin telefonunda saklanır, çıkışta silinir. */
export async function GET() {
  const viewer = await getViewer();
  if (!viewer) return new Response(null, { status: 401 });
  return Response.json(await offlineSummary(viewer), { headers: { "Cache-Control": "private, no-store" } });
}
