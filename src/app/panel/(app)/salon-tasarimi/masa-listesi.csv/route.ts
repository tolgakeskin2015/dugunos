import { getCoupleContext, hasCoupleScope } from "@/server/authz";
import { loadSeatingData } from "@/server/queries/seating";
import { seatsNeeded, summarizeSeating } from "@/lib/seating";

/** Excel'in hücreyi formül sanmasını engeller (CSV enjeksiyonu). */
const cell = (v: unknown) => {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

/** Mekâna/organizasyona verilecek masa listesi: masa, kapasite, misafir, kişi sayısı. */
export async function GET() {
  const ctx = await getCoupleContext();
  if (!ctx?.projectId || !hasCoupleScope(ctx, "guests")) return new Response("Yetkiniz yok", { status: 403 });
  const { tables, guests } = await loadSeatingData(ctx.projectId);
  const sum = summarizeSeating(tables, guests);
  const rows: unknown[][] = [["Masa", "Kapasite", "Dolu", "Misafir", "Kişi"]];
  for (const t of sum.tables) {
    if (!t.guests.length) rows.push([t.name, t.capacity, 0, "", ""]);
    for (const g of t.guests) rows.push([t.name, t.capacity, t.used, g.fullName, seatsNeeded(g)]);
  }
  for (const g of sum.unseated) rows.push(["(yerleşmedi)", "", "", g.fullName, seatsNeeded(g)]);
  const body = "﻿" + rows.map((r) => r.map(cell).join(";")).join("\r\n");
  return new Response(body, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="masa-listesi.csv"', "Cache-Control": "private, no-store" } });
}
