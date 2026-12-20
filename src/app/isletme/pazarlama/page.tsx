import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { DealForm } from "@/components/business/deal-form";
import { formatDate, todayISO } from "@/lib/dates";
import { MAX_ACTIVE_DEALS, dealBadge, isDealLive } from "@/lib/deals";
import { setDealStatus } from "@/server/actions/deals";
import { requireBusiness } from "@/server/authz";
import { listOwnDeals } from "@/server/queries/deals";

export const metadata = { title: "Kampanyalar" };

const plusDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T12:00:00Z`) + n * 86400_000).toISOString().slice(0, 10);

export default async function DealsPage() {
  const ctx = await requireBusiness();
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const deals = await listOwnDeals(ctx.businessId);
  const today = todayISO();
  const approved = ctx.business.status === "approved";

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Kampanyalar</h1>
          <p className="mt-1 text-sm text-muted">İndirim veya hediye kampanyanız firma profilinizde ve <Link href="/kampanyalar" className="text-brand hover:underline">Kampanyalar</Link> sayfasında, bitiş tarihine kadar görünür. Aynı anda en fazla {MAX_ACTIVE_DEALS} aktif kampanya.</p>
        </div>
      </div>

      {canManage && (
        <Card>
          <CardHeader title="Yeni kampanya" icon="Tag" />
          <div className="px-5 pb-5">
            {approved ? <DealForm d={{ validFrom: today, validUntil: plusDays(today, 30) }} /> : <p className="text-sm text-muted">İşletmeniz onaylandıktan sonra kampanya yayınlayabilirsiniz.</p>}
            <p className="mt-3 text-xs text-muted">Kampanyalar gerçek olmalıdır: indirim, kampanya öncesi fiyatınız üzerinden uygulanmalı ve koşullar açıkça yazılmalıdır. Yanıltıcı kampanyalar DüğünOS ekibi tarafından yayından kaldırılır.</p>
          </div>
        </Card>
      )}

      {deals.length === 0 ? (
        <Card><EmptyState icon="Tag" title="Henüz kampanya yok" text="Hafta içi, sezon dışı veya erken rezervasyon indirimleri çiftlerin sizi bulmasını kolaylaştırır." /></Card>
      ) : (
        <Card className="divide-y divide-line">
          {deals.map((d) => {
            const live = isDealLive(d, today);
            const state = d.status === "removed" ? ["Yayından kaldırıldı", "danger"] : d.validUntil < today ? ["Süresi doldu", "neutral"] : d.status === "paused" ? ["Durduruldu", "neutral"] : d.validFrom > today ? ["Planlandı", "brand"] : ["Yayında", "success"];
            return (
              <div key={d.id} className="space-y-3 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="flex flex-wrap items-center gap-2 font-semibold text-ink">{d.title} <Badge tone="brand">{dealBadge(d.kind, d.value)}</Badge> <Badge tone={state[1] as "success"}>{state[0]}</Badge></p>
                    <p className="text-sm text-muted">{formatDate(d.validFrom)} – {formatDate(d.validUntil)}</p>
                  </div>
                  {canManage && d.status !== "removed" && (
                    <div className="flex gap-1">
                      {d.validUntil >= today && (
                        <form action={setDealStatus}>
                          <input type="hidden" name="id" value={d.id} />
                          <input type="hidden" name="op" value={d.status === "active" ? "paused" : "active"} />
                          <button className="rounded-full px-3 py-1 text-xs font-semibold text-brand ring-1 ring-brand/30 hover:bg-brand-50">{d.status === "active" ? "Durdur" : "Yeniden yayınla"}</button>
                        </form>
                      )}
                      <form action={setDealStatus}>
                        <input type="hidden" name="id" value={d.id} />
                        <input type="hidden" name="op" value="delete" />
                        <button className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700" aria-label="Kampanyayı sil"><Icon name="Trash2" className="size-4" /></button>
                      </form>
                    </div>
                  )}
                </div>
                {canManage && d.status !== "removed" && d.validUntil >= today && (
                  <details className="rounded-xl border border-line p-3">
                    <summary className="cursor-pointer text-sm text-muted">Düzenle{live ? " (yayındaki kampanya hemen güncellenir)" : ""}</summary>
                    <div className="mt-3">
                      <DealForm submitLabel="Kaydet" d={{ id: d.id, title: d.title, description: d.description, kind: d.kind, percent: d.kind === "percent" ? String(d.value) : undefined, amount: d.kind === "amount" && d.value ? String(d.value / 100) : undefined, terms: d.terms, validFrom: d.validFrom, validUntil: d.validUntil }} />
                    </div>
                  </details>
                )}
              </div>
            );
          })}
        </Card>
      )}
    </div>
  );
}
