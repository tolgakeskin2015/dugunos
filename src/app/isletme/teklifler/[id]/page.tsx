import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { MessageThread } from "@/components/quotes/thread";
import { formatDate } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { BID_STATUS } from "@/lib/quotes";
import { declineTender, submitBid } from "@/server/actions/quotes";
import { requireBusiness } from "@/server/authz";
import { conversationBlock, getBusinessTender, getThread, markRead } from "@/server/queries/quotes";
import { TemplatePicker } from "@/components/quotes/template-picker";
import { REJECT_REASONS, fillTemplate, type RejectReason } from "@/lib/deals";
import { draftBid } from "@/lib/bid-draft";
import { and } from "drizzle-orm";

export const metadata = { title: "Teklif talebi" };

const toTL = (k: number) => (k / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2 });

export default async function TenderDetail({ params }: { params: Promise<{ id: string }> }) {
  const ctx = await requireBusiness();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/.test(id)) notFound();
  const t = await getBusinessTender(ctx.businessId, id);
  if (!t) notFound();
  if (!t.t.viewedAt) await db.update(s.tenders).set({ viewedAt: new Date() }).where(eq(s.tenders.id, t.t.id));
  const thread = await getThread(t.r.id, ctx.businessId);
  const block = await conversationBlock(t.r.coupleId, ctx.businessId);
  await markRead(thread.conversationId, ctx.viewer.id);
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const open = t.r.status === "open" && t.t.status !== "declined" && (!t.bid || ["draft", "submitted", "withdrawn"].includes(t.bid.status));
  const rawTemplates = await db.select().from(s.businessReplyTemplates).where(eq(s.businessReplyTemplates.businessId, ctx.businessId)).orderBy(s.businessReplyTemplates.title);
  const templates = rawTemplates.map((x) => ({
    id: x.id,
    title: x.title,
    body: fillTemplate(x.body, { cift: t.couple, tarih: t.r.eventDate ? formatDate(t.r.eventDate) : null, misafir: t.r.guestCount, firma: ctx.business.displayName }),
  }));
  const [booked] = t.bid?.status === "accepted" ? await db.select({ id: s.reservations.id }).from(s.reservations).where(and(eq(s.reservations.bidId, t.bid.id), eq(s.reservations.businessId, ctx.businessId))).limit(1) : [];
  const reservationHref = booked ? `/isletme/rezervasyonlar/${booked.id}` : "/isletme/takvim#bekleyen";
  const lines = t.items.map((i) => `${i.description} | ${toTL(i.amount)}`).join("\n");
  // Akıllı taslak: henüz teklif yoksa, işletmenin kendi hizmet fiyatlarından doldurulur (ücretsiz, kural tabanlı)
  const draft = !t.bid && open
    ? draftBid({
        services: await db
          .select({ name: s.services.name, pricingModel: s.services.pricingModel, basePrice: s.services.basePrice, minGuests: s.services.minGuests, maxGuests: s.services.maxGuests, categoryId: s.services.categoryId })
          .from(s.services)
          .where(and(eq(s.services.businessId, ctx.businessId), eq(s.services.status, "active"))),
        categoryId: t.categoryId,
        guestCount: t.r.guestCount,
        couple: t.couple,
        business: ctx.business.displayName,
        eventDate: t.r.eventDate ? formatDate(t.r.eventDate) : null,
        startingPrice: { amount: ctx.business.priceFrom, unit: ctx.business.priceUnit },
      })
    : null;

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <Link href="/isletme/teklifler" className="text-sm text-muted hover:text-brand">← Teklif talepleri</Link>
      <Card className="flex flex-wrap items-start justify-between gap-4 p-5">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-semibold text-plum">{t.category} talebi</h1>
          <p className="text-sm text-muted">
            {t.couple} · {t.district ? `${t.district}, ` : ""}{t.city} · {t.r.eventDate ? formatDate(t.r.eventDate) : "Tarih belirsiz"}{t.r.dateFlex === "flexible" ? " (esnek)" : ""}
            {t.r.guestCount ? ` · ${t.r.guestCount} kişi` : ""}{t.r.totalBudget ? ` · Bütçe ${formatTRY(t.r.totalBudget)}` : ""}
          </p>
          {t.r.notes && <p className="max-w-3xl whitespace-pre-line pt-1 text-sm">{t.r.notes}</p>}
        </div>
        <div className="flex flex-col items-end gap-1 text-xs text-muted">
          {t.bid && <Badge tone={BID_STATUS[t.bid.status]?.tone ?? "neutral"}>{BID_STATUS[t.bid.status]?.label}</Badge>}
          {t.r.status === "open" && t.r.closesAt && <span>Son teklif günü {formatDate(t.r.closesAt)}</span>}
          {t.r.status !== "open" && <span>Talep kapandı</span>}
        </div>
      </Card>

      {t.bid?.status === "rejected" && t.bid.rejectReason && (
        <Card className="border-amber-200 bg-amber-50/60 p-5 text-sm">
          <p className="font-semibold text-amber-900">Çift bu teklifi tercih etmedi</p>
          <p className="mt-1">Belirtilen neden: <strong>{REJECT_REASONS[t.bid.rejectReason as RejectReason] ?? "—"}</strong>{t.bid.rejectNote ? ` · “${t.bid.rejectNote}”` : ""}</p>
          <p className="mt-1 text-muted">Bu bilgi yalnızca size gösterilir ve tekliflerinizi geliştirmeniz için paylaşılır.</p>
        </Card>
      )}
      {t.contact && (
        <Card className="bg-green-50/50 p-5 text-sm">
          <p className="font-semibold text-success">Teklifiniz kabul edildi 🎉</p>
          <p className="mt-1">Çiftin iletişim bilgisi: <strong>{t.contact.first} {t.contact.last}</strong> · <a className="text-brand underline" href={`mailto:${t.contact.email}`}>{t.contact.email}</a></p>
          <p className="mt-1 text-muted">Rezervasyon taslağı takviminize eklendi. <Link href={reservationHref} className="font-semibold text-brand underline">Rezervasyonu açıp</Link> tarihi kontrol edin ve onaylayın.</p>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader title={t.bid?.status === "submitted" ? "Teklifinizi güncelleyin" : "Teklif verin"} icon="Gavel" />
          {open && canManage ? (
            <div className="space-y-4 px-5 pb-5">
              {!t.bid && (
                <p className={`rounded-xl px-3 py-2 text-xs ${draft ? "bg-powder-50 text-ink" : "bg-ivory text-muted"}`}>
                  {draft ? (
                    <><strong>Akıllı taslak hazır:</strong> {draft.used.join(", ")} fiyatınızdan ve talebin kişi sayısından dolduruldu. Göndermeden önce kalemleri ve mesajı kontrol edin.</>
                  ) : (
                    <>Firma ayarlarınıza başlayan fiyatınızı girerseniz, gelen her talep için teklif taslağı kendiliğinden hazırlanır. <Link href="/isletme/ayarlar" className="text-brand underline">Firma ayarları</Link></>
                  )}
                </p>
              )}
              <ActionForm action={submitBid} className="space-y-3">
                <input type="hidden" name="tenderId" value={t.t.id} />
                <Field label="Kalemler (her satıra: açıklama | tutar)" name="lines" hint="Ör. Salon kirası | 120.000 — Boş bırakırsanız yalnızca toplam tutar gösterilir.">
                  <Textarea name="lines" rows={5} defaultValue={lines || draft?.lines || ""} placeholder={"Salon kirası | 120.000\nYemek (kişi başı 900 ₺ × 300) | 270.000"} />
                </Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Toplam (₺)" name="total" hint="Kalem varsa boş bırakın"><Input name="total" inputMode="numeric" defaultValue={t.bid && !t.items.length ? toTL(t.bid.totalAmount) : ""} /></Field>
                  <Field label="Geçerlilik (gün)" name="validDays"><Input name="validDays" type="number" min={1} max={90} defaultValue={14} required /></Field>
                </div>
                <TemplatePicker templates={templates} target="message" />
                <Field label="Çifte mesajınız" name="message"><Textarea name="message" rows={3} minLength={10} maxLength={4000} required defaultValue={t.bid?.message ?? draft?.message ?? ""} /></Field>
                <Field label="Kapora ve iptal koşulları" name="cancellationTerms"><Textarea name="cancellationTerms" rows={2} maxLength={2000} defaultValue={t.bid?.cancellationTerms ?? ""} /></Field>
                <div className="flex items-center gap-3"><SubmitButton pendingText="Gönderiliyor…">{t.bid?.status === "submitted" ? "Teklifi güncelle" : "Teklifi gönder"}</SubmitButton><FormAlert /></div>
              </ActionForm>
              {!t.bid && (
                <details className="rounded-xl border border-line p-3 text-sm">
                  <summary className="cursor-pointer text-muted">Bu tarihte müsait değilim / ilgilenmiyorum</summary>
                  <ActionForm action={declineTender} className="mt-2 flex flex-wrap items-center gap-2">
                    <input type="hidden" name="tenderId" value={t.t.id} />
                    <Input name="reason" placeholder="Neden (yalnızca siz görürsünüz)" className="h-9 min-w-0 flex-1 text-xs" maxLength={500} aria-label="Neden" />
                    <SubmitButton size="sm" variant="outline">Reddet</SubmitButton>
                    <div className="basis-full"><FormAlert /></div>
                  </ActionForm>
                </details>
              )}
            </div>
          ) : (
            <div className="space-y-2 px-5 pb-5 text-sm">
              {t.bid ? (
                <>
                  <p className="font-display text-3xl font-semibold text-plum">{formatTRY(t.bid.totalAmount)}</p>
                  {t.items.map((i) => <p key={i.id} className="flex justify-between"><span>{i.description}</span><span>{formatTRY(i.amount)}</span></p>)}
                  {t.bid.message && <p className="whitespace-pre-line rounded-xl bg-ivory p-3">{t.bid.message}</p>}
                </>
              ) : (
                <p className="text-muted">{t.t.status === "declined" ? "Bu talebi reddettiniz." : !canManage ? "Teklifi işletme sahibi veya yöneticisi verebilir." : "Talep artık teklife açık değil."}</p>
              )}
            </div>
          )}
        </Card>
        <Card className="p-5">
          <h2 className="mb-3 font-semibold">{t.couple} ile yazışma</h2>
          <MessageThread messages={thread.messages} block={block} viewerSide="business" viewerId={ctx.viewer.id} requestId={t.r.id} businessId={ctx.businessId} businessName={ctx.business.displayName} canSend={t.t.status !== "declined"} contactOpen={t.bid?.status === "accepted"} templates={templates} />
        </Card>
      </div>
    </div>
  );
}
