import Link from "next/link";
import { notFound } from "next/navigation";
import { and, asc, desc, eq, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { QuoteLines } from "@/components/business/quote-lines";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { STATUS_LABELS, STATUS_TONES, type ReservationStatus } from "@/lib/reservation-flow";
import { QUOTE_STATUS, QUOTE_TONE, fillTemplate, sessionsFromSettings, waLink, waTemplatesFromSettings } from "@/lib/venue";
import { setCustomerStage } from "@/server/actions/business";
import { assignCustomer, saveQuote, setQuoteStatus } from "@/server/actions/venue";
import { saveMeasurements } from "@/server/actions/job-sheets";
import { MEASURES, getJobSheet } from "@/lib/job-sheets";
import { convertQuoteToReservation } from "@/server/actions/program";
import { bidFields, readDetailsOf } from "@/lib/quote-forms";
import { QuoteFieldInputs } from "@/components/quotes/quote-fields";
import { professionOf, quoteFormOf } from "@/server/queries/profession";
import { requireBusiness } from "@/server/authz";
import { memberOptions } from "@/server/queries/venue";
import { DeleteDialog, EditDialog, EditForm } from "@/components/ui/edit-dialog";
import { deleteCustomer, updateCustomer } from "@/server/actions/business-edit";

export const metadata = { title: "Müşteri kartı" };
const STAGES = { lead: "Aday", offer: "Teklif verildi", won: "Kazanıldı", lost: "Kaybedildi", completed: "Tamamlandı" } as const;
const tl = (k: number) => (k / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2, useGrouping: false });

