import Link from "next/link";
import { and, desc, eq, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, FormAlert, Input } from "@/components/ui/form";
import { Stars } from "@/components/reviews/review-ui";
import { formatDate } from "@/lib/dates";
import { CRITERIA_KEYS, REPORT_REASONS, REVIEW_CRITERIA_LABELS, maskAuthor } from "@/lib/reviews";
import { moderateReview, resolveReviewReport } from "@/server/actions/reviews";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "Yorum Denetimi" };
const RES_STATUS: Record<string, string> = { pending: "opsiyon", confirmed: "kesin", completed: "tamamlandı", cancelled: "iptal" };

const TABS = [
  { key: "pending", label: "Denetim bekleyen" },
  { key: "itiraz", label: "İtirazlar" },
  { key: "published", label: "Yayında" },
  { key: "rejected", label: "Reddedilen" },
  { key: "hidden", label: "Gizlenen" },
] as const;

function DecisionButtons({ id, current }: { id: string; current: string }) {
  return (
    <ActionForm action={moderateReview} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <Input name="note" placeholder="Gerekçe (ret/gizlemede zorunlu, çifte iletilir)" className="h-9 min-w-0 flex-1 text-xs" maxLength={1000} aria-label="Gerekçe" />
      {current !== "published" && <button name="decision" value="publish" className="rounded-full bg-success px-3 py-1.5 text-xs font-semibold text-white">Yayınla</button>}
      {current === "pending" && <button name="decision" value="reject" className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-700">Reddet</button>}
      {current === "published" && <button name="decision" value="hide" className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">Yayından kaldır</button>}
      <div className="basis-full"><FormAlert /></div>
    </ActionForm>
  );
}

export default async function ReviewModeration({ searchParams }: { searchParams: Promise<{ durum?: string }> }) {
  await requireAdmin("admin.reviews.moderate");
  const { durum } = await searchParams;
  const tab = TABS.find((t) => t.key === durum)?.key ?? "pending";
  const counts = await db.execute<{ status: string; n: number }>(sql`select status, count(*)::int n from reviews group by 1 union all select 'itiraz', count(*)::int from review_reports where status = 'open'`);
  const cnt = new Map([...counts].map((c) => [c.status, Number(c.n)]));
  const reporter = alias(s.businesses, "reporter_business");

  const reviewRows =
    tab === "itiraz"
      ? []
      : await db
          .select({ r: s.reviews, business: s.businesses.displayName, slug: s.businesses.slug, first: s.userProfiles.firstName, last: s.userProfiles.lastName, res: s.reservations })
          .from(s.reviews)
          .innerJoin(s.businesses, eq(s.businesses.id, s.reviews.businessId))
          .leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.reviews.authorUserId))
          .leftJoin(s.reservations, eq(s.reservations.id, s.reviews.reservationId))
          .where(eq(s.reviews.status, tab))
          .orderBy(tab === "pending" ? s.reviews.updatedAt : desc(s.reviews.updatedAt))
          .limit(100);
  const reportRows =
    tab === "itiraz"
      ? await db
          .select({ rep: s.reviewReports, r: s.reviews, business: reporter.displayName })
          .from(s.reviewReports)
          .innerJoin(s.reviews, eq(s.reviews.id, s.reviewReports.reviewId))
          .leftJoin(reporter, eq(reporter.id, s.reviewReports.businessId))
          .where(and(eq(s.reviewReports.status, "open")))
          .orderBy(s.reviewReports.createdAt)
          .limit(100)
      : [];

  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Yorum Denetimi</h1>
        <p className="text-sm text-muted">Yalnızca tamamlanmış ve çiftin hesabından onaylanmış rezervasyonlar için yazılan değerlendirmeler buraya düşer. Kişisel veri, hakaret, reklam veya hizmetle ilgisiz içerik yayınlanmaz. Tüm kararlar denetim kaydına yazılır.</p>
      </div>
      <nav className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <Link key={t.key} href={`/yonetim/yorumlar?durum=${t.key}`} className={`rounded-full px-4 py-1.5 text-sm font-medium ${tab === t.key ? "brand-gradient text-white" : "bg-white ring-1 ring-line"}`}>
            {t.label} ({cnt.get(t.key) ?? 0})
          </Link>
        ))}
      </nav>

      {tab !== "itiraz" &&
        (reviewRows.length === 0 ? (
          <EmptyState icon="Star" title="Bu listede değerlendirme yok" />
        ) : (
          reviewRows.map(({ r, business, slug, first, last, res }) => (
            <Card key={r.id} className="space-y-3 p-5 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <Stars value={r.rating} />
                <Link href={`/firma/${slug}`} target="_blank" className="font-semibold hover:text-brand">{business}</Link>
                <span className="text-muted">· {maskAuthor(first, last)} · {formatDate(r.updatedAt)}</span>
                {r.flags.map((f) => <Badge key={f} tone="danger">{f}</Badge>)}
              </div>
              {res && (
                <p className="rounded-lg bg-stone-50 p-2 text-xs text-muted">
                  Doğrulama: “{res.title}” · hizmet {formatDate(res.startsAt)} · durum {RES_STATUS[res.status] ?? res.status} · çift onayı {res.confirmedByCoupleAt ? formatDate(res.confirmedByCoupleAt) : "yok"}
                </p>
              )}
              {r.title && <p className="font-semibold">{r.title}</p>}
              <p className="whitespace-pre-line leading-6">{r.body}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                {CRITERIA_KEYS.filter((k) => r.criteria?.[k]).map((k) => <li key={k}>{REVIEW_CRITERIA_LABELS[k]}: <strong className="text-ink">{r.criteria![k]}</strong></li>)}
                {r.recommend !== null && <li>{r.recommend ? "Tavsiye ediyor" : "Tavsiye etmiyor"}</li>}
              </ul>
              {r.moderationNote && <p className="text-xs text-muted">Not: {r.moderationNote}</p>}
              <DecisionButtons id={r.id} current={r.status} />
            </Card>
          ))
        ))}

      {tab === "itiraz" &&
        (reportRows.length === 0 ? (
          <EmptyState icon="Inbox" title="Açık itiraz yok" />
        ) : (
          reportRows.map(({ rep, r, business }) => (
            <Card key={rep.id} className="space-y-3 p-5 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="warning">{REPORT_REASONS[rep.reason as keyof typeof REPORT_REASONS] ?? rep.reason}</Badge>
                <span className="font-semibold">{business ?? "Kullanıcı"}</span>
                <span className="text-muted">· {formatDate(rep.createdAt)}</span>
              </div>
              <p className="rounded-lg bg-amber-50 p-3">{rep.details}</p>
              <div className="rounded-lg border border-line p-3">
                <Stars value={r.rating} /> {r.title && <strong className="ml-1">{r.title}</strong>}
                <p className="mt-1 whitespace-pre-line">{r.body}</p>
              </div>
              <ActionForm action={resolveReviewReport} className="flex flex-wrap items-center gap-2">
                <input type="hidden" name="id" value={rep.id} />
                <Input name="note" required minLength={5} placeholder="Karar gerekçesi (işletmeye iletilir)" className="h-9 min-w-0 flex-1 text-xs" aria-label="Karar gerekçesi" />
                <button name="decision" value="upheld" className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">Kabul et, yorumu kaldır</button>
                <button name="decision" value="dismissed" className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-700">Reddet, yayında kalsın</button>
                <div className="basis-full"><FormAlert /></div>
              </ActionForm>
            </Card>
          ))
        ))}
    </div>
  );
}
