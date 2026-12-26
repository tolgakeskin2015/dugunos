import Link from "next/link";
import { and, desc, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { PlannerItemForm, PlannerRow } from "@/components/couple-tools/planner";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { PURCHASE_STATUS, overduePurchases, plannerTotals, type PlannerData } from "@/lib/planner";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Satın Alımlarım" };

const RES_STATUS: Record<string, { label: string; tone: "success" | "warning" | "neutral" | "brand" }> = {
  pending: { label: "Firma onayı bekleniyor", tone: "warning" },
  awaiting_deposit: { label: "Kapora bekleniyor", tone: "warning" },
  confirmed: { label: "Kesinleşti", tone: "success" },
  completed: { label: "Tamamlandı", tone: "brand" },
  disputed: { label: "İnceleniyor", tone: "neutral" },
};

export default async function PurchasesPage() {
  const ctx = await requireCouple("purchases");
  const projectId = ctx.projectId!;
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const [[row], reservations] = await Promise.all([
    db.select().from(s.coupleToolData).where(and(eq(s.coupleToolData.projectId, projectId), eq(s.coupleToolData.key, "purchases"))),
    db
      .select({ id: s.reservations.id, title: s.reservations.title, code: s.reservations.code, startsAt: s.reservations.startsAt, total: s.reservations.totalAmount, status: s.reservations.status, business: s.businesses.displayName, slug: s.businesses.slug })
      .from(s.reservations)
      .innerJoin(s.businesses, eq(s.businesses.id, s.reservations.businessId))
      .where(and(eq(s.reservations.coupleId, ctx.coupleId), ne(s.reservations.status, "cancelled")))
      .orderBy(desc(s.reservations.startsAt)),
  ]);
  const items = ((row?.data ?? {}) as PlannerData).items ?? [];
  const today = todayISO();
  const late = overduePurchases(items, today);
  const lateIds = new Set(late.map((l) => l.id));
  const totals = plannerTotals(items.filter((i) => i.status !== "returned"), ["delivered"]);
  const resTotal = reservations.reduce((a, r) => a + (r.total ?? 0), 0);
  const sorted = [...items].sort((a, b) => {
    const rank = (x: string) => (x === "delivered" || x === "returned" ? 1 : 0);
    return rank(a.status) - rank(b.status) || (a.date ?? "9").localeCompare(b.date ?? "9");
  });

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Satın Alımlarım</h1>
        <p className="mt-1 text-sm text-muted">DüğünOS üzerinden anlaştığınız hizmetler ve dışarıdan verdiğiniz siparişler bir arada: teslimat tarihlerini, kargo durumunu ve iadeleri takip edin. Ödeme planınız için <Link href="/panel/odemeler" className="text-brand hover:underline">Ödemelerim</Link> sayfasına bakın.</p>
      </div>

      {late.length > 0 && (
        <p className="flex items-start gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900"><Icon name="TriangleAlert" className="mt-0.5 size-4 shrink-0" />{late.length} siparişin teslim tarihi geçti: {late.map((l) => l.title).join(", ")}. Satıcıyla iletişime geçin.</p>
      )}

      <div className="stat-grid grid gap-4 sm:grid-cols-3">
        <Card className="p-4"><p className="text-xs text-muted">DüğünOS hizmetleri</p><p className="mt-1 text-lg font-bold text-ink">{reservations.length}</p><p className="text-xs text-muted">Toplam {formatTRY(resTotal)}</p></Card>
        <Card className="p-4"><p className="text-xs text-muted">Siparişler</p><p className="mt-1 text-lg font-bold text-ink">{items.length}</p><p className="text-xs text-muted">{items.filter((i) => i.status === "delivered").length} teslim alındı</p></Card>
        <Card className="p-4"><p className="text-xs text-muted">Sipariş tutarı</p><p className="mt-1 text-lg font-bold text-ink">{formatTRY(totals.total)}</p><p className="text-xs text-muted">Teslim bekleyen {formatTRY(totals.open)}</p></Card>
      </div>

      {canEdit && (
          <Card>
            <CardHeader title="Sipariş ekle" icon="PlusCircle" />
            <div className="px-5 pb-5">
              <PlannerItemForm plannerKey="purchases" groupLabel="Mağaza / satıcı" groupPlaceholder="ör. Gelinlik mağazası" statuses={PURCHASE_STATUS} dateLabel="Beklenen teslim" titlePlaceholder="ör. Gelinlik, alyans, buzdolabı" />
            </div>
          </Card>
        )}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="contents">
          <Card>
            <CardHeader title={`Siparişlerim (${items.length})`} icon="ShoppingBag" />
            {sorted.length === 0 ? (
              <EmptyState compact icon="ShoppingBag" title="Henüz sipariş eklemediniz" text="Gelinlik, damatlık, alyans, beyaz eşya gibi siparişlerinizi ekleyin; teslim tarihi geçince uyarı alırsınız." />
            ) : (
              <ul className="divide-y divide-line px-5 pb-2">
                {sorted.map((it) => (
                  <PlannerRow
                    key={it.id}
                    plannerKey="purchases"
                    item={it}
                    sub={it.group}
                    overdue={lateIds.has(it.id)}
                    statuses={PURCHASE_STATUS}
                    canEdit={canEdit}
                    editForm={<PlannerItemForm plannerKey="purchases" item={it} groupLabel="Mağaza / satıcı" statuses={PURCHASE_STATUS} dateLabel="Beklenen teslim" titlePlaceholder="" submitLabel="Kaydet" />}
                  />
                ))}
              </ul>
            )}
          </Card>
          <Card>
            <CardHeader title={`DüğünOS üzerinden anlaştıklarım (${reservations.length})`} icon="CalendarCheck" action={{ label: "Rezervasyonlarım", href: "/panel/rezervasyonlar" }} />
            {reservations.length === 0 ? (
              <EmptyState compact icon="CalendarCheck" title="Henüz rezervasyon yok" text="Bir teklifi kabul ettiğinizde rezervasyonunuz burada görünür." action={<Link href="/panel/teklifler" className="text-sm font-medium text-brand hover:underline">Teklif iste</Link>} />
            ) : (
              <ul className="divide-y divide-line px-5 pb-2">
                {reservations.map((r) => (
                  <li key={r.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-ink"><Link href={`/firma/${r.slug}`} className="hover:text-brand">{r.business}</Link></p>
                      <p className="text-xs text-muted">{r.code} · {formatDate(r.startsAt, { day: "numeric", month: "long", year: "numeric" })}</p>
                    </div>
                    <Badge tone={RES_STATUS[r.status]?.tone ?? "neutral"}>{RES_STATUS[r.status]?.label ?? r.status}</Badge>
                    {r.total ? <span className="font-semibold">{formatTRY(r.total)}</span> : null}
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