export default async function CustomerDetail({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ kaynak?: string; mod?: string }> }) {
  const ctx = await requireBusiness();
  const { id } = await params;
  const { kaynak, mod } = await searchParams;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const [c] = await db.select().from(s.customers).where(and(eq(s.customers.id, id), eq(s.customers.businessId, ctx.businessId)));
  if (!c) notFound();
  const [quotes, reservations, members, resources, links, prof] = await Promise.all([
    db.select().from(s.customerQuotes).where(and(eq(s.customerQuotes.customerId, c.id), eq(s.customerQuotes.businessId, ctx.businessId))).orderBy(desc(s.customerQuotes.number), asc(s.customerQuotes.variant), desc(s.customerQuotes.revision)),
    db.select().from(s.reservations).where(and(eq(s.reservations.customerId, c.id), eq(s.reservations.businessId, ctx.businessId))).orderBy(desc(s.reservations.startsAt)),
    memberOptions(ctx.businessId),
    db.select({ id: s.bookableResources.id, name: s.bookableResources.name }).from(s.bookableResources).where(and(eq(s.bookableResources.businessId, ctx.businessId), eq(s.bookableResources.isActive, true))).orderBy(asc(s.bookableResources.name)),
    // Hangi teklif hangi rezervasyona dönüştü (iptal edilenler hariç)
    db
      .select({ quoteId: sql<string | null>`${s.reservationEvents.metadata}->>'quoteId'`, reservationId: s.reservations.id })
      .from(s.reservationEvents)
      .innerJoin(s.reservations, eq(s.reservations.id, s.reservationEvents.reservationId))
      .where(and(eq(s.reservations.customerId, c.id), eq(s.reservations.businessId, ctx.businessId), eq(s.reservationEvents.kind, "created"), ne(s.reservations.status, "cancelled"))),
    professionOf(ctx.business),
  ]);
  const qf = await quoteFormOf(ctx.business);
  const dateLabel = qf.date.short ? `${qf.date.short} tarihi` : qf.date.label;
  const showMeasures = !!getJobSheet(prof.key)?.measurements;
  const [measure] = showMeasures ? await db.select().from(s.customerMeasurements).where(and(eq(s.customerMeasurements.customerId, c.id), eq(s.customerMeasurements.businessId, ctx.businessId))) : [];
  const converted = new Map(links.filter((l) => l.quoteId).map((l) => [l.quoteId!, l.reservationId]));
  const session = sessionsFromSettings(ctx.business.settings, prof.sessions).at(-1)!;
  const eventDay = c.eventDate ? new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(c.eventDate) : "";
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const canQuote = ctx.role !== "accountant";
  const from = quotes.find((q) => q.id === kaynak);
  const mode = from && (mod === "alt" || mod === "rev") ? mod : "new";
  const groups = [...new Set(quotes.map((q) => q.number))].map((n) => ({ number: n, list: quotes.filter((q) => q.number === n) }));
  const tpl = waTemplatesFromSettings(ctx.business.settings).quote;
  const rep = members.find((m) => m.id === c.assignedUserId);

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <Link href="/isletme/musteriler" className="inline-flex items-center gap-1 text-sm font-semibold text-brand"><Icon name="ChevronLeft" className="size-4" />Müşteri Yönetimi</Link>
      <Card className="flex flex-wrap items-start justify-between gap-4 p-6">
        <div className="flex min-w-0 max-w-full items-start gap-4 max-sm:gap-3">
          <span className="brand-gradient grid size-14 max-sm:size-11 shrink-0 place-items-center rounded-2xl font-display text-xl font-bold text-white">{c.fullName.slice(0, 1).toLocaleUpperCase("tr")}</span>
          <div className="min-w-0 [overflow-wrap:anywhere]">
            <h1 className="font-display text-2xl font-semibold text-plum">{c.fullName}{c.partnerName ? ` & ${c.partnerName}` : ""}</h1>
            <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
              {c.phone && <a href={`tel:${c.phone}`} className="inline-flex items-center gap-1 hover:text-brand"><Icon name="Phone" className="size-3.5" />{c.phone}</a>}
              {c.email && <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1 hover:text-brand"><Icon name="Mail" className="size-3.5" />{c.email}</a>}
              {c.coupleId && <span className="inline-flex items-center gap-1 text-success"><Icon name="BadgeCheck" className="size-3.5" />DüğünOS hesabı var</span>}
              {c.eventDate && <span className="inline-flex items-center gap-1"><Icon name="CalendarHeart" className="size-3.5" />{formatDate(c.eventDate)}</span>}
            </p>
            {c.notes && <p className="mt-2 max-w-2xl text-sm">{c.notes}</p>}
            {canQuote && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <EditDialog title="Müşteri bilgileri">
                  <EditForm action={updateCustomer} id={c.id}>
                    <Field label="Ad soyad" name="fullName" className="col-span-2"><Input name="fullName" defaultValue={c.fullName} required /></Field>
                    <Field label="Eşinin adı" name="partnerName" className="col-span-2"><Input name="partnerName" defaultValue={c.partnerName ?? ""} /></Field>
                    <Field label="Telefon" name="phone"><Input name="phone" type="tel" defaultValue={c.phone ?? ""} /></Field>
                    <Field label={dateLabel} name="eventDate"><Input name="eventDate" type="date" defaultValue={eventDay} /></Field>
                    <Field label="E-posta" name="email" className="col-span-2"><Input name="email" type="email" defaultValue={c.email ?? ""} /></Field>
                    <Field label="Not" name="notes" className="col-span-2"><Textarea name="notes" rows={3} maxLength={2000} defaultValue={c.notes ?? ""} /></Field>
                  </EditForm>
                </EditDialog>
                {!c.coupleId && ctx.business.status === "approved" && <Link href={`/isletme/davet?musteri=${c.id}`} className="inline-flex h-8 items-center gap-1.5 rounded-full bg-powder-50 px-3 text-xs font-semibold text-brand hover:bg-powder"><Icon name="Send" className="size-3.5" />DüğünOS&apos;a davet et</Link>}
                {canManage && <DeleteDialog iconOnly={false} action={deleteCustomer} id={c.id} title="Müşteriyi sil" text={`${c.fullName} kaydı, hazırladığınız teklifler ve ölçülerle birlikte silinir. Bu işlem geri alınamaz.`} />}
              </div>
            )}
          </div>
        </div>
        <div className="space-y-2 text-right">
          <form action={setCustomerStage} className="flex flex-wrap justify-end gap-1">
            <input type="hidden" name="id" value={c.id} />
            {(Object.keys(STAGES) as (keyof typeof STAGES)[]).map((k) => (
              <button key={k} name="stage" value={k} className={`rounded-full px-2.5 py-1 text-xs font-semibold ${c.stage === k ? "brand-gradient text-white" : "bg-stone-100 text-stone-600 hover:bg-powder-50"}`}>{STAGES[k]}</button>
            ))}
          </form>
          {canManage ? (
            <form action={assignCustomer} className="flex items-center justify-end gap-2 text-sm">
              <input type="hidden" name="id" value={c.id} />
              <label htmlFor="rep" className="text-muted">Satış temsilcisi</label>
              <select id="rep" name="userId" defaultValue={c.assignedUserId ?? ""} className="h-9 rounded-full border border-line bg-white px-3 text-sm">
                <option value="">Atanmamış</option>
                {members.map((m) => <option key={m.id} value={m.id}>{m.firstName} {m.lastName}</option>)}
              </select>
              <button className="rounded-full bg-powder-50 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-powder">Ata</button>
            </form>
          ) : (
            <p className="text-sm text-muted">Satış temsilcisi: {rep ? `${rep.firstName} ${rep.lastName}` : "Atanmamış"}</p>
          )}
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_480px]">
        <div className="space-y-5">
          <Card>
            <CardHeader title={`Teklifler (${quotes.length})`} icon="FileText" />
            {groups.length === 0 ? (
              <EmptyState icon="FileText" title="Henüz teklif hazırlanmadı" text="Teklif formundan kalem kalem teklif hazırlayın. Aynı teklife farklı paketlerle alternatif ekleyebilir, müşterinin isteğine göre revize edebilirsiniz." />
            ) : (
              <div className="space-y-4 px-5 pb-5">
                {groups.map((g) => (
                  <div key={g.number} className="rounded-2xl ring-1 ring-line">
                    <p className="border-b border-line px-4 py-2 text-xs font-semibold tracking-wide text-muted uppercase">Teklif #{g.number}</p>
                    <ul className="divide-y divide-line">
                      {g.list.map((q) => {
                        const text = fillTemplate(tpl, { musteri: c.fullName, isletme: ctx.business.displayName, teklif: `"${q.title}" (${formatTRY(q.total)})` });
                        return (
                          <li key={q.id} className={cn("flex flex-wrap items-center gap-3 px-4 py-3", q.status === "revised" && "opacity-60")}>
                            <span className="grid size-9 place-items-center rounded-xl bg-powder-50 font-display font-bold text-plum">{q.variant}</span>
                            <div className="min-w-0 flex-1 max-sm:basis-[calc(100%-3rem)]">
                              <p className="font-semibold">{q.title} <span className="text-xs font-normal text-muted">Rev. {q.revision}</span></p>
                              <p className="text-xs text-muted">{q.items.length} kalem · {formatDate(q.createdAt, { day: "numeric", month: "short" })}{q.validUntil ? ` · ${formatDate(q.validUntil, { day: "numeric", month: "short" })} tarihine kadar geçerli` : ""}</p>
                            </div>
                            <Badge tone={QUOTE_TONE[q.status as keyof typeof QUOTE_TONE] ?? "neutral"}>{QUOTE_STATUS[q.status as keyof typeof QUOTE_STATUS] ?? q.status}</Badge>
                            <span className="w-28 text-right font-semibold">{formatTRY(q.total)}</span>
                            <div className="flex w-full flex-wrap justify-end gap-1.5">
                              <Link href={`/isletme/musteriler/${c.id}/teklif/${q.id}`} className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold ring-1 ring-line hover:bg-powder-50">Görüntüle / yazdır</Link>
                              <a href={waLink(c.phone, text)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-success hover:bg-green-100">WhatsApp</a>
                              {canQuote && q.status !== "revised" && (
                                <>
                                  <Link href={`?kaynak=${q.id}&mod=rev#teklif`} className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold ring-1 ring-line hover:bg-powder-50">Revize et</Link>
                                  <Link href={`?kaynak=${q.id}&mod=alt#teklif`} className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold ring-1 ring-line hover:bg-powder-50">Alternatif ekle</Link>
                                  <form action={setQuoteStatus} className="flex gap-1.5">
                                    <input type="hidden" name="id" value={q.id} />
                                    {q.status === "draft" && <button name="status" value="sent" className="rounded-full bg-powder-50 px-2.5 py-1 text-xs font-semibold text-brand hover:bg-powder">Gönderildi işaretle</button>}
                                    {(q.status === "draft" || q.status === "sent") && <button name="status" value="accepted" className="rounded-full brand-gradient px-2.5 py-1 text-xs font-semibold text-white">Kabul edildi</button>}
                                    {(q.status === "draft" || q.status === "sent") && <button name="status" value="rejected" className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-700 hover:bg-red-50 hover:text-red-700">Reddedildi</button>}
                                  </form>
                                </>
                              )}
                            </div>
                            {converted.has(q.id) ? (
                              <Link href={`/isletme/rezervasyonlar/${converted.get(q.id)}`} className="inline-flex w-full items-center justify-end gap-1 text-xs font-semibold text-success"><Icon name="CheckCircle2" className="size-3.5" />Rezervasyona çevrildi, aç</Link>
                            ) : canQuote && q.status !== "revised" && q.status !== "rejected" ? (
                              <details className="w-full" open={q.status === "accepted"}>
                                <summary className="ml-auto flex w-fit cursor-pointer list-none items-center gap-1 rounded-full bg-powder-50 px-3 py-1 text-xs font-semibold text-brand hover:bg-powder"><Icon name="CalendarPlus" className="size-3.5" />Rezervasyona çevir</summary>
                                <ActionForm action={convertQuoteToReservation} keepValues className="mt-3 grid grid-cols-2 items-end gap-3 rounded-2xl bg-ivory p-4 md:grid-cols-3">
                                  <input type="hidden" name="id" value={q.id} />
                                  <Field label="Tarih" name="date"><Input name="date" id={`d-${q.id}`} type="date" required defaultValue={q.eventDate ?? eventDay} /></Field>
                                  <Field label="Başlangıç" name="start"><Input name="start" id={`s-${q.id}`} type="time" required defaultValue={session.start} /></Field>
                                  <Field label="Bitiş" name="end"><Input name="end" id={`e-${q.id}`} type="time" required defaultValue={session.end} /></Field>
                                  <Field label={prof.resourceLabel} name="resourceId"><Select name="resourceId" id={`r-${q.id}`} defaultValue=""><option value="">Seçilmedi</option>{resources.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</Select></Field>
                                  <Field label="Durum" name="status"><Select name="status" id={`t-${q.id}`} defaultValue="confirmed"><option value="confirmed">Kesinleşti</option><option value="pending">Opsiyon</option></Select></Field>
                                  <SubmitButton className="col-span-2 md:col-span-1">Rezervasyon oluştur</SubmitButton>
                                  <div className="col-span-2 md:col-span-3"><FormAlert /></div>
                                </ActionForm>
                              </details>
                            ) : null}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </Card>
          {showMeasures && ctx.role !== "accountant" && (
            <Card id="olcu">
              <CardHeader title="Ölçü kartı" icon="Shirt" />
              <ActionForm action={saveMeasurements} keepValues className="grid grid-cols-2 gap-3 px-5 pb-5 sm:grid-cols-4">
                <input type="hidden" name="customerId" value={c.id} />
                {MEASURES.map((m) => <Field key={m.key} label={m.label} name={m.key}><Input name={m.key} maxLength={20} defaultValue={measure?.data[m.key] ?? ""} /></Field>)}
                <Field label="Ölçü tarihi" name="takenOn" className="col-span-2"><Input name="takenOn" type="date" defaultValue={measure?.takenOn ?? ""} /></Field>
                <Field label="Not" name="not" className="col-span-2"><Input name="not" maxLength={1000} defaultValue={measure?.data.not ?? ""} placeholder="Omuz düşük, sırt dekolteli istiyor" /></Field>
                <div className="col-span-2 space-y-3 sm:col-span-4"><FormAlert /><SubmitButton size="sm" variant="outline">Ölçüleri kaydet</SubmitButton></div>
              </ActionForm>
            </Card>
          )}
          <Card>
            <CardHeader title={`Rezervasyonlar (${reservations.length})`} icon="CalendarCheck" action={{ label: "Takvime git", href: "/isletme/takvim" }} />
            {reservations.length === 0 ? (
              <EmptyState compact icon="CalendarX" title="Rezervasyon yok" text="Teklifin altındaki 'Rezervasyona çevir' ile tarih ve tutar kendiliğinden aktarılır." />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3 text-sm">
                {reservations.map((r) => (
                  <li key={r.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5">
                    <span className="w-28 shrink-0 text-muted">{formatDate(r.startsAt, { day: "numeric", month: "short", year: "numeric" })}</span>
                    <Link href={`/isletme/rezervasyonlar/${r.id}`} className="font-medium hover:text-brand">{r.title}</Link>
                    <Badge tone={STATUS_TONES[r.status as ReservationStatus] ?? "neutral"}>{STATUS_LABELS[r.status as ReservationStatus] ?? r.status}</Badge>
                    <span className="ml-auto font-semibold">{formatTRY(r.totalAmount)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        {canQuote && (
          <Card id="teklif">
            <CardHeader title={mode === "rev" ? `Revizyon · ${from!.title}` : mode === "alt" ? `Alternatif · Teklif #${from!.number}` : "Yeni teklif hazırla"} icon="PenLine" />
            <ActionForm key={`${quotes.length}-${kaynak ?? ""}-${mode}`} action={saveQuote} className="space-y-3 px-5 pb-5">
              <FormAlert />
              <input type="hidden" name="customerId" value={c.id} />
              <input type="hidden" name="mode" value={mode} />
              {from && <input type="hidden" name="fromId" value={from.id} />}
              {mode !== "new" && <p className="rounded-xl bg-powder-50 px-3 py-2 text-xs">{mode === "rev" ? "Kalemleri değiştirip kaydedin; önceki sürüm 'Revize edildi' olarak saklanır." : "Aynı teklif numarasıyla farklı bir paket seçeneği hazırlanır; müşteri biri kabul edince diğerleri kapanır."} <Link href="?" className="font-semibold text-brand">Vazgeç</Link></p>}
              <Field label="Teklif başlığı" name="title"><Input name="title" defaultValue={mode === "alt" ? "" : (from?.title ?? "")} placeholder={mode === "alt" ? "Örn. Premium paket" : qf.bid.title} required /></Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label={dateLabel} name="eventDate" className="flex min-w-0 flex-col justify-end"><Input name="eventDate" type="date" defaultValue={from?.eventDate ?? eventDay} /></Field>
                {qf.people && <Field label={qf.people.label} name="guestCount" className="flex min-w-0 flex-col justify-end"><Input name="guestCount" type="number" min={0} placeholder={qf.people.placeholder} defaultValue={from ? (from.guestCount ?? "") : (qf.people.initial ?? "")} /></Field>}
                <Field label="Teklif geçerliliği" name="validUntil" className="flex min-w-0 flex-col justify-end"><Input name="validUntil" type="date" defaultValue={from?.validUntil ?? ""} /></Field>
                {/* Gidiş / giriş günü yukarıdaki tarih alanıyla aynı; ikinci kez sorulmaz */}
                <QuoteFieldInputs fields={qf.bid.fields.filter((f) => f.key !== "gidis")} prefix="b_" values={readDetailsOf(from?.details).values} />
              </div>
              <QuoteLines initial={from?.items.map((it) => ({ description: it.description, quantity: String(it.quantity).replace(".", ","), price: tl(it.unitPrice) }))} initialDiscount={from?.discount ? tl(from.discount) : ""} examples={qf.bid.lines} quantityLabel={qf.bid.quantityLabel} />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2"><QuoteFieldInputs fields={bidFields(qf).slice(qf.bid.fields.length)} prefix="b_" values={readDetailsOf(from?.details).values} /></div>
              <Field label="Notlar ve koşullar" name="notes"><Textarea name="notes" rows={3} defaultValue={from?.notes ?? ""} placeholder={qf.bid.terms} /></Field>
              <SubmitButton>{mode === "rev" ? "Revizyonu kaydet" : mode === "alt" ? "Alternatifi kaydet" : "Teklifi kaydet"}</SubmitButton>
            </ActionForm>
          </Card>
        )}
      </div>
    </div>
  );
}
