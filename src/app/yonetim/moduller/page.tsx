import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { BarChart } from "@/components/ui/charts";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { PACKAGE_TIERS, PRICE_SUFFIX } from "@/lib/catalog";
import { formatMoney, getKind, packagePrice, readDetails } from "@/lib/package-kinds";
import { formatDate } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { referralLabel } from "@/lib/partners";
import { moderateListing } from "@/server/actions/admin";
import { requireAdmin } from "@/server/authz";
import { listPartnerships, listedPackages, listedServices, marketplaceTotals, platformMonthly, recentRequests } from "@/server/queries/admin-marketplace";

export const metadata = { title: "Pazaryeri Denetimi" };

const TABS = [
  ["ozet", "Genel durum", "LayoutDashboard"],
  ["talepler", "Talepler ve teklifler", "Gavel"],
  ["ilanlar", "Paket ve hizmetler", "Package"],
  ["ortakliklar", "İş ortaklıkları", "Network"],
] as const;
type Tab = (typeof TABS)[number][0];

const MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
const mLabel = (ym: string) => MONTHS[Number(ym.slice(5, 7)) - 1];
const REQ_STATUS: Record<string, [string, "brand" | "success" | "neutral" | "warning"]> = {
  open: ["Açık", "brand"],
  closed: ["Kapandı", "neutral"],
  cancelled: ["İptal", "neutral"],
};

function Kpi({ label, value, hint, icon, warn }: { label: string; value: string; hint?: string; icon: string; warn?: boolean }) {
  return (
    <Card className="p-4">
      <p className="flex items-center gap-2 text-xs font-medium text-muted"><Icon name={icon} className={`size-4 ${warn ? "text-amber-600" : "text-brand"}`} />{label}</p>
      <p className="mt-1 text-2xl font-bold text-ink">{value}</p>
      {hint && <p className="text-xs text-muted">{hint}</p>}
    </Card>
  );
}

function ModerateForm({ kind, id, status }: { kind: "package" | "service"; id: string; status: string }) {
  if (status === "paused")
    return (
      <ActionForm action={moderateListing} className="flex flex-wrap items-center gap-2">
        <input type="hidden" name="kind" value={kind} />
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="status" value="active" />
        <SubmitButton size="sm" variant="outline">Yeniden yayına al</SubmitButton>
        <FormAlert />
      </ActionForm>
    );
  return (
    <details>
      <summary className="cursor-pointer text-xs font-semibold text-brand">Yayından kaldır</summary>
      <ActionForm action={moderateListing} className="mt-2 flex flex-wrap items-start gap-2">
        <input type="hidden" name="kind" value={kind} />
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="status" value="paused" />
        <Input name="reason" required minLength={5} maxLength={500} placeholder="Gerekçe (işletme görür), ör. iletişim bilgisi içeriyor" aria-label="Gerekçe" className="h-9 min-w-64 flex-1 text-sm" />
        <SubmitButton size="sm">Kaldır</SubmitButton>
        <div className="basis-full"><FormAlert /></div>
      </ActionForm>
    </details>
  );
}

