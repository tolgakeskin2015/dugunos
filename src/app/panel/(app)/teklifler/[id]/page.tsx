import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { MessageThread } from "@/components/quotes/thread";
import { Stars } from "@/components/reviews/review-ui";
import { formatDate } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { BID_STATUS, REQUEST_STATUS, compareBids } from "@/lib/quotes";
import { REJECT_REASONS } from "@/lib/deals";
import { cancelQuoteRequest, respondToBid } from "@/server/actions/quotes";
import { requireCouple } from "@/server/authz";
import { conversationBlock, getCoupleRequest, getThread, markRead } from "@/server/queries/quotes";

export const metadata = { title: "Teklif talebi" };

type P = { params: Promise<{ id: string }>; searchParams: Promise<{ firma?: string; gonderildi?: string }> };

export default async function RequestDetail({ params, searchParams }: P) {
  const ctx = await requireCouple("offers");
  const { id } = await params;
  const { firma, gonderildi } = await searchParams;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const r = await getCoupleRequest(ctx.coupleId, id);
  if (!r) notFound();
  const isPartner = ctx.role === "partner";
  const canWrite = isPartner || ctx.canEdit;
  const byBiz = new Map(r.tenders.map((t) => [t.business.id, t]));
  const compared = compareBids(r.bids.map((b) => ({ ...b, rating: byBiz.get(b.businessId)?.rating ?? null })));
  const itemsBy = new Map<string, typeof r.items>();
  for (const i of r.items) itemsBy.set(i.bidId, [...(itemsBy.get(i.bidId) ?? []), i]);
  const active = firma && byBiz.has(firma) ? firma : (compared[0]?.businessId ?? r.tenders[0]?.business.id);
  const thread = active ? await getThread(r.r.id, active) : null;
  const block = active ? await conversationBlock(ctx.coupleId, active) : null;
  if (thread) await markRead(thread.conversationId, ctx.viewer.id);
  const activeBiz = active ? byBiz.get(active) : null;
  const accepted = r.bids.find((b) => b.status === "accepted");

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <Link href="/panel/teklifler" className="text-sm text-muted hover:text-brand">← Tekliflerim</Link>
      {gonderildi && <p className="rounded-xl bg-green-50 p-3 text-sm text-success">Talebiniz {r.tenders.length} işletmeye iletildi. Teklif geldikçe bildirim alacaksınız.</p>}
      <Card className="flex flex-wrap items-start justify-between gap-4 p-5">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-semibold text-plum">{r.category}</h1>
          <p className="text-sm text-muted">
            {r.district ? `${r.district}, ` : ""}{r.city} · {r.r.eventDate ? formatDate(r.r.eventDate) : "Tarih belirsiz"}{r.r.dateFlex === "flexible" ? " (esnek)" : ""}
            {r.r.guestCount ? ` · ${r.r.guestCount} kişi` : ""}{r.r.totalBudget ? ` · Bütçe ${formatTRY(r.r.totalBudget)}` : ""}
          </p>
          {r.r.notes && <p className="max-w-3xl whitespace-pre-line pt-1 text-sm">{r.r.notes}</p>}
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge tone={REQUEST_STATUS[r.r.status]?.tone ?? "neutral"}>{REQUEST_STATUS[r.r.status]?.label ?? r.r.status}</Badge>
          {r.r.status === "open" && r.r.closesAt && <span className="text-xs text-muted">Son teklif günü {formatDate(r.r.closesAt)}</span>}
          {r.r.status === "open" && canWrite && (
            <details className="text-right">
              <summary className="cursor-pointer list-none text-xs text-muted underline">Talebi iptal et</summary>
              <form action={cancelQuoteRequest} className="mt-2 max-w-56 space-y-2 rounded-xl border border-line bg-white p-3 text-left text-xs">
                <input type="hidden" name="id" value={r.r.id} />
                <p>Talep kapanır ve gelen teklifler geçersiz olur. Teklif veren işletmelere haber verilir.</p>
                <button className="rounded-full bg-stone-800 px-3 py-1.5 font-semibold text-white">Evet, iptal et</button>
              </form>
            </details>
          )}
        </div>
      </Card>

      <Card>
        <CardHeader title={`Teklifler (${r.bids.filter((b) => b.status !== "expired").length})`} icon="Scale" />
        {compared.length === 0 ? (
          <p className="px-5 pb-5 text-sm text-muted">Henüz teklif gelmedi. İşletmeler talebinizi inceliyor; sorularınızı aşağıdan yazabilirsiniz.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 px-5 pb-5 md:grid-cols-2 xl:grid-cols-3">
            {compared.map((b) => {
              const biz = byBiz.get(b.businessId)!;
              const items = itemsBy.get(b.id) ?? [];
              return (
                <div key={b.id} className={`flex flex-col gap-3 rounded-2xl border p-4 ${b.status === "accepted" ? "border-success bg-green-50/40" : b.lowest ? "border-brand" : "border-line"}`}>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link href={`/firma/${biz.business.slug}`} target="_blank" className="font-semibold hover:text-brand">{biz.business.name}</Link> {biz.business.isDemo && <DemoBadge />}
                      <div className="mt-0.5 flex items-center gap-1 text-xs text-muted">
                        {biz.rating ? <><Stars value={biz.rating} className="size-3.5" /> {biz.rating} ({biz.reviewCount})</> : "Henüz değerlendirme yok"}
                      </div>
                    </div>
                    <Badge tone={BID_STATUS[b.status]?.tone ?? "neutral"}>{b.live ? (b.lowest ? "En uygun fiyat" : "Geçerli") : (BID_STATUS[b.status]?.label ?? b.status)}</Badge>
                  </div>
                  <p className="font-display text-3xl font-semibold text-plum">{formatTRY(b.totalAmount)}</p>
                  {b.validUntil && <p className="text-xs text-muted">Geçerlilik: {formatDate(b.validUntil)}</p>}
                  {items.length > 0 && (
                    <ul className="space-y-1 text-sm">{items.map((i) => <li key={i.id} className="flex justify-between gap-2"><span>{i.description}</span><span className="shrink-0 font-medium">{formatTRY(i.amount)}</span></li>)}</ul>
                  )}
                  {b.message && <p className="whitespace-pre-line rounded-xl bg-ivory p-3 text-sm">{b.message}</p>}
                  {b.cancellationTerms && <p className="text-xs text-muted"><strong>İptal koşulları:</strong> {b.cancellationTerms}</p>}
                  <div className="mt-auto flex flex-wrap gap-2 pt-1">
                    <Link href={`/panel/teklifler/${r.r.id}?firma=${b.businessId}#mesajlar`} className="rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-line">Soru sor</Link>
                    {b.live && isPartner && !accepted && (
                      <>
                        <details className="w-full">
                          <summary className="cursor-pointer list-none rounded-full bg-success px-3 py-2 text-center text-sm font-semibold text-white">Teklifi kabul et</summary>
                          <ActionForm action={respondToBid} className="mt-2 space-y-2 rounded-2xl border border-line bg-white p-3 text-sm">
                            <input type="hidden" name="id" value={b.id} />
                            <input type="hidden" name="decision" value="accept" />
                            <p>
                              <strong>{biz.business.name}</strong> firmasının {formatTRY(b.totalAmount)} teklifini kabul ediyorsunuz.
                              {compared.filter((x) => x.live).length > 1 ? " Bu talepteki diğer teklifler kapanır." : ""} Firma onaylayınca rezervasyonunuz kesinleşir; şimdi ödeme yapılmaz.
                            </p>
                            <SubmitButton size="sm" pendingText="Kabul ediliyor…">Evet, kabul ediyorum</SubmitButton>
                            <FormAlert />
                          </ActionForm>
                        </details>
                        <details className="relative">
                          <summary className="cursor-pointer list-none rounded-full bg-stone-100 px-3 py-1.5 text-xs font-semibold">Reddet</summary>
                          <ActionForm action={respondToBid} className="absolute left-0 z-10 mt-2 w-72 space-y-2 rounded-2xl border border-line bg-white p-3 text-left shadow-soft">
                            <input type="hidden" name="id" value={b.id} />
                            <input type="hidden" name="decision" value="reject" />
                            <label className="block text-xs font-medium text-ink">Neden? <span className="font-normal text-muted">(işletmeye iletilir, isteğe bağlı)</span>
                              <select name="reason" className="mt-1 w-full rounded-lg border border-line px-2 py-1.5 text-sm" defaultValue="">
                                <option value="">Belirtmek istemiyorum</option>
                                {Object.entries(REJECT_REASONS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                              </select>
                            </label>
                            <input name="note" maxLength={300} placeholder="Kısa not (isteğe bağlı)" className="w-full rounded-lg border border-line px-2 py-1.5 text-sm" aria-label="Not" />
                            <SubmitButton size="sm" variant="danger" className="w-full" pendingText="Gönderiliyor…">Teklifi reddet</SubmitButton>
                            <FormAlert />
                          </ActionForm>
                        </details>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
        {accepted && <p className="mx-5 mb-5 rounded-xl bg-green-50 p-3 text-sm text-success"><Icon name="CheckCircle2" className="mr-1 inline size-4" />Teklifi kabul ettiniz. İşletme rezervasyonu onayladığında <Link href="/panel/rezervasyonlar" className="underline">Rezervasyonlarım</Link> sayfasında görünecek. Ödeme DüğünOS üzerinden alınmaz; sözleşme ve ödemeyi işletmeyle yaparsınız.</p>}
      </Card>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <Card className="p-3">
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-muted">İletilen işletmeler</p>
          <ul className="space-y-1">
            {r.tenders.map((t) => (
              <li key={t.t.id}>
                <Link href={`/panel/teklifler/${r.r.id}?firma=${t.business.id}#mesajlar`} className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm ${t.business.id === active ? "bg-powder-50 font-semibold text-brand" : "hover:bg-stone-50"}`}>
                  <span className="truncate">{t.business.name}</span>
                  <span className="shrink-0 text-[11px] text-muted">{t.t.status === "declined" ? "Müsait değil" : t.t.status === "bid" ? "Teklif verdi" : t.t.viewedAt ? "İnceledi" : "İletildi"}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          {activeBiz && thread ? (
            <>
              <h2 className="mb-3 font-semibold">{activeBiz.business.name} ile yazışma</h2>
              <MessageThread messages={thread.messages} block={block} viewerSide="couple" viewerId={ctx.viewer.id} requestId={r.r.id} businessId={activeBiz.business.id} businessName={activeBiz.business.name} canSend={canWrite && activeBiz.t.status !== "declined"} contactOpen={accepted?.businessId === activeBiz.business.id} />
            </>
          ) : (
            <p className="text-sm text-muted">Yazışmak için bir işletme seçin.</p>
          )}
        </Card>
      </div>
    </div>
  );
}
