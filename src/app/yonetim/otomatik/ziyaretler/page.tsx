import Link from "next/link";
import { AutoHeader } from "@/components/otomatik/tabs";
import { Stat } from "@/components/panel/module-tabs";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { BarChart } from "@/components/ui/charts";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/cn";
import { formatDate, todayISO } from "@/lib/dates";
import { MEDIUM_LABELS, sourceLabel } from "@/lib/traffic";
import { FIRM_LINKS, FIRM_LINK_KINDS } from "@/lib/firm-links";
import { linkClicks, quoteRequestCount } from "@/server/link-clicks";
import { requireAdmin } from "@/server/authz";
import { addDays, firstTrafficDay, trafficByCampaign, trafficByDay, trafficByLanding, trafficBySource, trafficTotals, type Totals } from "@/server/otomatik/traffic";

export const metadata = { title: "Ziyaret ve Üyelik | Otomatik Yönetici" };
export const dynamic = "force-dynamic";

const RANGES = { 1: "Bugün", 7: "Son 7 gün", 30: "Son 30 gün", 90: "Son 90 gün" } as const;
const nf = (v: number) => v.toLocaleString("tr-TR");
const KIND = { gonderi: "Gönderi", baglanti: "Takip bağlantısı", kampanya: "Kampanya" } as const;
const LANDING_LABELS: Record<string, string> = { "/": "Ana sayfa", "/dugun": "Çiftlerin düğün siteleri", "/d": "Firma davetiyeleri", "/davet": "Eş ve aile davetleri", "/diger": "Diğer sayfalar" };

