import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { BID_STATUS } from "@/lib/quotes";
import { formOf, requestSummary } from "@/lib/quote-forms";
import { requireBusiness } from "@/server/authz";
import { FOLLOW_UP_DAYS, listBusinessTenders, listFollowUps } from "@/server/queries/quotes";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { rejectBreakdown } from "@/lib/deals";

export const metadata = { title: "Teklif Talepleri" };

const TABS = [
  { key: "yeni", label: "Yanıt bekleyen" },
  { key: "teklif", label: "Teklif verdiklerim" },
  { key: "kapanan", label: "Sonuçlanan" },
] as const;

export default async function TendersPage({ searchParams }: { searchParams: Promise<{ sekme?: string }> }) {
  const ctx = await requireBusiness();
  const { sekme } = await searchParams;
  const tab = TABS.find((t) => t.key === sekme)?.key ?? "yeni";
  const [all, followUps] = await Promise.all([listBusinessTenders(ctx.businessId), listFollowUps(ctx.businessId)]);
  const groups = {
    yeni: all.filter((t) => t.status === "invited" && t.requestStatus === "open"),
    teklif: all.filter((t) => t.status === "bid" && t.bidStatus === "submitted" && t.requestStatus === "open"),
    kapanan: all.filter((t) => !(t.status === "invited" && t.requestStatus === "open") && !(t.status === "bid" && t.bidStatus === "submitted" && t.requestStatus === "open")),
  };
  const list = groups[tab];
  const lost = tab === "kapanan" ? rejectBreakdown(await db.select({ rejectReason: s.bids.rejectReason }).from(s.bids).where(and(eq(s.bids.businessId, ctx.businessId), eq(s.bids.status, "rejected")))) : [];
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Teklif Talepleri</h1>
        <p className="text-muted">Hizmet bölgenizdeki çiftlerin size iletilen talepleri. Teklifiniz yalnızca çifte görünür; rakip işletmeler göremez. Çiftin iletişim bilgisi, teklifinizi kabul ettiğinde açılır.</p>
      </div>
      <nav className="flex flex-wrap gap-2">
        {TABS.map((t) => (
          <Link key={t.key} href={`/isletme/teklifler?sekme=${t.key}`} className={`rounded-full px-4 py-1.5 text-sm font-medium ${tab === t.key ? "brand-gradient text-white" : "bg-white ring-1 ring-line"}`}>{t.label} ({groups[t.key].length})</Link>
        ))}
      </nav>
      {tab !== "kapanan" && followUps.length > 0 && (
        <Card className="border-l-4 border-l-[#E9A23B] p-5">
          <h2 className="font-semibold text-ink">Takip bekleyen teklifler ({followUps.length})</h2>
          <p className="text-sm text-muted">
            Teklif göndereli {FOLLOW_UP_DAYS} günden fazla oldu, çift henüz yazmadı. Kısa ve nazik bir takip mesajı çoğu zaman kararı hızlandırır; mesaj ekranındaki &ldquo;Hazır yanıt&rdquo; ile tek tıkla ekleyebilirsiniz.
          </p>
          <ul className="mt-3 divide-y divide-line">
            {followUps.map((f) => (
              <li key={f.tenderId} className="flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
                <span>
                  <span className="font-medium text-ink">{f.couple}</span> · {f.category}
                  {f.eventDate ? ` · ${formatDate(f.eventDate)}` : ""} · teklif {f.submittedAt ? formatDate(f.submittedAt) : ""}
                </span>
                <Link href={`/isletme/teklifler/${f.tenderId}#mesajlar`} className="font-medium text-brand hover:underline">Takip mesajı yaz</Link>
              </li>
            ))}
          </ul>
        </Card>
      )}
      {lost.length > 0 && (
        <Card className="p-5">
          <h2 className="font-semibold text-ink">Tercih edilmeyen tekliflerin nedenleri</h2>
          <p className="text-sm text-muted">Çiftlerin teklifi reddederken seçtiği nedenler. Fiyat ve tarih esnekliğinizi bu verilere göre ayarlayabilirsiniz.</p>
          <ul className="mt-3 space-y-2">
            {lost.map((r) => (
              <li key={r.key} className="grid grid-cols-[180px_1fr_60px] items-center gap-3 text-sm">
                <span className="truncate">{r.label}</span>
                <span className="h-2 rounded-full bg-powder-50"><span className="block h-2 rounded-full bg-brand" style={{ width: `${r.pct}%` }} /></span>
                <span className="text-right text-muted">{r.count} · %{r.pct}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
      {list.length === 0 ? (
        <EmptyState icon="Gavel" title="Bu listede talep yok" text="Firma profiliniz ve hizmet bölgeleriniz eksiksizse, bölgenizdeki çiftlerin talepleri buraya düşer." />
      ) : (
        <Card className="divide-y divide-line">
          {list.map((t) => (
            <Link key={t.id} href={`/isletme/teklifler/${t.id}`} className="flex flex-wrap items-center justify-between gap-3 p-4 hover:bg-powder-50">
              <div>
                <p className="font-semibold">{!t.viewedAt && <span className="mr-2 inline-block size-2 rounded-full bg-brand" aria-label="Yeni" />}{t.category} · {t.district ? `${t.district}, ` : ""}{t.city}</p>
                <p className="text-sm text-muted">
                  {requestSummary(formOf(t.details, t), t, t.details)}{t.budget ? ` · Bütçe ${formatTRY(t.budget)}` : ""} · Talep {formatDate(t.notifiedAt)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {t.bidAmount ? <span className="text-sm font-semibold">{formatTRY(t.bidAmount)}</span> : null}
                <Badge tone={t.status === "declined" ? "neutral" : t.bidStatus ? (BID_STATUS[t.bidStatus]?.tone ?? "neutral") : "warning"}>
                  {t.status === "declined" ? "Reddettiniz" : t.bidStatus ? BID_STATUS[t.bidStatus]?.label : t.requestStatus === "open" ? "Yanıt bekliyor" : "Kapandı"}
                </Badge>
              </div>
            </Link>
          ))}
        </Card>
      )}
    </div>
  );
}
