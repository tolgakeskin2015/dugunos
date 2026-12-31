import Link from "next/link";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { QuoteRequestForm } from "@/components/quotes/request-form";
import { formatDate } from "@/lib/dates";
import { REQUEST_STATUS } from "@/lib/quotes";
import { formOf, requestSummary } from "@/lib/quote-forms";
import { requireCouple } from "@/server/authz";
import { getCategoryTree, getCities } from "@/server/queries/public";
import { listCoupleRequests } from "@/server/queries/quotes";

export const metadata = { title: "Tekliflerim" };


export default async function OffersPage({ searchParams }: { searchParams: Promise<{ gonderildi?: string; eslesmeyen?: string }> }) {
  const ctx = await requireCouple("offers");
  const sp = await searchParams;
  const sentCount = Number(sp.gonderildi) || 0;
  const [requests, tree, cities, project] = await Promise.all([
    listCoupleRequests(ctx.coupleId),
    getCategoryTree(),
    getCities(),
    ctx.projectId ? db.select().from(s.weddingProjects).where(eq(s.weddingProjects.id, ctx.projectId)).then((r) => r[0]) : Promise.resolve(undefined),
  ]);
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Tekliflerim</h1>
        <p className="text-muted">Bir kez anlatın, bölgenizdeki doğrulanmış işletmelerden teklif toplayın. Teklifleri yan yana karşılaştırın, soru sorun, uygun olanı kabul edin.</p>
      </div>
      {sentCount > 0 && (
        <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-success">
          {sentCount} hizmet için talebiniz uygun işletmelere iletildi. Teklifler geldikçe aşağıda listelenir ve bildirim alırsınız.
          {sp.eslesmeyen ? <span className="mt-1 block text-amber-900">Şu hizmetler için bölgenizde doğrulanmış işletme bulunamadı: {sp.eslesmeyen.slice(0, 300)}. Farklı bir ilçe ya da il deneyebilirsiniz.</span> : null}
        </p>
      )}
      {canEdit && (
        <Card>
          <CardHeader title="Yeni teklif talebi" icon="Send" />
          <div className="px-5 pb-5">
            <QuoteRequestForm tree={tree} cities={cities} defaults={{ cityId: project?.cityId, districtId: project?.districtId, eventDate: project?.weddingDate, guestCount: project?.guestCount }} />
          </div>
        </Card>
      )}
      {requests.length === 0 ? (
        <EmptyState icon="FileText" title="Henüz teklif talebiniz yok" text="Yukarıdaki formla ilk talebinizi oluşturun ya da bir firma profilinden doğrudan teklif isteyin." />
      ) : (
        <Card className="divide-y divide-line">
          {requests.map((r) => (
            <Link key={r.id} href={`/panel/teklifler/${r.id}`} className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-powder-50">
              <div>
                <p className="font-semibold">{r.category} · {r.city}</p>
                <p className="text-sm text-muted">{requestSummary(formOf(r.details, r), r, r.details)} · {[r.waitingFirm && `${r.waitingFirm} üye olunca iletilecek`, (r.invited > 0 || !r.waitingFirm) && `${r.invited} işletmeye iletildi`].filter(Boolean).join(", ")} · Talep {formatDate(r.createdAt)}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge tone={r.bids > 0 ? "brand" : "neutral"}>{r.bids} teklif</Badge>
                <Badge tone={REQUEST_STATUS[r.status]?.tone ?? "neutral"}>{REQUEST_STATUS[r.status]?.label ?? r.status}</Badge>
              </div>
            </Link>
          ))}
        </Card>
      )}
    </div>
  );
}
