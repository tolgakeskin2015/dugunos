import { getCoupleContext, hasCoupleScope } from "@/server/authz";
import { listGuestsForProject } from "@/server/queries/wedding-site";
import { RSVP_LABEL } from "@/lib/wedding-site";

/** Excel'in hücreyi formül sanmasını engeller (CSV enjeksiyonu). */
const cell = (v: unknown) => {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET() {
  const ctx = await getCoupleContext();
  if (!ctx?.projectId || !hasCoupleScope(ctx, "guests")) return new Response("Yetkiniz yok", { status: 403 });
  const list = await listGuestsForProject(ctx.projectId);
  const rows = [
    ["Ad soyad", "Taraf", "Grup", "Davetli kişi", "Katılım", "Gelecek kişi", "Yemek tercihi", "Masa", "Not"],
    ...list.map((g) => [g.fullName, g.side, g.groupName, g.partySize, RSVP_LABEL[g.rsvpStatus as keyof typeof RSVP_LABEL] ?? g.rsvpStatus, g.rsvpStatus === "no" ? 0 : g.attendingCount ?? "", g.mealPreference, g.tableLabel, g.rsvpMessage]),
  ];
  // Türkçe Excel ; ayırıcı ve UTF-8 BOM bekler
  const body = "﻿" + rows.map((r) => r.map(cell).join(";")).join("\r\n");
  return new Response(body, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="misafir-listesi.csv"', "Cache-Control": "private, no-store" } });
}
