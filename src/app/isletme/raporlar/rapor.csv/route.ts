import { getBusinessContext } from "@/server/authz";
import { csvResponse } from "@/lib/csv";
import { monthlyReport } from "@/server/queries/reports";

const tl = (k: number) => (k / 100).toFixed(2).replace(".", ",");

export async function GET() {
  const ctx = await getBusinessContext();
  if (!ctx || !["owner", "manager", "accountant"].includes(ctx.role)) return new Response("Yetkiniz yok", { status: 403 });
  const rows = await monthlyReport(ctx.businessId, 12);
  return csvResponse(
    [
      ["Ay", "Net tahsilat (TL)", "Gider (TL)", "Kalan (TL)", "Yeni rezervasyon", "Yeni rezervasyon tutarı (TL)", "Gerçekleşen etkinlik", "Gelen teklif talebi", "Verilen teklif", "Kazanılan teklif"],
      ...rows.map((r) => [r.month, tl(r.collected), tl(r.expenses), tl(r.collected - r.expenses), r.booked, tl(r.bookedValue), r.events, r.tenders, r.bids, r.won]),
    ],
    `dugunos-rapor-${new Date().toISOString().slice(0, 10)}.csv`,
  );
}
