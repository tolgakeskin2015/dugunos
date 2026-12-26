import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { AreaChart, BarChart, ProgressBar } from "@/components/ui/charts";
import { Icon } from "@/components/ui/icon";
import { buttonClass } from "@/components/ui/button";
import { formatTRY } from "@/lib/money";
import { todayISO } from "@/lib/dates";
import { readFirmLinks } from "@/lib/firm-links";
import { requireBusiness } from "@/server/authz";
import { LinkClicksCard } from "@/components/business/link-clicks";
import { linkClicks } from "@/server/link-clicks";
import { addDays } from "@/server/otomatik/traffic";
import { customerBreakdown, monthlyReport, occupancyReport, reportTotals } from "@/server/queries/reports";
import { salesRepPerformance } from "@/server/queries/venue";

export const metadata = { title: "Raporlar & Analiz" };

const MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
const mLabel = (ym: string) => MONTHS[Number(ym.slice(5, 7)) - 1];
const mLong = (ym: string) => new Date(`${ym}-15T12:00:00Z`).toLocaleDateString("tr-TR", { month: "long", year: "numeric" });
const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : null);
const short = (k: number) => {
  const tl = k / 100;
  if (tl >= 1_000_000) return `${(tl / 1_000_000).toLocaleString("tr-TR", { maximumFractionDigits: 1 })} mn`;
  if (tl >= 1_000) return `${Math.round(tl / 1_000).toLocaleString("tr-TR")} bin`;
  return Math.round(tl).toLocaleString("tr-TR");
};
const SOURCE: Record<string, string> = { manual: "Kendi eklediğiniz", dugunos: "DüğünOS", referral: "Yönlendirme" };
const STAGE: Record<string, string> = { lead: "Görüşülüyor", offer: "Teklif verildi", won: "Kazanıldı", lost: "Kaybedildi", completed: "Tamamlandı" };

function Kpi({ label, value, hint, icon }: { label: string; value: string; hint?: string; icon: string }) {
  return (
    <Card className="p-4">
      <p className="flex items-center gap-2 text-xs font-medium text-muted"><Icon name={icon} className="size-4 text-brand" />{label}</p>
      <p className="mt-1 text-2xl font-bold text-ink">{value}</p>
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </Card>
  );
}

