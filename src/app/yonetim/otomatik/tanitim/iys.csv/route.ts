import { iysLine } from "@/lib/auto-invite";
import { requireAdmin } from "@/server/authz";
import { invitesToCheck, unreportedOptouts } from "@/server/auto-invite";

export const dynamic = "force-dynamic";

/** İYS'ye yüklenecek dosya: ?tur=ret bildirilecek retler, aksi halde denetlenecek adresler. */
export async function GET(req: Request) {
  await requireAdmin("admin.businesses.manage");
  const ret = new URL(req.url).searchParams.get("tur") === "ret";
  const lines = ret ? (await unreportedOptouts()).map((r) => iysLine(r.email!, "RET", r.at)) : (await invitesToCheck()).map((e) => iysLine(e, "ONAY", null));
  return new Response(lines.join("\r\n"), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${ret ? "iys-ret-listesi" : "iys-firma-adresleri"}.csv"`, "Cache-Control": "private, no-store" } });
}
