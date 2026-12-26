import Link from "next/link";
import { and, desc, eq, gte, lt, ne } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { FINANCE_TABS, ModuleHeader, ModuleTabs, Stat } from "@/components/panel/module-tabs";
import { formatDate } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { quoteFormOf } from "@/server/queries/profession";
import { requireBusiness } from "@/server/authz";
import { expenseTotals, getProfitability } from "@/server/queries/venue";

export const metadata = { title: "Etkinlik kârlılığı" };

const RANGES = { "3": "Son 3 ay", "6": "Son 6 ay", "12": "Son 12 ay", gelecek: "Gelecek etkinlikler" } as const;

export default async function ProfitPage({ searchParams }: { searchParams: Promise<{ donem?: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "accountant"]);
  const { donem: raw } = await searchParams;
  const donem = (raw && raw in RANGES ? raw : "6") as keyof typeof RANGES;
  const now = new Date();
  const from = donem === "gelecek" ? now : new Date(now.getTime() - Number(donem) * 30.5 * 864e5);
  const to = donem === "gelecek" ? new Date(now.getTime() + 400 * 864e5) : now;
  const rows = await db
    .select({ id: s.reservations.id, title: s.reservations.title, code: s.reservations.code, startsAt: s.reservations.startsAt, guestCount: s.reservations.guestCount })
    .from(s.reservations)
    .where(and(eq(s.reservations.businessId, ctx.businessId), ne(s.reservations.status, "cancelled"), gte(s.reservations.startsAt, from), lt(s.reservations.startsAt, to)))
    .orderBy(desc(s.reservations.startsAt))
    .limit(200);
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const [profit, general] = await Promise.all([getProfitability(ctx.businessId, rows.map((r) => r.id)), expenseTotals(ctx.businessId, iso(from), iso(new Date(to.getTime() + 864e5)))]);
  const list = rows.map((r) => ({ ...r, p: profit.get(r.id)! })).filter((r) => r.p);
  const revenue = list.reduce((a, r) => a + r.p.revenue, 0);
  const direct = list.reduce((a, r) => a + r.p.expenses + r.p.stockCost, 0);
  const allExpenses = general.reduce((a, g) => a + g.v, 0);
  const linkedExp = list.reduce((a, r) => a + r.p.expenses, 0);
  const overhead = Math.max(0, allExpenses - linkedExp);

  const perGuest = !!(await quoteFormOf(ctx.business)).people?.guests;
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <ModuleHeader icon="Wallet" title="Ödeme & Finans" text="Her etkinliğin ciro, maliyet ve kârını görün." />
      <ModuleTabs tabs={FINANCE_TABS} active="/isletme/finans/karlilik" />
      <div className="flex flex-wrap gap-2">
        {Object.entries(RANGES).map(([k, v]) => (
          <Link key={k} href={`?donem=${k}`} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${donem === k ? "brand-gradient text-white" : "bg-white text-ink ring-1 ring-line hover:bg-powder-50"}`}>{v}</Link>
        ))}
      </div>
      <div className="stat-grid grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Etkinlik cirosu" value={formatTRY(revenue)} hint={`${list.length} etkinlik`} icon="TrendingUp" />
        <Stat label="Doğrudan maliyet" value={formatTRY(direct)} hint="Bağlı gider + stok çıkışı" icon="Receipt" tone="neutral" />
        <Stat label="Brüt kâr" value={formatTRY(revenue - direct)} hint={revenue ? `%${Math.round(((revenue - direct) / revenue) * 100)} marj` : undefined} icon="Coins" tone={revenue - direct >= 0 ? "success" : "danger"} />
        <Stat label="Genel giderler (dönem)" value={formatTRY(overhead)} hint="Etkinliğe bağlanmamış" icon="Building2" tone="neutral" />
      </div>
      <Card>
        <CardHeader title="Etkinlik bazında kârlılık" icon="TrendingUp" />
        {list.length === 0 ? (
          <EmptyState icon="TrendingUp" title="Bu dönemde etkinlik yok" text="Rezervasyonlarınıza tutar girip giderleri ve stok çıkışlarını etkinliğe bağladığınızda kârlılık burada hesaplanır." />
        ) : (
          <div className="overflow-x-auto px-5 pb-4">
            <table className="card-table w-full min-w-[880px] text-sm [&_td]:pr-3 [&_th]:pr-3 [&_th]:whitespace-nowrap">
              <thead>
                <tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Tarih</th><th className="font-medium">Etkinlik</th><th className="text-right font-medium">Ciro</th><th className="text-right font-medium">Tahsil edilen</th><th className="text-right font-medium">Gider</th><th className="text-right font-medium">Stok maliyeti</th><th className="text-right font-medium">Kâr</th>{perGuest && <th className="text-right font-medium">Kişi başı kâr</th>}</tr>
              </thead>
              <tbody>
                {list.map((r) => {
                  const margin = r.p.revenue ? Math.round((r.p.profit / r.p.revenue) * 100) : null;
                  return (
                    <tr key={r.id} className="border-b border-line/60">
                      <td className="py-2.5 whitespace-nowrap">{formatDate(r.startsAt, { day: "numeric", month: "short", year: "numeric" })}</td>
                      <td data-label="Etkinlik"><Link href={`/isletme/rezervasyonlar/${r.id}`} className="font-medium hover:text-brand">{r.title}</Link><span className="block text-xs text-muted">{r.code}</span></td>
                      <td data-label="Ciro" className="text-right">{r.p.revenue ? formatTRY(r.p.revenue) : <span className="text-muted">Tutar yok</span>}</td>
                      <td data-label="Tahsil edilen" className="text-right">{formatTRY(r.p.collected)}</td>
                      <td data-label="Gider" className="text-right">{formatTRY(r.p.expenses)}</td>
                      <td data-label="Stok maliyeti" className="text-right">{formatTRY(r.p.stockCost)}</td>
                      <td data-label="Kâr" className={`text-right font-semibold ${r.p.profit < 0 ? "text-red-700" : "text-success"}`}>{formatTRY(r.p.profit)}{margin !== null && <span className="block text-[11px] font-normal text-muted">%{margin}</span>}</td>
                      {perGuest && <td data-label="Kişi başı kâr" className="text-right">{r.guestCount ? formatTRY(Math.round(r.p.profit / r.guestCount)) : "—"}</td>}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <p className="flex items-start gap-2 rounded-xl bg-powder-50 px-4 py-3 text-sm"><Icon name="Info" className="mt-0.5 size-4 shrink-0 text-brand" />Kâr = rezervasyon tutarı − etkinliğe bağlı giderler − etkinliğe çıkan stokun maliyeti. Personel yevmiyelerini etkinliğe yansıtmak için personel ödemesini gider olarak kaydedip etkinliğe bağlayın.</p>
    </div>
  );
}
