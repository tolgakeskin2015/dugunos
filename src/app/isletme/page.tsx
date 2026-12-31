import Link from "next/link";
import { MenuDetails } from "@/components/ui/menu-details";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { AreaChart } from "@/components/ui/charts";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { formatDate, formatTime } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { toggleBusinessTask } from "@/server/actions/business";
import { waitingForBusiness } from "@/server/directory-requests";
import { requireBusiness } from "@/server/authz";
import { getBusinessDashboard, getBusinessTasks, getCalendarItems, getPartnerships, monthStart } from "@/server/queries/business";
import { getBusinessPackages } from "@/server/queries/catalog";
import { formatMoney } from "@/lib/package-kinds";
import { packageBadge, packageStockImage } from "@/lib/package-stock";
import { MiniCalendar } from "@/components/business/mini-calendar";
import { businessInsights } from "@/server/queries/business-assistant";
import { responsiveImg } from "@/lib/responsive-image";
import { businessSetup } from "@/server/queries/business-setup";
import { mediaImg } from "@/lib/media-variants";

function Delta({ now, prev }: { now: number; prev: number }) {
  if (!prev) return null;
  const pct = Math.round(((now - prev) / prev) * 100);
  return <span className={`text-xs font-semibold ${pct >= 0 ? "text-success" : "text-red-700"}`}>{pct >= 0 ? "↑" : "↓"} %{Math.abs(pct)}</span>;
}

