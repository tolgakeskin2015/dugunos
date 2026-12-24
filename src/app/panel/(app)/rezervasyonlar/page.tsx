import Link from "next/link";
import { and, desc, eq, inArray, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { InvitingFirms } from "@/components/couple/inviting-firms";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FieldError, FormAlert, FormIncomplete, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { StarInput, Stars } from "@/components/reviews/review-ui";
import { formatDate } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { CRITERIA_KEYS, REVIEW_CRITERIA_LABELS, REVIEW_MIN_BODY, reservationReviewEligibility } from "@/lib/reviews";
import { respondReservationInvite, submitReview } from "@/server/actions/reviews";
import { requireCouple } from "@/server/authz";
import { ReservationHistory } from "@/components/reservations/history";
import { STATUS_TONES, allowedTransitions, displayStage, type ReservationStatus } from "@/lib/reservation-flow";
import { coupleReservationAction } from "@/server/actions/reservations";
import { getReservationEvents } from "@/server/reservations";

export const metadata = { title: "Rezervasyonlarım" };

const REVIEW_STATUS: Record<string, string> = { pending: "Denetimde", published: "Yayında", rejected: "Yayınlanmadı", hidden: "Yayından kaldırıldı" };

export default async function ReservationsPage() {
  const ctx = await requireCouple("reservations");
  const [me] = await db.select({ email: s.users.email }).from(s.users).where(eq(s.users.id, ctx.viewer.id));
  const [invites, rows] = await Promise.all([
    db
      .select({ r: s.reservations, business: s.businesses.displayName, slug: s.businesses.slug })
      .from(s.reservations)
      .innerJoin(s.businesses, eq(s.businesses.id, s.reservations.businessId))
      .where(and(isNull(s.reservations.coupleId), eq(s.reservations.inviteEmail, (me?.email ?? "").toLowerCase()), sql`${s.reservations.status} <> 'cancelled'`)),
    db
      .select({ r: s.reservations, business: s.businesses.displayName, slug: s.businesses.slug, businessStatus: s.businesses.status })
      .from(s.reservations)
      .innerJoin(s.businesses, eq(s.businesses.id, s.reservations.businessId))
      .where(eq(s.reservations.coupleId, ctx.coupleId))
      .orderBy(desc(s.reservations.startsAt)),
  ]);
  const reviews = rows.length ? await db.select().from(s.reviews).where(inArray(s.reviews.reservationId, rows.map((x) => x.r.id))) : [];
  const byRes = new Map(reviews.map((r) => [r.reservationId, r]));
  const history = new Map(await Promise.all(rows.map(async (x) => [x.r.id, await getReservationEvents(x.r.id)] as const)));
  const canEdit = ctx.canEdit || ctx.role === "partner";

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Rezervasyonlarım</h1>
        <p className="text-muted">Kabul ettiğiniz teklifler ve işletmelerin sizin için açtığı rezervasyonlar burada görünür. Teklif kabulü kesin rezervasyon değildir: önce firma onaylar, gerekiyorsa kapora istenir, ardından rezervasyon kesinleşir.</p>
      </div>

      <InvitingFirms coupleId={ctx.coupleId} />

      {invites.length > 0 && (
        <Card className="space-y-3 p-5">
          <h2 className="font-semibold text-plum">Onayınızı bekleyen rezervasyonlar</h2>
          {invites.map(({ r, business }) => (
            <div key={r.id} className="flex flex-col gap-3 rounded-xl border border-line p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm">
                <p className="font-semibold">{business} · {r.title}</p>
                <p className="text-muted">{formatDate(r.startsAt)}{r.totalAmount ? ` · ${formatTRY(r.totalAmount)}` : ""}</p>
              </div>
              {canEdit && (
                <div className="flex flex-wrap items-start gap-2 sm:justify-end">
                  <ActionForm action={respondReservationInvite} className="space-y-2">
                    <input type="hidden" name="id" value={r.id} />
                    <input type="hidden" name="decision" value="accept" />
                    <SubmitButton size="sm">Benim rezervasyonum, onayla</SubmitButton>
                    <FormAlert />
                  </ActionForm>
                  <ActionForm action={respondReservationInvite} className="space-y-2">
                    <input type="hidden" name="id" value={r.id} />
                    <input type="hidden" name="decision" value="decline" />
                    <SubmitButton size="sm" variant="outline">Tanımıyorum</SubmitButton>
                    <FormAlert />
                  </ActionForm>
                </div>
              )}
            </div>
          ))}
        </Card>
      )}

      {rows.length === 0 ? (
        <EmptyState icon="CalendarCheck" title="Henüz rezervasyonunuz yok" text="Hizmet aldığınız işletme, rezervasyonu DüğünOS hesabınıza eklemek için e-posta adresinize davet gönderebilir." action={<Link href="/kategoriler" className="text-sm font-semibold text-brand">İşletmeleri keşfet</Link>} />
      ) : (
        <div className="space-y-4">
          {rows.map(({ r, business, slug, businessStatus }) => {
            const rv = byRes.get(r.id);
            const el = reservationReviewEligibility({ ...r, businessStatus }, { coupleId: ctx.coupleId, role: ctx.role });
            return (
              <Card key={r.id} className="space-y-3 p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <Link href={`/firma/${slug}`} className="font-semibold hover:text-brand">{business}</Link>
                    <p className="text-sm text-muted">{r.title} · {formatDate(r.startsAt)}{r.guestCount ? ` · ${r.guestCount} kişi` : ""}{r.totalAmount ? ` · ${formatTRY(r.totalAmount)}` : ""}</p>
                  </div>
                  <div className="sm:text-right">
                    <Badge tone={STATUS_TONES[r.status as ReservationStatus] ?? "neutral"}>{displayStage(r.status as ReservationStatus, Boolean(rv))}</Badge>
                    <p className="mt-1 text-xs text-muted">No: {r.code}</p>
                  </div>
                </div>
                {r.status === "awaiting_deposit" && (
                  <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">
                    Firma tarihi sizin için ayırdı{r.depositAmount ? ` ve ${formatTRY(r.depositAmount)} kapora istedi` : " ve kapora bekliyor"}. Ödemeyi firmayla doğrudan yapın; DüğünOS üzerinden ödeme alınmaz. Kapora ulaşınca firma rezervasyonu kesinleştirir.
                  </p>
                )}
                <details className="rounded-xl border border-line p-3">
                  <summary className="cursor-pointer text-sm font-semibold text-brand">İşlem geçmişi</summary>
                  <div className="mt-3"><ReservationHistory events={history.get(r.id) ?? []} /></div>
                </details>
                {canEdit && allowedTransitions("couple", r.status as ReservationStatus).length > 0 && (
                  <details className="rounded-xl border border-line p-3">
                    <summary className="cursor-pointer text-sm font-semibold text-muted">İptal veya sorun bildir</summary>
                    <div className="mt-3 grid gap-3 sm:grid-cols-2">
                      {allowedTransitions("couple", r.status as ReservationStatus).map((to) => (
                        <ActionForm key={to} action={coupleReservationAction} className="space-y-2">
                          <input type="hidden" name="id" value={r.id} />
                          <input type="hidden" name="status" value={to} />
                          <Field label={to === "cancelled" ? "İptal nedeni" : "Sorunu anlatın (DüğünOS ekibi inceler)"} name="note">
                            <Textarea name="note" rows={2} required minLength={to === "cancelled" ? 3 : 10} maxLength={1000} />
                          </Field>
                          <FormAlert />
                          <SubmitButton size="sm" variant="outline">{to === "cancelled" ? "Rezervasyonu iptal et" : "Anlaşmazlık bildir"}</SubmitButton>
                        </ActionForm>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-muted">Kapora iadesi ve iptal koşulları firmayla yaptığınız sözleşmeye bağlıdır.</p>
                  </details>
                )}
                {rv && (
                  <div className="flex flex-wrap items-center gap-2 rounded-xl bg-powder-50 p-3 text-sm">
                    <Stars value={rv.rating} /> <span className="font-medium">Değerlendirmeniz: {REVIEW_STATUS[rv.status] ?? rv.status}</span>
                    {rv.moderationNote && rv.status !== "published" && <span className="text-muted">— {rv.moderationNote}</span>}
                  </div>
                )}
                {el.ok && (!rv || rv.status !== "published") ? (
                  <details className="rounded-xl border border-line p-4" open={!rv}>
                    <summary className="cursor-pointer text-sm font-semibold text-brand">{rv ? "Değerlendirmeyi düzenle" : "Bu hizmeti değerlendirin"}</summary>
                    <ActionForm action={submitReview} className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <input type="hidden" name="reservationId" value={r.id} />
                      <div className="sm:col-span-2"><StarInput name="rating" label="Genel puanınız" defaultValue={rv?.rating} /></div>
                      {CRITERIA_KEYS.map((k) => <StarInput key={k} name={k} label={REVIEW_CRITERIA_LABELS[k]} defaultValue={rv?.criteria?.[k]} />)}
                      <fieldset className="space-y-1">
                        <legend className="text-sm font-medium">Bu işletmeyi tavsiye eder misiniz?</legend>
                        <div className="flex gap-3 text-sm">
                          <label className="flex items-center gap-1.5"><input type="radio" name="recommend" value="yes" required defaultChecked={rv?.recommend === true} className="accent-brand" /> Evet</label>
                          <label className="flex items-center gap-1.5"><input type="radio" name="recommend" value="no" defaultChecked={rv?.recommend === false} className="accent-brand" /> Hayır</label>
                        </div>
                        <FieldError name="recommend" />
                      </fieldset>
                      <Field label="Başlık (isteğe bağlı)" name="title" className="sm:col-span-2"><Input name="title" maxLength={120} defaultValue={rv?.title ?? ""} /></Field>
                      <Field label="Deneyiminiz" name="body" className="sm:col-span-2" hint={`En az ${REVIEW_MIN_BODY} karakter. Telefon, adres veya başkalarına ait kişisel bilgi yazmayın.`}>
                        <Textarea name="body" rows={5} minLength={REVIEW_MIN_BODY} maxLength={3000} required defaultValue={rv?.body ?? ""} />
                      </Field>
                      <p className="text-xs text-muted sm:col-span-2">Değerlendirmeniz DüğünOS ekibinin denetiminden sonra adınız ve soyadınızın baş harfiyle (ör. Elif Y.) yayınlanır. İşletme yorumunuzu silemez veya değiştiremez, yalnızca yanıt verebilir. <Link href="/yasal/kullanim-kosullari#6-degerlendirme-kurallari" className="underline">Değerlendirme kuralları</Link></p>
                      <div className="flex items-center gap-3 sm:col-span-2"><SubmitButton>Gönder</SubmitButton><FormAlert /><FormIncomplete>Değerlendirmeniz gönderilmedi.</FormIncomplete></div>
                    </ActionForm>
                  </details>
                ) : !rv && r.status !== "cancelled" ? (
                  <p className="text-xs text-muted">{el.ok ? "" : el.reason}</p>
                ) : null}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
