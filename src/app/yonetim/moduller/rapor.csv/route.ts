import { csvResponse } from "@/lib/csv";
import { isProd } from "@/lib/env";
import { getAdminPermissions, getViewer } from "@/server/authz";
import { platformMonthly } from "@/server/queries/admin-marketplace";

export async function GET() {
  const viewer = await getViewer();
  if (!viewer || viewer.accountType !== "admin" || (isProd && !viewer.totpEnabled)) return new Response("Yetkiniz yok", { status: 403 });
  const perms = await getAdminPermissions(viewer.id);
  if (!perms.has("admin.dashboard")) return new Response("Yetkiniz yok", { status: 403 });
  const rows = await platformMonthly(24);
  return csvResponse(
    [["Ay", "Yeni çift", "Yeni işletme", "Yayınlanan talep", "Verilen teklif", "Kabul edilen teklif", "Yeni rezervasyon", "Yeni yorum"], ...rows.map((r) => [r.month, r.couples, r.businesses, r.requests, r.bids, r.accepted, r.reservations, r.reviews])],
    `dugunos-platform-raporu-${new Date().toISOString().slice(0, 10)}.csv`,
  );
}