function ResultTable({ head, rows }: { head: string; rows: ({ key: string; label: React.ReactNode } & Totals)[] }) {
  return (
    <div className="overflow-x-auto px-5 pb-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-line text-left text-muted">
            <th className="py-2 pr-3 font-medium">{head}</th>
            {["Ziyaret", "Çift", "Firma"].map((h) => <th key={h} className="w-16 py-2 pl-3 text-right font-medium">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key} className="border-b border-line/60 last:border-0">
              <td className="py-2.5 pr-3">{r.label}</td>
              <td className="pl-3 text-right tabular-nums">{nf(r.visits)}</td>
              {[r.couples, r.businesses].map((v, i) => <td key={i} className={cn("pl-3 text-right tabular-nums", v ? "font-semibold text-success" : "text-muted")}>{nf(v)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function TrafficPage({ searchParams }: { searchParams: Promise<{ gun?: string }> }) {
  await requireAdmin("admin.auto.view");
  const days = Number((await searchParams).gun);
  const range = (days in RANGES ? days : 30) as keyof typeof RANGES;
  const to = todayISO();
  const from = addDays(to, 1 - range);
  const [first, t, byDay, sources, campaigns, landings, clicks, requests] = await Promise.all([firstTrafficDay(), trafficTotals(from, to), trafficByDay(from, to), trafficBySource(from, to), trafficByCampaign(from, to), trafficByLanding(from, to), linkClicks(from), quoteRequestCount(from)]);
  const signups = t.couples + t.businesses;

  // Uzun aralıkta çubuklar haftalık toplanır
  const step = range === 90 ? 7 : range === 30 ? 2 : 1;
  const start = first && first > from ? first : from;
  const chart: { label: string; value: number }[] = [];
  for (let d = start; d <= to; d = addDays(d, step)) {
    const end = addDays(d, step - 1);
    chart.push({ label: formatDate(d, { day: "numeric", month: "numeric" }), value: byDay.filter((x) => x.day >= d && x.day <= end).reduce((a, x) => a + x.visits, 0) });
  }

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <AutoHeader active="/ziyaretler" title="Ziyaret ve Üyelik" text="Ziyaretçilerin nereden geldiği ve hangisinin üye getirdiği." />
      <div className="flex flex-wrap items-center gap-2">
        {Object.entries(RANGES).map(([k, l]) => (
          <Link key={k} href={`?gun=${k}`} aria-current={Number(k) === range ? "page" : undefined} className={cn("rounded-full px-3.5 py-1.5 text-sm font-medium", Number(k) === range ? "bg-plum text-white" : "border border-line bg-white hover:border-brand")}>{l}</Link>
        ))}
        {first && first > from && <span className="text-sm text-muted">Sayım {formatDate(first)} tarihinde başladı.</span>}
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Ziyaret" value={nf(t.visits)} icon="Eye" />
        <Stat label="Yeni çift" value={nf(t.couples)} icon="Heart" tone="success" />
        <Stat label="Yeni firma" value={nf(t.businesses)} icon="Store" tone="success" />
        <Stat label="Üyeliğe dönüşen" value={t.visits ? `%${((signups / t.visits) * 100).toLocaleString("tr-TR", { maximumFractionDigits: 1 })}` : "—"} icon="Target" tone="neutral" />
      </div>

      {t.visits + signups === 0 ? (
        <Card><EmptyState icon="TrendingUp" title="Bu aralıkta kayıt yok" text="Siteye yeni ziyaretçi geldikçe burası kendiliğinden dolar. Yönetici olarak yaptığınız ziyaretler sayılmaz." /></Card>
      ) : (
        <>
          {range > 1 && (
            <Card>
              <CardHeader title={range === 90 ? "Haftalık ziyaret" : range === 30 ? "İki günlük ziyaret" : "Günlük ziyaret"} icon="BarChart3" />
              <div className="px-5 pb-5"><BarChart data={chart} height={190} format={nf} empty="Bu aralıkta ziyaret yok." /></div>
            </Card>
          )}
          <Card>
            <CardHeader title="Paylaşım ve reklamlar" icon="Megaphone" action={{ label: "Bağlantı oluştur", href: "/yonetim/otomatik/ziyaretler/baglantilar" }} />
            {campaigns.length ? (
              <ResultTable head="Paylaşım ya da reklam" rows={campaigns.map((c) => ({ ...c, key: `${c.campaign}|${c.source}|${c.medium}`, label: <>{c.href ? <Link href={c.href} className="font-semibold hover:text-brand">{c.name}</Link> : <span className="font-semibold">{c.name}</span>}<span className="block text-xs text-muted">{sourceLabel(c.source)} · {c.medium === "reklam" ? "Reklam" : KIND[c.kind]}</span></> }))} />
            ) : (
              <EmptyState compact icon="Megaphone" title="Takip edilen bağlantıdan ziyaret yok" text="Reklam ya da profil bağlantısı için takip bağlantısı oluşturun; getirdiği üyeler burada görünür." action={<ButtonLink size="sm" href="/yonetim/otomatik/ziyaretler/baglantilar">Bağlantı oluştur</ButtonLink>} />
            )}
          </Card>
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader title="Nereden geldiler" icon="Globe" />
              <ResultTable head="Kaynak" rows={sources.map((r) => ({ ...r, key: `${r.source}|${r.medium}`, label: <span className="flex flex-wrap items-center gap-2 font-semibold">{sourceLabel(r.source)}{r.medium !== "dogrudan" && r.medium !== "bilinmiyor" && r.medium !== "davet" && <Badge tone={r.medium === "reklam" ? "warning" : "neutral"}>{MEDIUM_LABELS[r.medium]}</Badge>}</span> }))} />
            </Card>
            <Card>
              <CardHeader title="İlk açılan sayfa" icon="FileText" />
              {landings.length ? <ResultTable head="Sayfa" rows={landings.map((r) => ({ ...r, key: r.landing, label: <span className="font-medium break-all">{LANDING_LABELS[r.landing] ?? r.landing}</span> }))} /> : <EmptyState compact icon="FileText" title="Kayıt yok" />}
            </Card>
          </div>
        </>
      )}
      <Card>
        <CardHeader title="Firma profillerinden çıkış" icon="Share2" />
        <div className="space-y-3 px-5 pb-5 text-sm">
          <p>Çiftler firma profillerindeki bağlantılara <strong>{nf(clicks.total)}</strong> kez tıkladı, aynı sürede <strong>{nf(requests)}</strong> teklif talebi oluştu.</p>
          {clicks.total > 0 && <ul className="flex flex-wrap gap-2">{FIRM_LINK_KINDS.filter((k) => clicks.byKind[k]).map((k) => <li key={k} className="rounded-full bg-powder-50 px-3 py-1">{FIRM_LINKS[k].label}: <strong>{nf(clicks.byKind[k])}</strong></li>)}</ul>}
        </div>
      </Card>
      <p className="max-w-3xl text-xs leading-relaxed text-muted">
        Kişiler değil ziyaretler sayılır: aynı kişi iki ayrı zamanda gelirse iki ziyaret olur. “Bilinmiyor”, kaynağı saptanamayan üyeliktir. Analitik çerez izni vermeyen biri siteye sonradan dönüp üye olursa ilk geldiği yer bilinmez.
      </p>
    </div>
  );
}
