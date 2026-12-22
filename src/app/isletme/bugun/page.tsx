import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { ModuleHeader } from "@/components/panel/module-tabs";
import { formatDate, formatTime, relativeDue, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { STATUS_LABELS, STATUS_TONES, type ReservationStatus } from "@/lib/reservation-flow";
import { PAY_METHOD, fillTemplate, waLink, waPhone, waTemplatesFromSettings } from "@/lib/venue";
import { toggleBusinessTask } from "@/server/actions/business";
import { markSchedulePaid } from "@/server/actions/venue";
import { StepButton } from "@/components/business/job-steps";
import { vehicleAlerts } from "@/lib/vehicle";
import { FOLLOW } from "@/lib/order-calc";
import { followItems, jobsForToday, vehiclesOf } from "@/server/queries/job-sheets";
import { professionOf } from "@/server/queries/profession";
import { requireBusiness } from "@/server/authz";
import { todayBoard } from "@/server/queries/today";

export const metadata = { title: "Bugün" };
const APPT: Record<string, string> = { meeting: "Görüşme", fitting: "Prova", tasting: "Tadım", signing: "Sözleşme imzası", shoot: "Çekim" };
const shift = (day: string, n: number) => new Date(Date.parse(`${day}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
const ago = (d: Date) => {
  const n = Math.floor((Date.now() - d.getTime()) / 864e5);
  return n < 1 ? "bugün" : `${n} gün önce`;
};

function Empty({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-2 px-5 pb-5 text-sm text-muted"><Icon name="CheckCircle2" className="size-4 shrink-0 text-success" />{children}</p>;
}

function Contact({ phone, text, name }: { phone: string | null; text: string; name: string }) {
  if (!phone) return <span className="shrink-0 text-xs text-muted">Telefon yok</span>;
  return (
    <span className="flex shrink-0 gap-1.5">
      <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} aria-label={`${name}: ara`} className="grid size-9 place-items-center rounded-full bg-powder-50 text-brand hover:bg-powder"><Icon name="Phone" className="size-4" /></a>
      {waPhone(phone) && <a href={waLink(phone, text)} target="_blank" rel="noopener noreferrer" aria-label={`${name}: WhatsApp'tan yaz`} className="grid size-9 place-items-center rounded-full bg-green-50 text-success hover:bg-green-100"><Icon name="MessageSquare" className="size-4" /></a>}
    </span>
  );
}

export default async function TodayPage({ searchParams }: { searchParams: Promise<{ gun?: string }> }) {
  const ctx = await requireBusiness();
  const { gun } = await searchParams;
  const today = todayISO();
  const day = gun && /^\d{4}-\d{2}-\d{2}$/.test(gun) && !Number.isNaN(Date.parse(gun)) ? gun : today;
  const finance = ctx.role !== "staff";
  const prof = await professionOf(ctx.business);
  const follow = FOLLOW[prof.key];
  const [b, vehicles, open, prep] = await Promise.all([todayBoard(ctx.businessId, day, { finance }), prof.key === "ulasim" ? vehiclesOf(ctx.businessId) : [], follow?.dueLabel ? followItems(ctx.businessId, prof.key) : [], jobsForToday(ctx.businessId, prof.key, day)]);
  const due = open.filter((x) => x.day && x.day <= shift(day, 3));
  const papers = vehicles.flatMap((v) => vehicleAlerts(v.details, today).map((a) => ({ ...a, vehicle: v.name })));
  const expiring = new Set(prep.options.map((o) => o.id));
  const waiting = b.options.filter((o) => !expiring.has(o.id));
  const tpl = waTemplatesFromSettings(ctx.business.settings);
  const biz = ctx.business.displayName;
  const hello = (n: string | null) => `Merhaba ${n ?? ""}, ${biz} olarak size ulaşmak istedik.`.replace(" ,", ",");
  const jobs = [
    ...b.jobs.map((j) => ({ key: j.id, time: `${formatTime(j.startsAt)}–${formatTime(j.endsAt)}`, at: j.startsAt.getTime(), title: j.title, sub: [j.resource, j.guestCount ? `${j.guestCount} kişi` : null, j.customer].filter(Boolean).join(" · "), href: `/isletme/rezervasyonlar/${j.id}`, badge: <Badge tone={STATUS_TONES[j.status as ReservationStatus]}>{STATUS_LABELS[j.status as ReservationStatus]}</Badge>, phone: j.phone, name: j.customer })),
    ...b.appts.map((a) => ({ key: a.id, time: formatTime(a.startsAt), at: a.startsAt.getTime(), title: a.title, sub: a.customer ?? "", href: null, badge: <Badge tone="neutral">{APPT[a.kind] ?? a.kind}</Badge>, phone: a.phone, name: a.customer })),
  ].sort((x, y) => x.at - y.at);
  const call = b.quotes.length + b.leads.length + waiting.length + prep.options.length;
  const dueTotal = b.due.reduce((a, d) => a + d.amount, 0);

  return (
    <div className="mx-auto max-w-[1200px] space-y-5">
      <ModuleHeader icon="CalendarDays" title={day === today ? "Bugün" : formatDate(day, { day: "numeric", month: "long" })} text={formatDate(day, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}>
        <Link href={`?gun=${shift(day, -1)}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Önceki gün"><Icon name="ChevronLeft" className="size-4" /></Link>
        {day !== today && <Link href="/isletme/bugun" className={buttonClass("outline", "sm")}>Bugüne dön</Link>}
        <Link href={`?gun=${shift(day, 1)}`} className="rounded-full border border-line bg-white p-2 hover:bg-powder-50" aria-label="Sonraki gün"><Icon name="ChevronRight" className="size-4" /></Link>
      </ModuleHeader>

      <div className="flex flex-wrap gap-2">
        <Link href="/isletme/takvim#yeni" className={buttonClass("primary", "sm")}><Icon name="Plus" className="size-4" />İş ekle</Link>
        <Link href="/isletme/musteriler#yeni" className={buttonClass("outline", "sm")}><Icon name="UserPlus" className="size-4" />Müşteri ekle</Link>
        {finance && <Link href="/isletme/finans/kasa#giren" className={buttonClass("outline", "sm")}><Icon name="ArrowDown" className="size-4" />Para girdi</Link>}
        {finance && <Link href="/isletme/finans/kasa#cikan" className={buttonClass("outline", "sm")}><Icon name="ArrowUp" className="size-4" />Para çıktı</Link>}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="space-y-5">
          <Card>
            <CardHeader title={`Günün işleri (${jobs.length})`} icon="CalendarCheck" action={{ label: "Takvim", href: "/isletme/takvim" }} />
            {jobs.length === 0 ? (
              <Empty>Bu gün için kayıtlı iş veya randevu yok.</Empty>
            ) : (
              <ul className="space-y-2 px-5 pb-5">
                {jobs.map((j) => (
                  <li key={j.key} className="flex items-center gap-3 rounded-xl border-l-4 border-brand bg-ivory px-3 py-2.5">
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted">{j.time} {j.badge}</span>
                      {j.href ? <Link href={j.href} className="mt-0.5 block font-semibold text-ink hover:text-brand">{j.title}</Link> : <span className="mt-0.5 block font-semibold text-ink">{j.title}</span>}
                      {j.sub && <span className="block text-xs text-muted">{j.sub}</span>}
                    </span>
                    {j.phone && <Contact phone={j.phone} name={j.name ?? j.title} text={hello(j.name)} />}
                  </li>
                ))}
              </ul>
            )}
          </Card>
          {due.length > 0 && (
            <Card>
              <CardHeader title={`${follow.title} (${due.length})`} icon={follow.icon} action={{ label: "Hepsi", href: "/isletme/isler#takip" }} />
              <ul className="divide-y divide-line px-5 pb-3 text-sm">
                {due.slice(0, 10).map((x, i) => {
                  const rd = relativeDue(x.day);
                  return <li key={i} className="flex items-center gap-3 py-2.5"><span className="min-w-0 flex-1"><Link href={`/isletme/rezervasyonlar/${x.id}`} className="block font-medium text-ink hover:text-brand">{x.what}</Link><span className="block text-xs text-muted">{[x.title, x.note].filter(Boolean).join(" · ")}</span></span>{rd && <Badge tone={rd.tone}>{rd.label}</Badge>}</li>;
                })}
              </ul>
            </Card>
          )}
          {papers.length > 0 && (
            <Card>
              <CardHeader title={`Araç belgeleri (${papers.length})`} icon="Car" action={{ label: "Araçlar", href: "/isletme/isler#araclar" }} />
              <ul className="divide-y divide-line px-5 pb-3 text-sm">
                {papers.map((a) => <li key={`${a.vehicle}-${a.key}`} className="flex items-center gap-3 py-2.5"><span className="min-w-0 flex-1"><span className="block font-medium text-ink">{a.vehicle}: {a.label}</span><span className="block text-xs text-muted">{formatDate(a.day)}</span></span><Badge tone={a.expired ? "danger" : "warning"}>{a.expired ? "Süresi geçti" : relativeDue(a.day)?.label}</Badge></li>)}
              </ul>
            </Card>
          )}
          {prep.steps.length > 0 && (
            <Card>
              <CardHeader title={`Sırası gelen iş adımları (${prep.steps.length})`} icon="ClipboardList" action={{ label: "İş takibi", href: "/isletme/isler" }} />
              <ul className="divide-y divide-line px-5 pb-3">
                {prep.steps.slice(0, 10).map((j) => {
                  const rd = relativeDue(j.next!.due);
                  return (
                    <li key={j.id} className="flex items-center gap-3 py-2.5 text-sm">
                      {ctx.role !== "accountant" && <StepButton id={j.id} step={j.next!.key} to="done" label={`${j.title}, ${j.next!.label}: tamamlandı`} className="grid size-6 shrink-0 place-items-center rounded-full border-2 border-line hover:border-success hover:text-success"><Icon name="Check" className="size-3.5 opacity-40" /></StepButton>}
                      <span className="min-w-0 flex-1"><span className="block font-medium text-ink">{j.next!.label}</span><Link href={`/isletme/rezervasyonlar/${j.id}`} className="block truncate text-xs text-muted hover:text-brand">{j.title}</Link></span>
                      {rd && <Badge tone={rd.tone}>{rd.label}</Badge>}
                    </li>
                  );
                })}
              </ul>
            </Card>
          )}
          <Card>
            <CardHeader title={`Yapılacak görevler (${b.tasks.length})`} icon="ListChecks" action={{ label: "Görev ekle", href: "/isletme/operasyon" }} />
            {b.tasks.length === 0 ? (
              <Empty>Tarihi gelmiş açık görev yok.</Empty>
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {b.tasks.map((t) => {
                  const rd = t.dueAt ? relativeDue(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(t.dueAt)) : null;
                  return (
                    <li key={t.id} className="flex items-center gap-3 py-2.5 text-sm">
                      <form action={toggleBusinessTask} className="leading-none"><input type="hidden" name="id" value={t.id} /><button aria-label={`${t.title}: tamamlandı`} className="grid size-6 place-items-center rounded-full border-2 border-line hover:border-success hover:text-success"><Icon name="Check" className="size-3.5 opacity-40" /></button></form>
                      <span className="min-w-0 flex-1"><span className="block text-ink">{t.title}</span>{t.firstName && <span className="text-xs text-muted">{t.firstName}</span>}</span>
                      {rd && <Badge tone={rd.tone}>{rd.label}</Badge>}
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        </div>

        <div className="space-y-5">
          {finance && (
            <Card>
              <CardHeader title={b.due.length ? `Alınacak ödemeler · ${formatTRY(dueTotal)}` : "Alınacak ödemeler"} icon="Wallet" action={{ label: "Ödeme planı", href: "/isletme/finans/odeme-plani" }} />
              {b.due.length === 0 ? (
                <Empty>Önümüzdeki 3 gün için vadesi gelen veya geciken ödeme yok.</Empty>
              ) : (
                <ul className="divide-y divide-line px-5 pb-3">
                  {b.due.map((d) => {
                    const rd = relativeDue(d.dueDate);
                    const text = fillTemplate(tpl.payment, { musteri: d.customerName, isletme: biz, etkinlik: d.resTitle, vade: formatDate(d.dueDate), tutar: formatTRY(d.amount) });
                    return (
                      <li key={d.id} className="py-3 text-sm">
                        <div className="flex items-center gap-3">
                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-center gap-2"><span className="font-semibold text-ink">{formatTRY(d.amount)}</span>{rd && <Badge tone={rd.tone}>{rd.label}</Badge>}</span>
                            <span className="block text-ink">{d.customerName ?? d.resTitle ?? "Müşteri"}</span>
                            <span className="block text-xs text-muted">{d.label}{d.resTitle ? ` · ${d.resTitle}` : ""}</span>
                          </span>
                          <Contact phone={d.customerPhone} name={d.customerName ?? "Müşteri"} text={text} />
                        </div>
                        <form action={markSchedulePaid} className="mt-2 flex flex-wrap items-center gap-2">
                          <input type="hidden" name="id" value={d.id} />
                          <select name="method" aria-label="Nasıl alındı" className="h-8 rounded-full border border-line bg-white px-3 text-xs">{Object.entries(PAY_METHOD).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
                          <button className="h-8 rounded-full bg-green-50 px-3 text-xs font-semibold text-success hover:bg-green-100">Tahsil edildi</button>
                        </form>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Card>
          )}
          <Card>
            <CardHeader title={`Aranacak müşteriler (${call})`} icon="Phone" action={{ label: "Müşteriler", href: "/isletme/musteriler" }} />
            {call === 0 ? (
              <Empty>Sizden haber bekleyen müşteri görünmüyor.</Empty>
            ) : (
              <ul className="divide-y divide-line px-5 pb-3 text-sm">
                {prep.options.map((o) => {
                  const rd = relativeDue(o.until);
                  return (
                    <li key={o.id} className="flex items-center gap-3 py-2.5">
                      <span className="min-w-0 flex-1"><Link href={`/isletme/rezervasyonlar/${o.id}`} className="font-semibold text-ink hover:text-brand">{o.name ?? o.title}</Link><span className="flex flex-wrap items-center gap-2 text-xs text-muted">Opsiyon süresi doluyor{rd && <Badge tone={rd.tone}>{rd.label}</Badge>}</span></span>
                      <Contact phone={o.phone} name={o.name ?? o.title} text={hello(o.name)} />
                    </li>
                  );
                })}
                {waiting.map((o) => (
                  <li key={o.id} className="flex items-center gap-3 py-2.5">
                    <span className="min-w-0 flex-1"><Link href={`/isletme/rezervasyonlar/${o.id}`} className="font-semibold text-ink hover:text-brand">{o.name ?? o.title}</Link><span className="block text-xs text-muted">{o.status === "pending" ? "Opsiyonda, onay bekliyor" : "Kapora bekleniyor"} · {formatDate(o.startsAt, { day: "numeric", month: "long" })}</span></span>
                    <Contact phone={o.phone} name={o.name ?? o.title} text={hello(o.name)} />
                  </li>
                ))}
                {b.quotes.map((q) => (
                  <li key={q.id} className="flex items-center gap-3 py-2.5">
                    <span className="min-w-0 flex-1"><Link href={`/isletme/musteriler/${q.customerId}`} className="font-semibold text-ink hover:text-brand">{q.name}</Link><span className="block text-xs text-muted">Teklif {ago(q.since)} gönderildi · {q.title} · {formatTRY(q.total)}</span></span>
                    <Contact phone={q.phone} name={q.name} text={fillTemplate(tpl.quote, { musteri: q.name, isletme: biz, teklif: `"${q.title}" (${formatTRY(q.total)})` })} />
                  </li>
                ))}
                {b.leads.map((l) => (
                  <li key={l.id} className="flex items-center gap-3 py-2.5">
                    <span className="min-w-0 flex-1"><Link href={`/isletme/musteriler/${l.id}#teklif`} className="font-semibold text-ink hover:text-brand">{l.name}</Link><span className="block text-xs text-muted">{ago(l.since)} eklendi, teklif hazırlanmadı{l.eventDate ? ` · ${formatDate(l.eventDate, { day: "numeric", month: "long", year: "numeric" })}` : ""}</span></span>
                    <Contact phone={l.phone} name={l.name} text={hello(l.name)} />
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