export default async function ReportsPage() {
  const ctx = await requireBusiness(["owner", "manager", "accountant"]);
  const id = ctx.businessId;
  const [months, occ, t, crm, reps, clicks] = await Promise.all([monthlyReport(id, 12), occupancyReport(id, 6), reportTotals(id), customerBreakdown(id), salesRepPerformance(id), linkClicks(addDays(todayISO(), -29), id)]);
  const year = months.reduce((a, m) => ({ collected: a.collected + m.collected, booked: a.booked + m.booked, bookedValue: a.bookedValue + m.bookedValue }), { collected: 0, booked: 0, bookedValue: 0 });
  const thisM = months[months.length - 1];
  const prevM = months[months.length - 2];
  const change = prevM && prevM.collected > 0 ? Math.round(((thisM.collected - prevM.collected) / prevM.collected) * 100) : null;
  const responseRate = pct(t.bids, t.tenders);
  const winRate = pct(t.won, t.won + t.lost);
  const cancelRate = pct(t.cancelled, t.reservations);
  const crmBySource = Object.entries(crm.reduce<Record<string, number>>((a, r) => ({ ...a, [r.source]: (a[r.source] ?? 0) + r.n }), {}));
  const crmByStage = Object.entries(crm.reduce<Record<string, number>>((a, r) => ({ ...a, [r.stage]: (a[r.stage] ?? 0) + r.n }), {}));
  const crmTotal = crm.reduce((a, r) => a + r.n, 0);
  const noData = year.collected === 0 && year.booked === 0 && t.tenders === 0 && crmTotal === 0;

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Raporlar & Analiz</h1>
          <p className="mt-1 text-sm text-muted">Son 12 ay. Tüm rakamlar yalnızca işletmenizin DüğünOS&apos;taki kayıtlarından hesaplanır; tahmin veya sektör ortalaması içermez.</p>
        </div>
        <a href="/isletme/raporlar/rapor.csv" className={buttonClass("outline", "sm")}><Icon name="Download" className="size-4" />Excel için indir (CSV)</a>
      </div>

      {noData && (
        <Card className="flex flex-wrap items-center gap-4 border-l-4 border-l-brand p-5">
          <Icon name="BarChart3" className="size-8 text-brand" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-ink">Raporlarınız ilk kayıtlarınızla birlikte dolmaya başlar</p>
            <p className="text-sm text-muted">Rezervasyon, tahsilat, müşteri ve teklif kayıtları girdikçe ciro, doluluk ve dönüşüm grafikleri burada kendiliğinden oluşur.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/isletme/takvim#yeni" className={buttonClass("primary", "sm")}>Rezervasyon ekle</Link>
            <Link href="/isletme/finans#yeni" className={buttonClass("outline", "sm")}>Tahsilat kaydet</Link>
          </div>
        </Card>
      )}

      <div className="stat-grid grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi icon="Wallet" label="Son 12 ay net tahsilat" value={formatTRY(year.collected)} hint={`Bu ay ${formatTRY(thisM.collected)}${change !== null ? ` · geçen aya göre ${change >= 0 ? "+" : ""}%${change}` : ""}`} />
        <Kpi icon="CalendarCheck" label="Yeni rezervasyon" value={String(year.booked)} hint={year.bookedValue ? `Toplam ${formatTRY(year.bookedValue)}` : undefined} />
        <Kpi icon="Hourglass" label="Gelecek etkinliklerin tutarı" value={formatTRY(t.upcomingValue)} hint="Bekleyen, kapora bekleyen ve kesinleşen" />
        <Kpi icon="Star" label="Doğrulanmış puan" value={t.rating ? t.rating.toFixed(1) : "—"} hint={t.reviewCount ? `${t.reviewCount} değerlendirme` : "Henüz değerlendirme yok"} />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Card>
          <CardHeader title="Aylık net tahsilat" icon="TrendingUp" />
          <div className="px-5 pb-5"><AreaChart data={months.map((m) => ({ label: mLabel(m.month), value: m.collected }))} format={(v) => formatTRY(v)} /></div>
        </Card>
        <Card>
          <CardHeader title="Aylık yeni rezervasyon" icon="CalendarPlus" />
          <div className="px-5 pb-5"><BarChart data={months.map((m) => ({ label: mLabel(m.month), value: m.booked }))} empty="Rezervasyon ekledikçe aylık dağılım burada görünür." /></div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_420px]">
        <Card>
          <CardHeader title="Önümüzdeki 6 ayın doluluğu" icon="CalendarRange" action={{ label: "Takvim", href: "/isletme/takvim" }} />
          <div className="overflow-x-auto px-5 pb-5">
            <table className="w-full min-w-[520px] text-sm">
              <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Ay</th><th className="font-medium">Dolu gün</th><th className="w-[35%] font-medium">Genel doluluk</th><th className="font-medium">Hafta sonu</th></tr></thead>
              <tbody>
                {occ.map((o) => {
                  const all = pct(o.bookedDays, o.days) ?? 0;
                  return (
                    <tr key={o.month} className="border-b border-line/60">
                      <td className="py-2.5 capitalize">{mLong(o.month)}</td>
                      <td>{o.bookedDays} / {o.days}</td>
                      <td className="pr-6"><div className="flex items-center gap-2"><ProgressBar value={all} className="h-2" /><span className="w-10 shrink-0 text-right text-xs text-muted">%{all}</span></div></td>
                      <td className="whitespace-nowrap">{o.weekendBooked} / {o.weekendDays} <span className="text-xs text-muted">(%{pct(o.weekendBooked, o.weekendDays) ?? 0})</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-muted">İptal edilenler hariç, rezervasyon başlangıç günleri sayılır. Boş hafta sonlarınız için <Link href="/isletme/pazarlama" className="text-brand hover:underline">kampanya</Link> açabilirsiniz.</p>
          </div>
        </Card>
        <Card>
          <CardHeader title="Teklif dönüşümü" icon="Gavel" action={{ label: "Talepler", href: "/isletme/teklifler" }} />
          <div className="space-y-4 px-5 pb-5">
            {[
              ["Size iletilen talep", t.tenders, null],
              ["İncelediğiniz", t.viewed, pct(t.viewed, t.tenders)],
              ["Teklif verdiğiniz", t.bids, responseRate],
              ["Kabul edilen", t.won, pct(t.won, t.bids)],
            ].map(([l, v, p]) => (
              <div key={l as string}>
                <div className="flex justify-between text-sm"><span>{l}</span><span className="font-semibold text-ink">{v as number}{p !== null ? <span className="ml-1 text-xs font-normal text-muted">%{p as number}</span> : null}</span></div>
                <ProgressBar value={t.tenders ? ((v as number) / t.tenders) * 100 : 0} className="mt-1 h-2" />
              </div>
            ))}
            <dl className="grid grid-cols-2 gap-3 border-t border-line pt-4 text-sm">
              <div><dt className="text-muted">Kazanma oranı</dt><dd className="font-semibold text-ink">{winRate !== null ? `%${winRate}` : "—"}</dd></div>
              <div><dt className="text-muted">Ortalama yanıt süresi</dt><dd className="font-semibold text-ink">{t.medianHours !== null ? (t.medianHours < 1 ? "1 saatten az" : `${Math.round(t.medianHours)} saat`) : "—"}</dd></div>
              <div><dt className="text-muted">Ortalama rezervasyon</dt><dd className="font-semibold text-ink">{t.avgValue ? formatTRY(Math.round(t.avgValue)) : "—"}</dd></div>
              <div><dt className="text-muted">İptal oranı</dt><dd className="font-semibold text-ink">{cancelRate !== null ? `%${cancelRate}` : "—"}</dd></div>
            </dl>
            <p className="text-xs text-muted">Yanıt süresi ortanca değerdir. 3 ve daha fazla teklifiniz olduğunda arama sonuçlarında “genellikle X saatte teklif verir” olarak gösterilir.</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card>
          <CardHeader title="Teklif talepleri ve teklifleriniz" icon="Send" />
          <div className="px-5 pb-5"><BarChart tone="plum" data={months.map((m) => ({ label: mLabel(m.month), value: m.tenders }))} empty="Bölgenizdeki çiftlerden talep geldikçe burada görünür." /></div>
        </Card>
        <Card>
          <CardHeader title="Müşteri kaynakları" icon="UsersRound" action={{ label: "CRM", href: "/isletme/musteriler" }} />
          <ul className="space-y-3 px-5 pb-5 text-sm">
            {crmTotal === 0 ? <li className="text-muted">CRM&apos;e müşteri eklediğinizde kaynak dağılımı burada görünür.</li> : crmBySource.map(([k, v]) => (
              <li key={k}><div className="flex justify-between"><span>{SOURCE[k] ?? k}</span><span className="font-semibold">{v}</span></div><ProgressBar value={(v / crmTotal) * 100} className="mt-1 h-2" /></li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Müşteri aşamaları" icon="Filter" />
          <ul className="space-y-3 px-5 pb-5 text-sm">
            {crmTotal === 0 ? <li className="text-muted">Müşterilerinizin aşamalarını güncelledikçe huni burada oluşur.</li> : crmByStage.map(([k, v]) => (
              <li key={k}><div className="flex justify-between"><span>{STAGE[k] ?? k}</span><span className="font-semibold">{v}</span></div><ProgressBar value={(v / crmTotal) * 100} className="mt-1 h-2" /></li>
            ))}
          </ul>
        </Card>
      </div>

      <LinkClicksCard links={readFirmLinks(ctx.business)} clicks={clicks} />

      <Card>
        <CardHeader title="Aylık döküm" icon="Table" />
        <div className="overflow-x-auto px-5 pb-5">
          <table className="w-full min-w-[900px] text-sm">
            <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Ay</th><th className="text-right font-medium">Net tahsilat</th><th className="text-right font-medium">Gider</th><th className="text-right font-medium">Kalan</th><th className="text-right font-medium">Yeni rezervasyon</th><th className="text-right font-medium">Rezervasyon tutarı</th><th className="text-right font-medium">Etkinlik</th><th className="text-right font-medium">Talep</th><th className="text-right font-medium">Teklif</th><th className="text-right font-medium">Kazanılan</th></tr></thead>
            <tbody>
              {[...months].reverse().map((m) => (
                <tr key={m.month} className="border-b border-line/60">
                  <td className="py-2 capitalize">{mLong(m.month)}</td>
                  <td className="text-right">{formatTRY(m.collected)}</td>
                  <td className="text-right">{formatTRY(m.expenses)}</td>
                  <td className={`text-right font-semibold ${m.collected - m.expenses < 0 ? "text-red-700" : ""}`}>{formatTRY(m.collected - m.expenses)}</td>
                  <td className="text-right">{m.booked}</td>
                  <td className="text-right">{m.bookedValue ? short(m.bookedValue) + " ₺" : "—"}</td>
                  <td className="text-right">{m.events}</td>
                  <td className="text-right">{m.tenders}</td>
                  <td className="text-right">{m.bids}</td>
                  <td className="text-right">{m.won}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Card>
        <CardHeader title="Satış temsilcisi performansı" icon="Target" action={{ label: "Müşterilere temsilci ata", href: "/isletme/musteriler" }} />
        {reps.length === 0 ? (
          <p className="px-5 pb-5 text-sm text-muted">Henüz müşteri kaydı yok. Müşteri kartlarından satış temsilcisi atadığınızda kim kaç müşteriyi kazandı burada görünür.</p>
        ) : (
          <div className="overflow-x-auto px-5 pb-4">
            <table className="card-table w-full min-w-[640px] text-sm">
              <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Temsilci</th><th className="text-right font-medium">Müşteri</th><th className="text-right font-medium">Açık</th><th className="text-right font-medium">Kazanılan</th><th className="text-right font-medium">Kaybedilen</th><th className="text-right font-medium">Kazanma oranı</th><th className="text-right font-medium">Rezervasyon cirosu</th></tr></thead>
              <tbody>
                {reps.map((r) => (
                  <tr key={r.userId ?? "yok"} className="border-b border-line/60">
                    <td className="py-2.5 font-medium">{r.name}</td>
                    <td data-label="Müşteri" className="text-right">{r.total}</td>
                    <td data-label="Açık" className="text-right">{r.open}</td>
                    <td data-label="Kazanılan" className="text-right text-success">{r.won}</td>
                    <td data-label="Kaybedilen" className="text-right text-red-700">{r.lost}</td>
                    <td data-label="Kazanma oranı" className="text-right">{r.won + r.lost ? `%${Math.round((r.won / (r.won + r.lost)) * 100)}` : "—"}</td>
                    <td data-label="Rezervasyon cirosu" className="text-right font-semibold">{formatTRY(r.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
