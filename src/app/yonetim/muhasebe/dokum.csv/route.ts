import { audit } from "@/lib/audit";
import { monthRange } from "@/lib/cashbook";
import { todayISO } from "@/lib/dates";
import { isProd } from "@/lib/env";
import { getAdminPermissions, getViewer } from "@/server/authz";
import { monthFiles } from "@/server/queries/accounting";

export async function GET(req: Request) {
  const viewer = await getViewer();
  if (!viewer || viewer.accountType !== "admin" || (isProd && !viewer.totpEnabled) || !(await getAdminPermissions(viewer.id)).has("admin.accounting.manage")) return new Response("Yetkiniz yok", { status: 403 });
  const q = new URL(req.url).searchParams;
  const r = monthRange(q.get("ay") ?? undefined, todayISO());
  const [entries, invoices] = await monthFiles(r.from, r.to);
  const file = q.get("dosya") === "faturalar" ? invoices : entries;
  await audit({ actorUserId: viewer.id, action: "accounting.export", entityType: "accounting", sensitive: true, metadata: { file: file.name } });
  return new Response(file.text, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${file.name}"`, "Cache-Control": "private, no-store" } });
}