export default async function MarketplaceAdmin({ searchParams }: { searchParams: Promise<{ sekme?: string; filtre?: string }> }) {
  const { perms } = await requireAdmin();
  const sp = await searchParams;
  const tab: Tab = (TABS.map((t) => t[0]) as readonly string[]).includes(sp.sekme ?? "") ? (sp.sekme as Tab) : "ozet";
  const canModerate = perms.has("admin.businesses.manage");
  const totals = await marketplaceTotals();

  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Pazaryeri Denetimi</h1>
          <p className="text-sm text-muted">Talepler, teklifler, yayındaki paket ve hizmetler, iş ortaklıkları ve platform raporu. Çiftlerin kişisel bilgileri bu ekranda gösterilmez.</p>
        </div>
        <a href="/yonetim/moduller/rapor.csv" className={buttonClass("outline", "sm")}><Icon name="Download" className="size-4" />Platform raporu (CSV)</a>
      </div>

      <nav className="flex flex-wrap gap-2" aria-label="Bölümler">
        {TABS.map(([k, label, icon]) => (
          <Link key={k} href={`?sekme=${k}`} className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold ${tab === k ? "bg-plum text-white" : "bg-white ring-1 ring-line hover:bg-powder-50"}`}>
            <Icon name={icon} className="size-4" />{label}
          </Link>
        ))}
      </nav>

      {tab === "ozet" && <Overview totals={totals} />}
      {tab === "talepler" && <Requests filter={sp.filtre === "yanitsiz" ? "unanswered" : sp.filtre === "tum" ? "all" : "open"} unanswered={totals.unanswered} />}
      {tab === "ilanlar" && <Listings canModerate={canModerate} />}
      {tab === "ortakliklar" && <Partnerships />}
    </div>
  );
}

async function Overview({ totals: t }: { totals: Awaited<ReturnType<typeof marketplaceTotals>> }) {
  const months = await platformMonthly(12);
  const sum = months.reduce((a, m) => ({ requests: a.requests + m.requests, bids: a.bids + m.bids, accepted: a.accepted + m.accepted }), { requests: 0, bids: 0, accepted: 0 });
  const maskedPct = t.messages30 ? Math.round((t.masked30 / t.messages30) * 100) : 0;
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi icon="Gavel" label="Açık talep" value={String(t.openRequests)} hint={`Son 30 günde ${t.requests30} yeni talep`} />
        <Kpi icon="Send" label="Verilen teklif (30 gün)" value={String(t.bids30)} hint={t.requests30 ? `Talep başına ${(t.bids30 / t.requests30).toLocaleString("tr-TR", { maximumFractionDigits: 1 })} teklif` : "Henüz talep yok"} />
        <Kpi icon="TriangleAlert" label="48 saattir teklifsiz talep" value={String(t.unanswered)} hint="Bölgedeki işletmelere hatırlatma yapılabilir" warn={t.unanswered > 0} />
        <Kpi icon="ShieldCheck" label="Maskelenen mesaj (30 gün)" value={String(t.masked30)} hint={t.messages30 ? `${t.messages30} mesajın %${maskedPct}'i iletişim bilgisi içeriyordu` : "Henüz mesaj yok"} />
        <Kpi icon="Package" label="Yayındaki paket" value={String(t.packages)} />
        <Kpi icon="ListChecks" label="Yayındaki hizmet" value={String(t.services)} />
        <Kpi icon="Network" label="Aktif iş ortaklığı" value={String(t.partnerships)} hint={t.partnershipsPending ? `${t.partnershipsPending} yanıt bekliyor` : undefined} />
        <Kpi icon="TrendingUp" label="Teklif kabul oranı (12 ay)" value={sum.bids ? `%${Math.round((sum.accepted / sum.bids) * 100)}` : "—"} hint={`${sum.accepted} kabul / ${sum.bids} teklif`} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader title="Aylık talep" />
          <p className="-mt-2 px-5 pb-3 text-xs text-muted">Çiftlerin yayınladığı teklif talepleri</p>
          <div className="p-5 pt-0"><BarChart data={months.map((m) => ({ label: mLabel(m.month), value: m.requests }))} empty="Henüz yayınlanmış talep yok." /></div>
        </Card>
        <Card>
          <CardHeader title="Aylık yeni üyelik" />
          <p className="-mt-2 px-5 pb-3 text-xs text-muted">Çift hesapları (demo hesaplar hariç)</p>
          <div className="p-5 pt-0"><BarChart tone="plum" data={months.map((m) => ({ label: mLabel(m.month), value: m.couples }))} empty="Henüz çift kaydı yok." /></div>
        </Card>
      </div>

      <Card>
        <CardHeader title="Aylık platform özeti" />
          <p className="-mt-2 px-5 pb-3 text-xs text-muted">Bu tablo CSV olarak da indirilebilir</p>
        <div className="overflow-x-auto px-5 pb-5">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="text-left text-xs text-muted">
              <tr>{["Ay", "Yeni çift", "Yeni işletme", "Talep", "Teklif", "Kabul", "Rezervasyon", "Yorum"].map((h) => <th key={h} className="py-2 pr-4 font-medium whitespace-nowrap">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-line">
              {[...months].reverse().map((m) => (
                <tr key={m.month}>
                  <td className="py-2 pr-4 whitespace-nowrap">{new Date(`${m.month}-15T12:00:00Z`).toLocaleDateString("tr-TR", { month: "long", year: "numeric" })}</td>
                  {[m.couples, m.businesses, m.requests, m.bids, m.accepted, m.reservations, m.reviews].map((v, i) => <td key={i} className="py-2 pr-4 tabular-nums">{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="font-display text-lg font-semibold text-plum">Ücretli hizmet gerektirdiği için kapalı tutulanlar</h2>
        <p className="mt-1 text-sm text-muted">Bu başlıklar ilk yıl ücretsiz kalma kararı gereği açılmadı; menüde de gösterilmez. Açmak için sağlayıcı sözleşmesi ve bütçe onayı gerekir.</p>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          {[
            ["CreditCard", "Online kapora ve tahsilat", "Ödeme kuruluşu sözleşmesi gerekir"],
            ["ScrollText", "Elektronik imza", "E-imza sağlayıcısı ücretli"],
            ["MessageSquare", "SMS bildirimleri", "SMS paketi ücretli; bildirimler e-posta ile gider"],
            ["Megaphone", "Reklam ve öne çıkarma satışı", "Sıralamada ücretli öne çıkarma yok"],
            ["Plane", "Balayı acente bağlantısı", "Acente anlaşması gerekir; çiftler balayı planlayıcısını kullanır"],
            ["Sparkles", "Yapay zekâ görsel üretimi", "Görsel başına ücretli; prova kayıtları açık"],
          ].map(([icon, title, why]) => (
            <li key={title} className="flex items-start gap-3 rounded-xl bg-canvas p-3">
              <Icon name={icon} className="mt-0.5 size-5 text-plum" />
              <span><span className="font-medium text-ink">{title}</span><br /><span className="text-xs text-muted">{why}</span></span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}

async function Requests({ filter, unanswered }: { filter: "open" | "unanswered" | "all"; unanswered: number }) {
  const list = await recentRequests(filter, 60);
  const chips = [
    ["acik", "open", "Açık talepler"],
    ["yanitsiz", "unanswered", `48 saattir teklifsiz (${unanswered})`],
    ["tum", "all", "Tümü"],
  ] as const;
  return (
    <Card>
      <div className="flex flex-wrap gap-2 p-5 pb-0">
        {chips.map(([q, k, label]) => (
          <Link key={k} href={`?sekme=talepler&filtre=${q}`} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${filter === k ? "bg-brand text-white" : "bg-white ring-1 ring-line hover:bg-powder-50"}`}>{label}</Link>
        ))}
      </div>
      {list.length === 0 ? (
        <EmptyState icon="Gavel" title={filter === "unanswered" ? "Teklifsiz bekleyen talep yok" : "Talep yok"} text={filter === "unanswered" ? "Yayınlanan her talep 48 saat içinde en az bir teklif almış." : "Çiftler teklif talebi yayınladığında burada görünür."} />
      ) : (
        <div className="overflow-x-auto p-5">
          <table className="w-full min-w-[760px] text-sm">
            <thead className="text-left text-xs text-muted">
              <tr>{["Yayın", "Tür", "Hizmetler", "İl", "Düğün tarihi", "Misafir", "Davet / teklif", "Durum"].map((h) => <th key={h} className="py-2 pr-4 font-medium whitespace-nowrap">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-line">
              {list.map((r) => {
                const [label, tone] = REQ_STATUS[r.status] ?? [r.status, "neutral"];
                return (
                  <tr key={r.id} className="align-top">
                    <td className="py-2.5 pr-4 whitespace-nowrap">{r.publishedAt ? formatDate(r.publishedAt) : "—"}</td>
                    <td className="py-2.5 pr-4 whitespace-nowrap">{r.kind === "tender" ? "Komple ihale" : "Tek hizmet"}</td>
                    <td className="max-w-64 py-2.5 pr-4">{r.categories}</td>
                    <td className="py-2.5 pr-4 whitespace-nowrap">{r.city}</td>
                    <td className="py-2.5 pr-4 whitespace-nowrap">{r.eventDate ? formatDate(r.eventDate) : "Esnek"}</td>
                    <td className="py-2.5 pr-4 tabular-nums">{r.guestCount ?? "—"}</td>
                    <td className="py-2.5 pr-4 whitespace-nowrap tabular-nums">{r.invited} / <span className={r.bids === 0 ? "font-semibold text-amber-700" : ""}>{r.bids}</span></td>
                    <td className="py-2.5 pr-4"><Badge tone={r.accepted ? "success" : tone}>{r.accepted ? "Teklif kabul edildi" : label}</Badge></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}

async function Listings({ canModerate }: { canModerate: boolean }) {
  const [pkgs, svcs] = await Promise.all([listedPackages(), listedServices()]);
  const statusBadge = (st: string) => (st === "paused" ? <Badge tone="warning">Yayından kaldırıldı</Badge> : <Badge tone="success">Yayında</Badge>);
  return (
    <>
      <p className="text-sm text-muted">İletişim bilgisi, yanıltıcı fiyat veya kurallara aykırı içerik gördüğünüzde kaydı gerekçeyle yayından kaldırın. İşletme sahibi e-posta ve bildirimle haberdar edilir.{!canModerate && " Yayından kaldırma için “İşletme yönetimi” yetkisi gerekir."}</p>
      <Card>
        <CardHeader title={`Paketler (${pkgs.length})`} />
        {pkgs.length === 0 ? <EmptyState icon="Package" title="Yayında paket yok" text="İşletmeler Ürün ve Paketler ekranından paket yayınladığında burada listelenir." /> : (
          <ul className="divide-y divide-line px-5 pb-3">
            {pkgs.map((p) => (
              <li key={p.id} className="flex flex-wrap items-start gap-x-4 gap-y-1 py-3 text-sm">
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink">{p.status === "active" ? <Link href={`/paketler/${p.id}`} className="hover:text-brand">{p.name}</Link> : p.name}<span className="ml-2 text-xs text-muted">{p.kind ? getKind(p.kind).label : (PACKAGE_TIERS[p.tier as keyof typeof PACKAGE_TIERS] ?? p.tier)}</span></p>
                  <p className="text-xs text-muted"><Link href={`/firma/${p.slug}#paketler`} className="hover:text-brand">{p.business}</Link> · {(() => { const d = readDetails(p.details); const pr = packagePrice(p.kind, d, Number(p.total) > 0 ? [{ amount: Number(p.total) }] : []); return `${p.kind ? `${d.photos.length} fotoğraf · ${d.prices.length} fiyat satırı` : `${p.items} kalem`} · ${pr.amount ? formatMoney(pr.amount, pr.currency) : "Fiyat teklifle"}`; })()} · {formatDate(p.updatedAt)}</p>
                </div>
                {statusBadge(p.status)}
                {canModerate && <div className="basis-full"><ModerateForm kind="package" id={p.id} status={p.status} /></div>}
              </li>
            ))}
          </ul>
        )}
      </Card>
      <Card>
        <CardHeader title={`Hizmetler (${svcs.length})`} />
        {svcs.length === 0 ? <EmptyState icon="ListChecks" title="Yayında hizmet yok" text="İşletmeler fiyatlı hizmet eklediğinde burada listelenir." /> : (
          <ul className="divide-y divide-line px-5 pb-3">
            {svcs.map((x) => (
              <li key={x.id} className="flex flex-wrap items-start gap-x-4 gap-y-1 py-3 text-sm">
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink">{x.name}</p>
                  <p className="text-xs text-muted"><Link href={`/firma/${x.slug}#hizmetler`} className="hover:text-brand">{x.business}</Link> · {x.category} · {x.pricingModel === "quote" || !x.basePrice ? "Fiyat teklifle" : `${formatTRY(x.basePrice)}${PRICE_SUFFIX[x.pricingModel] ?? ""}`}</p>
                </div>
                {statusBadge(x.status)}
                {canModerate && <div className="basis-full"><ModerateForm kind="service" id={x.id} status={x.status} /></div>}
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}

async function Partnerships() {
  const list = await listPartnerships();
  return (
    <Card>
      <CardHeader title="İş ortaklıkları" />
          <p className="-mt-2 px-5 pb-3 text-xs text-muted">İşletmelerin birbirine önerdiği aktif ve bekleyen ortaklıklar</p>
      {list.length === 0 ? <EmptyState icon="Network" title="Henüz iş ortaklığı yok" text="İşletmeler İş Ortakları ekranından birbirine ortaklık isteği gönderdiğinde burada görünür." /> : (
        <ul className="divide-y divide-line px-5 pb-3">
          {list.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3 text-sm">
              <Link href={`/firma/${p.fromSlug}`} className="font-medium hover:text-brand">{p.fromName}</Link>
              <Icon name="ArrowRight" className="size-4 text-muted" />
              <Link href={`/firma/${p.toSlug}`} className="font-medium hover:text-brand">{p.toName}</Link>
              <span className="text-xs text-muted">· {referralLabel(p.referralTerms)} · {formatDate(p.respondedAt ?? p.createdAt)}</span>
              <Badge className="ml-auto" tone={p.status === "active" ? "success" : "warning"}>{p.status === "active" ? "Aktif" : "Yanıt bekliyor"}</Badge>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
