import { and, count, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { ReviewItem, ReviewSummary } from "@/components/reviews/review-ui";
import { REPORT_REASONS } from "@/lib/reviews";
import { replyToReview, reportReview } from "@/server/actions/reviews";
import { requireBusiness } from "@/server/authz";
import { getReviewSummary, listPublishedReviews } from "@/server/queries/reviews";

export const metadata = { title: "Değerlendirmeler" };

const REPORT_STATUS: Record<string, string> = { open: "İtirazınız inceleniyor", upheld: "İtirazınız kabul edildi", dismissed: "İtirazınız reddedildi" };

export default async function BusinessReviews() {
  const ctx = await requireBusiness();
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const [summary, reviews, [pending]] = await Promise.all([
    getReviewSummary(ctx.businessId),
    listPublishedReviews(ctx.businessId, 100),
    db.select({ n: count() }).from(s.reviews).where(and(eq(s.reviews.businessId, ctx.businessId), eq(s.reviews.status, "pending"))),
  ]);
  const reports = reviews.length
    ? await db.select().from(s.reviewReports).where(and(eq(s.reviewReports.businessId, ctx.businessId), inArray(s.reviewReports.reviewId, reviews.map((r) => r.id))))
    : [];
  const reportBy = new Map(reports.map((r) => [r.reviewId, r]));

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Değerlendirmeler</h1>
        <p className="text-muted">
          Değerlendirmeleri yalnızca rezervasyonu tamamlanan ve bunu kendi DüğünOS hesabından onaylayan çiftler yazabilir. Rezervasyon &amp; Takvim ekranında müşterinizi &quot;Çifti DüğünOS hesabına bağla&quot; ile davet edin.
          Yorumlar yayından önce DüğünOS ekibince denetlenir; silemez veya değiştiremezsiniz, ancak yanıt verebilir ve haksız olduğunu düşündüğünüz yorumlara itiraz edebilirsiniz.
        </p>
        {pending.n > 0 && <p className="mt-2 text-sm font-medium text-amber-700">{pending.n} değerlendirme denetimde. Yayınlandığında size bildirim gelecek.</p>}
      </div>
      {summary ? <Card className="p-5"><ReviewSummary s={summary} /></Card> : null}
      {reviews.length === 0 ? (
        <EmptyState icon="Star" title="Henüz yayınlanmış değerlendirme yok" text="Hizmeti tamamladığınız çiftleri rezervasyonlarına bağladığınızda, değerlendirme yazabilecekler." />
      ) : (
        <Card className="divide-y divide-line px-5">
          {reviews.map((r) => {
            const rep = reportBy.get(r.id);
            return (
              <ReviewItem key={r.id} r={r}>
                {canManage && (
                  <div className="grid grid-cols-1 gap-3 pt-1 lg:grid-cols-2">
                    <details className="rounded-xl border border-line p-3" open={!r.businessReply}>
                      <summary className="cursor-pointer text-sm font-semibold text-brand">{r.businessReply ? "Yanıtı düzenle" : "Yanıt yaz"}</summary>
                      <ActionForm action={replyToReview} className="mt-2 space-y-2">
                        <input type="hidden" name="id" value={r.id} />
                        <Field label="Yanıtınız (herkese açık)" name="reply" hint="Boş bırakıp kaydederseniz yanıt kaldırılır."><Textarea name="reply" rows={3} maxLength={2000} defaultValue={r.businessReply ?? ""} /></Field>
                        <div className="flex items-center gap-2"><SubmitButton size="sm">Yayınla</SubmitButton><FormAlert /></div>
                      </ActionForm>
                    </details>
                    {rep ? (
                      <p className="rounded-xl bg-stone-50 p-3 text-sm text-muted">{REPORT_STATUS[rep.status] ?? rep.status}</p>
                    ) : (
                      <details className="rounded-xl border border-line p-3">
                        <summary className="cursor-pointer text-sm font-semibold text-muted">İtiraz et</summary>
                        <ActionForm action={reportReview} className="mt-2 space-y-2">
                          <input type="hidden" name="id" value={r.id} />
                          <Field label="Neden" name="reason"><Select name="reason">{Object.entries(REPORT_REASONS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                          <Field label="Açıklama (yalnızca yönetim görür)" name="details"><Textarea name="details" rows={3} minLength={10} maxLength={2000} required /></Field>
                          <div className="flex items-center gap-2"><SubmitButton size="sm" variant="outline">Gönder</SubmitButton><FormAlert /></div>
                        </ActionForm>
                      </details>
                    )}
                  </div>
                )}
              </ReviewItem>
            );
          })}
        </Card>
      )}
    </div>
  );
}
