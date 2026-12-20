import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { GIFT_KINDS, GOLD_TYPES } from "@/lib/gifts";
import { getCoupleContext } from "@/server/authz";

const cell = (v: unknown) => {
  let x = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(x)) x = `'${x}`;
  return `"${x.replace(/"/g, '""')}"`;
};

export async function GET() {
  const ctx = await getCoupleContext();
  if (!ctx?.projectId || ctx.role !== "partner") return new Response("Yetkiniz yok", { status: 403 });
  const rows = await db
    .select({ r: s.giftRecords, event: s.weddingEvents.title })
    .from(s.giftRecords)
    .leftJoin(s.weddingEvents, eq(s.weddingEvents.id, s.giftRecords.eventId))
    .where(eq(s.giftRecords.projectId, ctx.projectId))
    .orderBy(asc(s.giftRecords.createdAt));
  const table = [
    ["Kimden", "Tür", "Takı türü", "Adet", "Tutar", "Para birimi", "Açıklama", "Etkinlik", "Teşekkür edildi"],
    ...rows.map(({ r, event }) => [
      r.giverName,
      GIFT_KINDS[r.kind as keyof typeof GIFT_KINDS] ?? r.kind,
      r.goldType ? (GOLD_TYPES[r.goldType as keyof typeof GOLD_TYPES] ?? r.goldType) : "",
      r.quantity ?? "",
      r.amount ? (r.amount / 100).toLocaleString("tr-TR") : "",
      r.kind === "para" ? r.currency : "",
      r.description,
      event,
      r.thankedAt ? "Evet" : "Hayır",
    ]),
  ];
  const body = "\uFEFF" + table.map((r) => r.map(cell).join(";")).join("\r\n");
  return new Response(body, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="hediye-defteri.csv"', "Cache-Control": "private, no-store" } });
}