export default async function BusinessOverview() {
  const ctx = await requireBusiness();
  const id = ctx.businessId;
  const m0 = monthStart();
  const m1 = monthStart(new Date(), 1);
  const [dash, cal, tasks, partners, pkgs, insights, setup, waiting] = await Promise.all([getBusinessDashboard(id), getCalendarItems(id, m0, m1), getBusinessTasks(id, 4), getPartnerships(id), getBusinessPackages(id), businessInsights(ctx), businessSetup(ctx), ctx.business.status === "approved" ? 0 : waitingForBusiness(id)]);
  const setupDone = setup.filter((x) => x.done).length;
  // Bugün yapılabilecek, gerçek veriye dayalı işler (kural tabanlı İşletme Asistanı)
  const todayKey = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());
  const dayKey = (d: Date) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(d);
  const todays = [
    ...cal.res.filter((r) => dayKey(r.startsAt) === todayKey && r.status !== "cancelled").map((r) => ({ id: r.id, time: formatTime(r.startsAt), title: r.title, sub: r.customerName ?? r.resourceName ?? "Rezervasyon", icon: "CalendarCheck" })),
    ...cal.appts.filter((a) => dayKey(a.startsAt) === todayKey).map((a) => ({ id: a.id, time: formatTime(a.startsAt), title: a.title, sub: a.customerName ?? "Randevu", icon: "Users" })),
  ].sort((a, b) => a.time.localeCompare(b.time));
  const busyDays = new Set([...cal.res.filter((r) => r.status !== "cancelled").map((r) => dayKey(r.startsAt)), ...cal.appts.map((a) => dayKey(a.startsAt))]);

  const kpis = [
    { label: "Yeni Talep", value: String(dash.newLeads), icon: "CalendarCheck", hint: "CRM'deki aday müşteriler" },
    { label: "Aktif Rezervasyon", value: String(dash.activeReservations), icon: "Handshake" },
    { label: "Onay Bekleyen Teklif", value: String(dash.pendingBids), icon: "Layers" },
    { label: "Aylık Ciro", value: formatTRY(dash.revenue), icon: "Wallet", extra: <Delta now={dash.revenue} prev={dash.prevRevenue} /> },
    { label: "Doluluk Oranı", value: dash.occupancy === null ? "—" : `%${dash.occupancy}`, icon: "Target", hint: dash.occupancy === null ? "Kaynak tanımlayın" : "Bu ay" },
    { label: "Müşteri Puanı", value: dash.rating ? `${dash.rating.avg.toFixed(1)}/5` : "—", icon: "Star", hint: dash.rating ? `${dash.rating.count} doğrulanmış değerlendirme` : "Henüz değerlendirme yok" },
  ];

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <Card className="relative z-20">
        {/* Görsel ayrı bir kırpma katmanında: Hızlı İşlem menüsü kartın dışına taşabilsin */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...responsiveImg("/images/panel-salon.webp", "48vw")} alt="" className="absolute inset-y-0 right-0 hidden h-full w-[48%] object-cover md:block" />
          <div className="absolute inset-y-0 right-0 hidden w-[48%] bg-gradient-to-r from-white via-white/30 to-transparent md:block" />
        </div>
        <div className="relative flex flex-wrap items-center justify-between gap-4 p-6">
          <div>
            <h1 className="font-display text-2xl font-semibold text-plum sm:text-[30px]">Hoş Geldiniz, {ctx.viewer.firstName} {ctx.viewer.lastName} 👋</h1>
            <p className="text-ink">{ctx.business.displayName} – İşletme Yönetim Merkezi</p>
          </div>
          <div className="flex w-full items-center gap-3 rounded-2xl bg-white/90 py-2.5 sm:w-auto sm:gap-4 sm:px-4">
            <Icon name="Calendar" className="size-8 shrink-0 text-brand" />
            <span className="min-w-0 flex-1 leading-tight sm:flex-none">
              <span className="block font-semibold whitespace-nowrap">{formatDate(new Date())}</span>
              <span className="text-sm text-muted">{formatDate(new Date(), { weekday: "long" })}</span>
            </span>
            <MenuDetails className="relative">
              <summary className="brand-gradient flex h-10 cursor-pointer list-none items-center gap-2 rounded-full px-4 text-sm font-semibold whitespace-nowrap text-white">
                Hızlı İşlem <Icon name="Plus" className="size-4" />
              </summary>
              <div className="absolute right-0 z-50 mt-2 w-56 rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow-card)]">
                {[
                  ["Bugünün işleri", "/isletme/bugun"],
                  ["Yeni Rezervasyon", "/isletme/takvim#yeni"],
                  ["Müşteri Ekle", "/isletme/musteriler#yeni"],
                  ["Müşteri Davet Et", "/isletme/davet"],
                  ["Firma Davet Et", "/isletme/davet/firma"],
                  ["Tahsilat Kaydet", "/isletme/finans#yeni"],
                  ["Görev Ekle", "/isletme/operasyon"],
                ].map(([l, h]) => (
                  <Link key={h} href={h} className="block rounded-xl px-3 py-2 text-sm hover:bg-powder-50">{l}</Link>
                ))}
              </div>
            </MenuDetails>
          </div>
        </div>
      </Card>

      {waiting > 0 && (
        <Card className="border-l-4 border-l-brand p-5">
          <p className="font-semibold text-ink">{waiting === 1 ? "Bir çift sizden teklif bekliyor" : `${waiting} çift sizden teklif bekliyor`}</p>
          <p className="mt-1 text-sm text-muted">Başvurunuz onaylanınca talep, Teklif Talepleri sayfanızda açılır. Belgeleriniz eksiksiz olursa onay daha hızlı sonuçlanır.</p>
        </Card>
      )}

      {setupDone < setup.length && ctx.role !== "accountant" && (
        <Card>
          <CardHeader title={`Profilinizi hazırlayın (${setupDone}/${setup.length})`} icon="ListChecks" action={{ label: ctx.business.status === "approved" ? "Profili gör" : "Önizle", href: `/firma/${ctx.business.slug}` }} />
          <div className="px-5 pb-5">
            <div className="mb-3 h-2 overflow-hidden rounded-full bg-powder-50" role="progressbar" aria-label="Kurulum" aria-valuemin={0} aria-valuemax={setup.length} aria-valuenow={setupDone}>
              <div className="brand-gradient h-full rounded-full" style={{ width: `${(setupDone / setup.length) * 100}%` }} />
            </div>
            <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
              {[...setup].sort((a, b) => Number(a.done) - Number(b.done)).map((x) => (
                <li key={x.key}>
                  <Link href={x.href} className={`flex h-full items-start gap-2 rounded-xl border border-line px-3 py-2.5 text-sm hover:border-brand/40 hover:bg-powder-50 ${x.done ? "text-muted" : ""}`}>
                    <Icon name={x.done ? "CheckCircle2" : "Circle"} className={`mt-0.5 size-4 shrink-0 ${x.done ? "text-success" : "text-brand"}`} />
                    <span className="min-w-0"><span className="block font-semibold">{x.label}</span>{!x.done && <span className="block text-xs text-muted">{x.text}</span>}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 2xl:grid-cols-6">
        {kpis.map((k) => (
          <Card key={k.label} className="flex flex-col items-start gap-2 p-3 sm:flex-row sm:items-center sm:gap-3 sm:p-4">
            <Icon name={k.icon} className="size-7 shrink-0 text-brand sm:size-10" strokeWidth={1.5} />
            <div className="min-w-0">
              <p className="text-sm leading-snug text-ink sm:truncate">{k.label}</p>
              <p className="flex flex-wrap items-baseline gap-x-2 text-lg font-bold sm:text-2xl text-plum">{k.value} {k.extra}</p>
              {k.hint && <p className="line-clamp-2 text-xs text-muted sm:truncate">{k.hint}</p>}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        <Card className="xl:col-span-5">
          <CardHeader title="Takvim & Rezervasyonlar" icon="Calendar" action={{ label: "Takvime git", href: "/isletme/takvim" }} />
          <div className="grid gap-4 px-5 pb-5 md:grid-cols-[1fr_1fr] xl:grid-cols-[232px_1fr] 2xl:grid-cols-[1fr_1fr]">
            <MiniCalendar busyDays={[...busyDays]} today={todayKey} />
            <div className="min-w-0">
              <p className="mb-2 text-sm font-semibold text-ink"><Link href="/isletme/bugun" className="hover:text-brand">Bugünün Programı ({formatDate(new Date(), { day: "numeric", month: "long" })})</Link></p>
              {todays.length === 0 ? (
                <EmptyState compact icon="CalendarCheck" title="Bugün kayıt yok" action={<ButtonLink href="/isletme/takvim#yeni" size="sm" variant="outline">Rezervasyon Ekle</ButtonLink>} />
              ) : (
                <ul className="space-y-2">
                  {todays.map((t) => (
                    <li key={t.id} className="flex items-center gap-3 rounded-xl border-l-4 border-brand bg-ivory px-3 py-2">
                      <Icon name={t.icon} className="size-5 text-brand" />
                      <span className="text-sm font-semibold">{t.time}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{t.title}</span>
                        <span className="block truncate text-xs text-muted">{t.sub}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Card>

        <Card className="xl:col-span-4">
          <CardHeader title="Satış & Ciro Analizi" icon="BarChart3" />
          <div className="px-5 pb-5">
            <p className="text-3xl font-bold text-plum">{formatTRY(dash.series.reduce((s, x) => s + x.value, 0))}</p>
            <p className="text-sm text-muted">Son 6 ay tahsilat (kaydedilen ödemelerden)</p>
            <AreaChart data={dash.series} format={(v) => formatTRY(v)} />
          </div>
        </Card>

        <Card className="xl:col-span-3">
          <CardHeader title="İşletme Asistanı" icon="Sparkles" action={{ label: "Tümü", href: "/isletme/asistan" }} />
          <div className="px-5 pb-5">
            {insights.length === 0 ? (
              <p className="flex items-center gap-2 rounded-xl bg-green-50 px-3 py-2 text-sm text-success"><Icon name="CheckCircle2" className="size-4" />Bugün bekleyen işiniz yok.</p>
            ) : (
              <ul className="space-y-1.5">
                {insights.slice(0, 4).map((n) => (
                  <li key={n.key}><Link href={n.href} className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm font-medium text-ink hover:border-brand/40 hover:bg-powder-50"><Icon name={n.icon} className="size-4 shrink-0 text-brand" />{n.title}</Link></li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-xs text-muted">Talepleriniz, tahsilatlarınız ve profilinizden hesaplanır.{insights.length > 4 ? ` ${insights.length - 4} öneri daha var.` : ""}</p>
            <ButtonLink href="/isletme/asistan" variant="soft" size="sm" className="mt-3 w-full">Asistanı aç</ButtonLink>
          </div>
        </Card>
      </div>

      <div className="grid gap-5 xl:grid-cols-12">
        <Card className="xl:col-span-4">
          <CardHeader title="Aktif Evlilik Paketleriniz" icon="Gift" action={{ label: "Tümünü Gör", href: "/isletme/urunler" }} />
          {pkgs.length === 0 ? (
            <EmptyState compact icon="Package" title="Henüz paketiniz yok" text="Hizmetlerinizi paketleyin; yayınladığınız paketler profilinizde ve Evlilik Paketleri sayfasında gerçek fiyatlarıyla listelenir." action={<ButtonLink href="/isletme/urunler?sekme=paketler" size="sm" variant="outline">Paket oluştur</ButtonLink>} />
          ) : (
            <ul className="grid grid-cols-2 gap-3 px-5 pb-5 sm:grid-cols-3">
              {pkgs.map((p) => {
                return (
                  <li key={p.id} className="overflow-hidden rounded-xl border border-line">
                    <Link href={`/isletme/urunler?sekme=paketler&duzenle=${p.id}`} className="block hover:bg-powder-50">
                      <span className="relative block">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img {...(p.image ? mediaImg(p.image, "(min-width: 1024px) 160px, 50vw") : responsiveImg(packageStockImage(p.kind, p.tier), "(min-width: 1024px) 240px, 50vw"))} alt="" className="aspect-[4/3] w-full object-cover" />
                        <span className="brand-gradient absolute bottom-1.5 left-1.5 max-w-[calc(100%-0.75rem)] truncate rounded-full px-2 py-0.5 text-[11px] font-semibold text-white">{packageBadge(p.kind, p.tier).label}</span>
                      </span>
                      <span className="line-clamp-2 block px-2 pt-1.5 text-xs leading-snug text-muted" title={p.name}>{p.name}</span>
                      <span className="block px-2 pb-2 text-sm font-bold tracking-tight text-ink">{p.price.amount ? formatMoney(p.price.amount, p.price.currency) : "Teklifle"}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
        <Card className="xl:col-span-4">
          <CardHeader title="Görev & Ekip Yönetimi" icon="Users" action={{ label: "Tüm Görevler", href: "/isletme/operasyon" }} />
          {tasks.length === 0 ? (
            <EmptyState compact icon="ClipboardList" title="Görev yok" action={<ButtonLink href="/isletme/operasyon" size="sm" variant="outline">Görev Ekle</ButtonLink>} />
          ) : (
            <ul className="px-5 pb-4">
              {tasks.map((t) => (
                <li key={t.id} className="flex items-center gap-3 border-b border-line/60 py-2.5 last:border-0">
                  <form action={toggleBusinessTask}><input type="hidden" name="id" value={t.id} /><button aria-label="Durumu değiştir" className="grid"><Icon name={t.status === "done" ? "CheckCircle2" : "Circle"} className={`size-5 ${t.status === "done" ? "text-success" : "text-stone-400"}`} /></button></form>
                  <span className={`flex-1 text-sm ${t.status === "done" ? "text-muted line-through" : ""}`}>{t.title}</span>
                  {t.dueAt && <span className="text-xs text-muted">{formatDate(t.dueAt, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span>}
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="xl:col-span-4">
          <CardHeader title="Hızlı İşlemler" icon="Sparkles" />
          <div className="grid grid-cols-3 gap-2 px-4 pb-4">
            {[
              ["Yeni Rezervasyon", "CalendarCheck", "/isletme/takvim#yeni"],
              ["Teklif Oluştur", "FileText", "/isletme/teklifler"],
              ["Sözleşme Hazırla", "PenLine", "/isletme/belgeler"],
              ["Ödeme Al", "CreditCard", "/isletme/finans#yeni"],
              ["Müşteri Ekle", "UserPlus", "/isletme/musteriler#yeni"],
              ["Paket Düzenle", "Layers", "/isletme/urunler"],
            ].map(([l, i, h]) => (
              <Link key={l} href={h} className="flex flex-col items-center gap-1.5 rounded-xl border border-line px-2 py-3 text-center text-[13px] font-medium hover:border-brand/40 hover:bg-powder-50">
                <Icon name={i} className="size-6 text-brand" /> {l}
              </Link>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title={<>İş Ortağı Ağı <span className="text-sm font-normal text-muted">(DüğünOS Ekosistemi)</span></>} icon="Network" />
        <div className="grid gap-3 px-5 pb-5 md:grid-cols-[1fr_300px]">
          {partners.length === 0 ? (
            <EmptyState compact icon="Handshake" title="Henüz iş ortağınız yok" text="Gelinlikçi, fotoğrafçı, organizasyoncu ve diğer işletmelerle ortaklık kurun; aktif ortaklarınız profilinizde görünür." action={<ButtonLink href="/isletme/is-ortaklari" size="sm" variant="outline">İş ortağı bul</ButtonLink>} />
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {partners.map((p) => (
                <div key={p.id} className="rounded-xl border border-line p-3">
                  <p className="truncate text-sm font-semibold">{p.partnerName}</p>
                  <p className="text-xs text-muted">{p.categoryName}</p>
                  <Badge tone={p.status === "active" ? "success" : "neutral"} className="mt-1">{p.status === "active" ? "Aktif Ortak" : "Beklemede"}</Badge>
                </div>
              ))}
            </div>
          )}
          <Link href="/isletme/is-ortaklari" className="flex items-center gap-3 rounded-2xl border border-brand/30 bg-brand-50/40 p-4 hover:bg-brand-50">
            <Icon name="Gift" className="size-9 text-brand" />
            <span className="flex-1">
              <span className="block font-semibold text-brand">Ortak Paket Oluştur</span>
              <span className="block text-sm text-muted">İş ortaklarınızla birlikte özel evlilik paketleri hazırlayın.</span>
            </span>
            <Icon name="ArrowRight" className="size-5 text-brand" />
          </Link>
        </div>
      </Card>
    </div>
  );
}
