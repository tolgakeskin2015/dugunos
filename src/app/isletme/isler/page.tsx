import Link from "next/link";
import { redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { buttonClass } from "@/components/ui/button";
import { StepButton } from "@/components/business/job-steps";
import { ModuleHeader, Stat } from "@/components/panel/module-tabs";
import { cn } from "@/lib/cn";
import { formatDate, relativeDue, todayISO } from "@/lib/dates";
import { vehicleAlerts, VEHICLE_DATES } from "@/lib/vehicle";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { formatTRY } from "@/lib/money";
import { FOLLOW, goldFromSettings } from "@/lib/order-calc";
import { KARATS } from "@/lib/order-options";
import { saveGoldPrices } from "@/server/actions/orders";
import { PLAN, vehicleUse } from "@/lib/week-plan";
import { saveVehicleDates } from "@/server/actions/vehicles";
import { getJobSheet } from "@/lib/job-sheets";
import { requireBusiness } from "@/server/authz";
import { followItems, jobsBetween, openJobs, resourceStatus, vehiclesOf } from "@/server/queries/job-sheets";
import { professionOf } from "@/server/queries/profession";

export const metadata = { title: "İş takibi" };
const day = (v?: string) => (v && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v)) ? v : "");
const dm = { day: "numeric", month: "short" } as const;

export default async function JobsPage({ searchParams }: { searchParams: Promise<{ adim?: string; bas?: string; bit?: string }> }) {
  const ctx = await requireBusiness();
  const prof = await professionOf(ctx.business);
  const sheet = getJobSheet(prof.key);
  if (!sheet) redirect("/isletme/operasyon");
  const { adim, bas, bit } = await searchParams;
  const from = day(bas);
  const to = day(bit) >= from ? day(bit) || from : from;
  const showResources = prof.resourceKind === "dress";
  const [jobs, resources] = await Promise.all([openJobs(ctx.businessId, sheet), showResources ? resourceStatus(ctx.businessId, prof.resourceKind, from ? { from, to } : undefined) : []]);
  const today = todayISO();
  const week = new Date(Date.parse(`${today}T12:00:00Z`) + 7 * 864e5).toISOString().slice(0, 10);
  const planView = PLAN[prof.key];
  const isFleet = prof.key === "ulasim";
  const month = `${today.slice(0, 7)}-01`;
  const tomorrow = new Date(Date.parse(`${today}T12:00:00Z`) + 864e5).toISOString().slice(0, 10);
  const follow = FOLLOW[prof.key];
  const gold = prof.key === "kuyumcu" ? goldFromSettings(ctx.business.settings) : null;
  const [plan, vehicles, monthJobs, open] = await Promise.all([
    planView ? jobsBetween(ctx.businessId, today, week) : [],
    isFleet ? vehiclesOf(ctx.businessId) : [],
    isFleet ? jobsBetween(ctx.businessId, month, tomorrow) : [],
    follow ? followItems(ctx.businessId, prof.key) : [],
  ]);
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const step = sheet.steps.find((x) => x.key === adim);
  const list = step ? jobs.filter((j) => j.next!.key === step.key) : jobs;
  const canEdit = ctx.role !== "accountant";

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <ModuleHeader icon="ListChecks" title={prof.nav["/isletme/isler"] ?? "İş Takibi"} text="Her işin sıradaki adımı ve hedef günü. Adım bitince işaretleyin, iş bir sonraki adıma geçer." />
      <div className="stat-grid grid gap-3 sm:grid-cols-3">
        <Stat label="Devam eden iş" value={jobs.length} icon="Layers" />
        <Stat label="Adımı geciken" value={jobs.filter((j) => j.late).length} icon="TriangleAlert" tone={jobs.some((j) => j.late) ? "danger" : "success"} />
        <Stat label="7 gün içinde yapılacak" value={jobs.filter((j) => j.next!.due >= today && j.next!.due <= week).length} icon="CalendarClock" tone="neutral" />
      </div>

      {prof.key === "ikram" && (
        <Link href="/isletme/isler/uretim" className={buttonClass("primary", "md")}><Icon name="ClipboardList" className="size-4" />Üretim listesini aç</Link>
      )}

      {plan.length > 0 && (
        <Card>
          <CardHeader title={planView.title} icon="MapPin" />
          <ul className="grid gap-3 px-5 pb-5 md:grid-cols-2 xl:grid-cols-3">
            {plan.map((x) => (
              <li key={x.id} className="rounded-2xl p-4 text-sm ring-1 ring-line">
                <p className="text-xs font-semibold text-brand">{formatDate(x.day, { weekday: "long", ...dm })} · {x.time}</p>
                <Link href={`/isletme/rezervasyonlar/${x.id}`} className="mt-1 block font-semibold text-ink hover:text-brand">{x.title}</Link>
                <p className="mt-1 text-xs text-muted">{[x.resource, planView.who(x.data ?? {})].filter(Boolean).join(" · ") || planView.noWho}</p>
                <p className="mt-0.5 text-xs whitespace-pre-line text-muted">{planView.where(x.data ?? {}) || <Link href={`/isletme/rezervasyonlar/${x.id}/foy`} className="font-semibold text-brand">{planView.fill}</Link>}</p>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {(gold || follow) && (
        <div className={cn("grid grid-cols-1 gap-5", gold && "xl:grid-cols-[minmax(0,1fr)_380px]")}>
          {follow && (
            <Card id="takip" className="self-start">
              <CardHeader title={`${follow.title} (${open.length})`} icon={follow.icon} />
              {open.length === 0 ? <p className="px-5 pb-5 text-sm text-muted">{follow.empty}</p> : (
                <ul className="divide-y divide-line px-5 pb-3 text-sm">
                  {open.slice(0, 100).map((x, i) => {
                    const rd = follow.dueLabel && x.day ? relativeDue(x.day) : null;
                    return (
                      <li key={i} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5">
                        <span className="min-w-0 flex-1"><Link href={`/isletme/rezervasyonlar/${x.id}${canEdit ? "/foy" : ""}`} className="block font-semibold text-ink hover:text-brand">{x.what}</Link><span className="block text-xs text-muted">{[x.title, x.note].filter(Boolean).join(" · ")}</span></span>
                        <span className="text-xs text-muted">{x.day ? `${follow.dueLabel ? `${follow.dueLabel}: ` : ""}${formatDate(x.day, { ...dm, year: "numeric" })}` : follow.dueLabel ? "Tarih yazılmadı" : ""}</span>
                        {rd && <Badge tone={rd.tone}>{rd.label}</Badge>}
                      </li>
                    );
                  })}
                </ul>
              )}
            </Card>
          )}
          {gold && (
            <Card id="fiyat" className="self-start">
              <CardHeader title="Gram fiyatlarım" icon="Coins" />
              <ActionForm action={saveGoldPrices} keepValues className="space-y-3 px-5 pb-5">
                <p className="text-sm text-muted">{gold.updatedOn === today ? "Bugün güncellendi." : gold.updatedOn ? `En son ${formatDate(gold.updatedOn)} günü güncellendi.` : "Satış fiyatınızı gram başına yazın."} Siparişlerin tutarı bu fiyatlardan hesaplanır.</p>
                <div className="grid grid-cols-2 gap-3">{KARATS.map((k, i) => <Field key={k} label={`${k} (₺)`} name={`p${i}`}><Input name={`p${i}`} inputMode="decimal" disabled={!canManage} defaultValue={gold.prices[k] ? (gold.prices[k] / 100).toLocaleString("tr-TR", { minimumFractionDigits: gold.prices[k] % 100 ? 2 : 0 }) : ""} /></Field>)}</div>
                <FormAlert />
                {canManage && <SubmitButton size="sm">Fiyatları kaydet</SubmitButton>}
              </ActionForm>
            </Card>
          )}
        </div>
      )}

      {isFleet && (
        <Card id="araclar">
          <CardHeader title="Araçlar" icon="Car" />
          {vehicles.length === 0 ? (
            <p className="px-5 pb-5 text-sm text-muted">Araçlarınızı <Link href="/isletme/takvim" className="font-semibold text-brand">{prof.nav["/isletme/takvim"] ?? "Takvim"}</Link> sayfasındaki &quot;Kaynaklar&quot; bölümünden ekleyin. Muayene ve sigorta tarihlerini sonra buraya yazarsınız.</p>
          ) : (
            <ul className="grid gap-3 px-5 pb-5 md:grid-cols-2 xl:grid-cols-3">
              {vehicles.map((v) => {
                const alerts = vehicleAlerts(v.details, today);
                const use = vehicleUse(monthJobs, v.name);
                return (
                  <li key={v.id} className="space-y-3 rounded-2xl p-4 text-sm ring-1 ring-line">
                    <p className="font-semibold text-ink">{v.name}</p>
                    <dl className="grid grid-cols-3 gap-2 text-xs">
                      <div><dt className="text-muted">Bu ay iş</dt><dd className="font-semibold">{use.count}</dd></div>
                      <div><dt className="text-muted">Kilometre</dt><dd className="font-semibold">{use.km.toLocaleString("tr-TR")} km</dd></div>
                      <div><dt className="text-muted">Yakıt</dt><dd className="font-semibold">{formatTRY(use.fuel)}</dd></div>
                    </dl>
                    {alerts.map((a) => <p key={a.key} className="flex items-center justify-between gap-2"><span>{a.label}: {formatDate(a.day)}</span><Badge tone={a.expired ? "danger" : "warning"}>{a.expired ? "Süresi geçti" : "Yaklaşıyor"}</Badge></p>)}
                    {canManage && (
                      <details>
                        <summary className="cursor-pointer text-xs font-semibold text-brand">Muayene, sigorta ve bakım tarihleri</summary>
                        <ActionForm action={saveVehicleDates} keepValues className="mt-3 space-y-3">
                          <input type="hidden" name="id" value={v.id} />
                          <div className="grid grid-cols-2 gap-3">{VEHICLE_DATES.map((d) => <Field key={d.key} label={d.label} name={d.key}><Input name={d.key} type="date" defaultValue={v.details[d.key] ?? ""} /></Field>)}</div>
                          <FormAlert />
                          <SubmitButton size="sm" variant="outline">Kaydet</SubmitButton>
                        </ActionForm>
                      </details>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      )}

      {showResources && (
        <Card id="kiyafet">
          <CardHeader title="Kıyafetler kimde?" icon="Shirt" />
          <div className="space-y-4 px-5 pb-5">
            <form className="flex flex-wrap items-end gap-3 rounded-2xl bg-ivory p-4" action="/isletme/isler">
              <label className="text-sm font-medium">Şu tarihten<Input name="bas" type="date" defaultValue={from} required className="mt-1" /></label>
              <label className="text-sm font-medium">şu tarihe kadar<Input name="bit" type="date" defaultValue={to} className="mt-1" /></label>
              <button className={buttonClass("primary", "md")}>Boş olanları göster</button>
              {from && <Link href="/isletme/isler" className="py-2 text-sm font-semibold text-brand">Temizle</Link>}
            </form>
            {resources.length === 0 ? (
              <p className="text-sm text-muted">Kiralık kıyafetlerinizi <Link href="/isletme/takvim" className="font-semibold text-brand">{prof.nav["/isletme/takvim"]}</Link> sayfasındaki &quot;Kaynaklar&quot; bölümünden ekleyin.</p>
            ) : (
              <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {resources.map((r) => {
                  const held = r.overdue ?? r.current;
                  return (
                    <li key={r.id} className="rounded-2xl p-4 text-sm ring-1 ring-line">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-ink">{r.name}</span>
                        {from ? <Badge tone={r.clash || r.overdue ? "danger" : "success"}>{r.clash ? "Dolu" : r.overdue ? "İade edilmedi" : "Boş"}</Badge> : r.overdue ? <Badge tone="danger">İadesi gecikti</Badge> : held ? <Badge tone="warning">Müşteride</Badge> : <Badge tone="success">Mağazada</Badge>}
                      </div>
                      <p className="mt-1 text-xs text-muted">
                        {from && r.clash ? <Link href={`/isletme/rezervasyonlar/${r.clash.id}`} className="hover:text-brand">{r.clash.customer ?? r.clash.title} · {formatDate(r.clash.startsAt, dm)}–{formatDate(r.clash.endsAt, dm)}</Link>
                          : held ? <Link href={`/isletme/rezervasyonlar/${held.id}`} className="hover:text-brand">{held.customer ?? held.title} · dönüş {formatDate(held.endsAt, dm)}</Link>
                          : r.next ? <>Sıradaki: <Link href={`/isletme/rezervasyonlar/${r.next.id}`} className="hover:text-brand">{r.next.customer ?? r.next.title} · {formatDate(r.next.startsAt, dm)}</Link></>
                          : "İleri tarihli kaydı yok"}
                      </p>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </Card>
      )}

      <Card>
        <CardHeader title={step ? `${step.label} bekleyenler (${list.length})` : `Devam eden işler (${list.length})`} icon="ClipboardList" />
        <nav aria-label="Adımlar" className="flex gap-2 overflow-x-auto px-5 pb-4">
          {[{ key: "", label: "Hepsi" }, ...sheet.steps].map((x) => {
            const n = x.key ? jobs.filter((j) => j.next!.key === x.key).length : jobs.length;
            const active = (step?.key ?? "") === x.key;
            return <Link key={x.key} href={x.key ? `?adim=${x.key}` : "/isletme/isler"} aria-current={active ? "page" : undefined} className={cn("shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold", active ? "brand-gradient text-white" : "bg-white text-ink ring-1 ring-line")}>{x.label} ({n})</Link>;
          })}
        </nav>
        {list.length === 0 ? (
          <EmptyState icon="CheckCircle2" title={step ? "Bu adımda bekleyen iş yok" : "Devam eden iş yok"} text="Kesinleşen rezervasyonlar burada kendiliğinden listelenir ve adım adım izlenir." />
        ) : (
          <ul className="divide-y divide-line px-5 pb-3">
            {list.map((j) => {
              const n = j.next!;
              const rd = relativeDue(n.due);
              return (
                <li key={j.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3 text-sm">
                  <span className="w-full shrink-0 text-xs text-muted sm:w-24 sm:text-sm">{formatDate(j.startsAt, { ...dm, year: "numeric" })}</span>
                  <span className="min-w-0 flex-1 basis-full sm:basis-56">
                    <Link href={`/isletme/rezervasyonlar/${j.id}`} className="font-semibold text-ink hover:text-brand">{j.title}</Link>
                    <span className="block text-xs text-muted">{[j.customer, j.resource].filter(Boolean).join(" · ")}</span>
                    <span className="mt-1.5 flex items-center gap-2 text-xs text-muted"><span className="h-1.5 w-28 overflow-hidden rounded-full bg-powder"><span className="block h-full rounded-full bg-brand" style={{ width: `${(j.doneCount / j.states.length) * 100}%` }} /></span>{j.doneCount}/{j.states.length}</span>
                  </span>
                  <span className="min-w-0 max-sm:flex-1"><span className="block text-xs text-muted">Sıradaki adım</span><span className="block font-medium text-ink">{n.label}</span></span>
                  {rd && <Badge tone={rd.tone}>{rd.label}</Badge>}
                  {canEdit && <StepButton id={j.id} step={n.key} to="done" label={`${j.title}, ${n.label}: tamamlandı`} className="inline-flex shrink-0 items-center gap-1 rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-success hover:bg-green-100"><Icon name="Check" className="size-3.5" />Tamamlandı</StepButton>}
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}
