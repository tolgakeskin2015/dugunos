import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Donut, ProgressBar } from "@/components/ui/charts";
import { EmptyState } from "@/components/ui/empty-state";
import { InvitingFirms } from "@/components/couple/inviting-firms";
import { Icon } from "@/components/ui/icon";
import { countdown } from "@/lib/budget";
import { formatDate, formatTime, relativeDue, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { buildSuggestions, stageSuggestions } from "@/lib/suggestions";
import { toggleTask } from "@/server/actions/couple";
import { hasCoupleScope, requireCouple } from "@/server/authz";
import { getBudgetData, getDashboardExtras, getProject, getTasks, readiness } from "@/server/queries/couple";
import { getSiteContent } from "@/server/queries/public";
import { db } from "@/db";
import { sql } from "drizzle-orm";
import { dayPlanItems, giftRecords, guests, invitations, realWeddings } from "@/db/schema";
import { eq } from "drizzle-orm";
import { listCoupleRequests } from "@/server/queries/quotes";
import { listPublicPackages } from "@/server/queries/catalog";
import { formatMoney } from "@/lib/package-kinds";
import { REQUEST_STATUS } from "@/lib/quotes";
import { PACKAGE_TIERS } from "@/lib/catalog";
import { responsiveImg } from "@/lib/responsive-image";
import { mediaImg } from "@/lib/media-variants";

type Tile = { label: string; slug: string; image: string; icon: string };

export default async function CoupleOverview({ searchParams }: { searchParams: Promise<{ yetki?: string; hosgeldin?: string }> }) {
  const sp = await searchParams;
  const base = await requireCouple();
  const ctx = { ...base, projectId: base.projectId! };
  const canBudget = hasCoupleScope(ctx, "budget") || ctx.scopes.some((x) => x.startsWith("budget:"));
  const canTasks = hasCoupleScope(ctx, "tasks");
  const [{ project, cityName, districtName }, tasks, budget, extras, tiles, [{ n: guestTotal }], [stage]] = await Promise.all([
    getProject(ctx),
    canTasks ? getTasks(ctx) : Promise.resolve([]),
    canBudget ? getBudgetData(ctx) : Promise.resolve(null),
    getDashboardExtras(ctx),
    getSiteContent<Tile[]>("home.categoryTiles"),
    db.select({ n: sql<number>`coalesce(sum(${guests.partySize}),0)`.mapWith(Number) }).from(guests).where(eq(guests.projectId, ctx.projectId)),
    db
      .select({
        dayPlan: sql<number>`(select count(*)::int from ${dayPlanItems} where ${dayPlanItems.projectId} = ${ctx.projectId})`,
        gifts: sql<number>`(select count(*)::int from ${giftRecords} where ${giftRecords.projectId} = ${ctx.projectId})`,
        photoSharing: sql<boolean | null>`(select ${invitations.photoUploadEnabled} from ${invitations} where ${invitations.projectId} = ${ctx.projectId} limit 1)`,
        story: sql<boolean>`exists (select 1 from ${realWeddings} where ${realWeddings.coupleId} = ${ctx.coupleId})`,
      })
      .from(sql`(select 1) as x`),
  ]);
  const canOffers = hasCoupleScope(ctx, "offers");
  const [recentRequests, nearbyPackages] = await Promise.all([
    canOffers ? listCoupleRequests(ctx.coupleId).then((r) => r.slice(0, 3)) : Promise.resolve([]),
    listPublicPackages({ cityId: project.cityId ?? undefined, limit: 3 }).then(async (r) => (r.length ? r : listPublicPackages({ limit: 3 }))),
  ]);
  const cd = countdown(project.weddingDate, project.weddingTime ?? "20:00");
  const ready = readiness(tasks);
  const today = todayISO();
  const openTasks = tasks.filter((t) => t.status !== "done");
  const shownTasks = [...tasks.filter((t) => t.status === "done").slice(-3), ...openTasks].slice(0, 7);
  const overdue = openTasks.filter((t) => t.dueDate && t.dueDate < today).length;
  const daysToWedding = project.weddingDate ? Math.round((Date.parse(`${project.weddingDate}T12:00:00+03:00`) - Date.parse(`${today}T12:00:00+03:00`)) / 86400_000) : null;
  const general = budget ? buildSuggestions({ summary: budget.summary, overdueTasks: overdue, hasDate: !!project.weddingDate, partnerCount: extras.partnerCount, guestCount: guestTotal, plannedGuests: project.guestCount }) : [];
  // Sıra: uyarılar, düğün takvimine göre zamanı gelen araçlar, diğer öneriler
  const suggestions = [
    ...general.filter((x) => x.tone === "warning"),
    ...stageSuggestions({ daysToWedding, dayPlanItems: Number(stage.dayPlan), photoSharing: stage.photoSharing, giftRecords: Number(stage.gifts), hasRealWedding: Boolean(stage.story), isPartner: ctx.role === "partner", canWeddingDay: hasCoupleScope(ctx, "wedding_day") }),
    ...general.filter((x) => x.tone !== "warning"),
  ];

  // Takvim: randevular + ödeme tarihleri + adım tarihleri (gerçek verilerden)
  const agenda = [
    ...extras.appointments.map((a) => ({ date: a.startsAt.toISOString().slice(0, 10), title: a.title, sub: `${a.businessName} – ${formatTime(a.startsAt)}`, icon: "CalendarCheck" })),
    ...(budget?.expenses ?? [])
      .filter((e) => e.status !== "cancelled" && e.dueDate && e.dueDate >= today)
      .map((e) => ({ date: e.dueDate!, title: `Ödeme: ${e.title}`, sub: e.vendorName ?? "Ödeme tarihi", icon: "CreditCard" })),
    ...openTasks.filter((t) => t.dueDate && t.dueDate >= today).map((t) => ({ date: t.dueDate!, title: t.title, sub: "Planlama adımı", icon: "ListChecks" })),
  ]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4);

  const sum = budget?.summary;
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      {sp.yetki === "yok" && <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">Bu bölümü görüntüleme yetkiniz yok. Erişim için eşlerden biriyle iletişime geçin.</p>}

      {/* Karşılama + geri sayım */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_300px]">
        <Card className="relative overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img {...responsiveImg("/images/panel-cift.webp", "55vw")} alt="" className="absolute inset-y-0 right-0 hidden h-full w-[55%] object-cover md:block" />
          <div className="absolute inset-y-0 right-0 hidden w-[55%] bg-gradient-to-r from-white via-white/40 to-transparent md:block" />
          <div className="relative p-6 md:max-w-[56%]">
            <h1 className="font-display text-[32px] leading-tight font-semibold text-plum">Merhaba {ctx.coupleName} 👋</h1>
            <p className="mt-1 text-lg text-ink">
              {cd ? (
                cd.past ? (
                  "Düğün tarihiniz geride kaldı. Mutluluklar!"
                ) : (
                  <>
                    Hayalinizdeki düğüne <strong>{cd.days} gün</strong> kaldı.
                  </>
                )
              ) : (
                <Link href="/panel/ayarlar#plan" className="text-brand underline">
                  Düğün tarihinizi belirleyin
                </Link>
              )}
            </p>
            {canTasks && (
              <div className="mt-5 rounded-2xl border border-line bg-white/90 p-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-semibold text-ink">Hazırlık Durumunuz</span>
                  <span className="text-3xl font-bold text-brand">%{ready}</span>
                </div>
                <ProgressBar value={ready} className="mt-2" />
                <p className="mt-1.5 text-xs text-muted">
                  {tasks.filter((t) => t.status === "done").length} / {tasks.filter((t) => t.status !== "skipped").length} planlama adımı tamamlandı
                </p>
              </div>
            )}
          </div>
        </Card>
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <Icon name="CalendarHeart" className="size-9 text-brand" strokeWidth={1.5} />
            <div>
              <p className="text-sm text-muted">Düğün Tarihiniz</p>
              <p className="text-xl font-semibold text-ink">{project.weddingDate ? formatDate(project.weddingDate) : "Belirlenmedi"}</p>
              {(cityName || districtName) && <p className="text-xs text-muted">{[districtName, cityName].filter(Boolean).join(", ")}</p>}
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              [cd?.days, "Gün"],
              [cd?.hours, "Saat"],
              [cd?.minutes, "Dakika"],
            ].map(([v, l]) => (
              <div key={l as string} className="rounded-xl border border-line py-2">
                <p className="text-2xl font-bold text-brand">{v ?? "—"}</p>
                <p className="text-xs text-muted">{l}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <InvitingFirms coupleId={ctx.coupleId} sinceDays={30} />

      {/* Kategori karoları */}
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-10">
        {tiles.slice(0, 9).map((t) => (
          <Link key={t.slug} href={`/kategori/${t.slug}`} className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-card)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...responsiveImg(t.image, "(min-width: 1024px) 160px, 33vw")} alt="" className="aspect-[5/3] w-full object-cover" loading="lazy" decoding="async" />
            <span className="block px-1.5 py-2 text-center text-[13px] leading-tight font-semibold text-ink">{t.label}</span>
          </Link>
        ))}
        <Link href="/kategoriler" className="flex flex-col items-center justify-center gap-1 rounded-2xl border border-line bg-white p-3 text-center text-sm font-semibold text-ink hover:bg-powder-50">
          <Icon name="LayoutGrid" className="size-7 text-brand" /> Tüm Kategoriler <Icon name="ArrowRight" className="size-4 text-brand" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* Planlama adımları */}
        {canTasks && (
          <Card className="xl:col-span-4">
            <CardHeader title="Düğün Planlama Adımlarım" icon="ClipboardList" action={{ label: "Tümünü Gör", href: "/panel/planlama" }} />
            {shownTasks.length === 0 ? (
              <EmptyState compact icon="ListChecks" title="Henüz adım yok" text="Planlama adımlarınızı ekleyin." action={<ButtonLink href="/panel/planlama" size="sm">Adım Ekle</ButtonLink>} />
            ) : (
              <ul className="px-3 pb-4">
                {shownTasks.map((t) => {
                  const rel = t.status === "done" ? null : relativeDue(t.dueDate);
                  return (
                    <li key={t.id} className={`flex items-center gap-3 rounded-xl px-2 py-2 ${rel?.label === "Bugün" ? "bg-brand-50" : ""}`}>
                      <form action={toggleTask}>
                        <input type="hidden" name="id" value={t.id} />
                        <button aria-label={t.status === "done" ? "Tamamlanmadı olarak işaretle" : "Tamamlandı olarak işaretle"} className="grid">
                          <Icon name={t.status === "done" ? "CheckCircle2" : "Circle"} className={`size-6 ${t.status === "done" ? "text-success" : "text-brand"}`} />
                        </button>
                      </form>
                      <span className={`flex-1 text-[15px] ${t.status === "done" ? "text-muted line-through decoration-muted/40" : "text-ink"}`}>{t.title}</span>
                      {rel && <Badge tone={rel.tone}>{rel.label}</Badge>}
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        )}

        {/* Bütçe */}
        {sum && (
          <Card className="xl:col-span-3">
            <CardHeader title="Bütçe Takibim" icon="Wallet" />
            <div className="flex flex-col items-center gap-4 px-5 pb-5 sm:flex-row xl:flex-col">
              <Donut
                size={160}
                segments={[
                  { value: sum.spent, color: "#FF005E", label: "Harcanan" },
                  { value: sum.planned, color: "#FF5FA3", label: "Planlanan" },
                  { value: Math.max(sum.available, 0), color: "#16834B", label: "Kalan" },
                ]}
              >
                <div>
                  <p className="text-base font-bold leading-tight text-ink">{formatTRY(sum.total)}</p>
                  <p className="text-xs text-muted">Toplam Bütçe</p>
                </div>
              </Donut>
              <div className="w-full space-y-2 text-sm">
                {[
                  ["Harcanan", sum.spent, "bg-brand"],
                  ["Planlanan", sum.planned, "bg-brand-soft"],
                  ["Kalan", sum.available, "bg-success"],
                ].map(([l, v, c]) => (
                  <div key={l as string} className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-ink">
                      <span className={`size-2.5 rounded-full ${c}`} />
                      {l}
                    </span>
                    <span className={`font-semibold ${(v as number) < 0 ? "text-red-700" : "text-ink"}`}>{formatTRY(v as number)}</span>
                  </div>
                ))}
                <ButtonLink href="/panel/butce" variant="outline" size="sm" className="mt-2 w-full">
                  Detaylı Bütçe Gör <Icon name="ArrowRight" className="size-4" />
                </ButtonLink>
              </div>
            </div>
          </Card>
        )}

        {/* Akıllı öneriler */}
        <Card className="xl:col-span-3">
          <CardHeader title="DüğünOS Akıllı Öneriler" icon="BrainCircuit" />
          <div className="px-5 pb-5">
            {suggestions.length === 0 ? (
              <p className="rounded-xl border border-line p-3 text-sm text-muted">Şu an için bir öneri yok. Planınız yolunda görünüyor.</p>
            ) : (
              <ul className="space-y-2">
                {suggestions.slice(0, 3).map((s, i) => (
                  <li key={i}>
                    <Link href={s.href} className={`block rounded-xl border p-3 text-sm ${s.tone === "warning" ? "border-amber-200 bg-amber-50/60 text-amber-900" : "border-line text-ink hover:bg-powder-50"}`}>
                      {s.text}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-[11px] text-muted">Öneriler planınızdaki verilerden üretilir. Daha fazlası için <Link href="/panel/asistan" className="text-brand hover:underline">Akıllı Asistan</Link>.</p>
          </div>
        </Card>

        {/* Hızlı işlemler */}
        <Card className="xl:col-span-2">
          <CardHeader title="Hızlı İşlemler" icon="Sparkles" />
          <div className="grid grid-cols-2 gap-2 px-4 pb-4">
            {[
              ["Teklif Al", "FileText", "/panel/teklifler"],
              ["Harcama Ekle", "Receipt", "/panel/butce#harcama-ekle"],
              ["Misafir Ekle", "UserPlus", "/panel/misafirler"],
              ["Ödemelerim", "CreditCard", "/panel/odemeler"],
            ].map(([l, i, h]) => (
              <Link key={l} href={h} className="flex flex-col items-center gap-1.5 rounded-xl border border-line px-2 py-3 text-center text-[13px] font-medium text-ink hover:border-brand/40 hover:bg-powder-50">
                <Icon name={i} className="size-6 text-brand" />
                {l}
              </Link>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <Card className="xl:col-span-5">
          <CardHeader title="Son Tekliflerim" icon="FileText" action={{ label: "Tüm Teklifler", href: "/panel/teklifler" }} />
          {recentRequests.length === 0 ? (
            <EmptyState
              compact
              icon="Gavel"
              title="Henüz teklif talebiniz yok"
              text="İhtiyacınızı bir kez yazın; bölgenizdeki doğrulanmış işletmeler size teklif göndersin, siz yan yana karşılaştırın."
              action={<ButtonLink href="/panel/teklifler" size="sm">Teklif iste</ButtonLink>}
            />
          ) : (
            <ul className="divide-y divide-line px-5 pb-3">
              {recentRequests.map((r) => (
                <li key={r.id}>
                  <Link href={`/panel/teklifler/${r.id}`} className="flex items-center justify-between gap-3 py-3 hover:text-brand">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-ink">{r.category} · {r.city}</span>
                      <span className="text-xs text-muted">{r.invited} işletmeye iletildi · {formatDate(r.createdAt, { day: "numeric", month: "short" })}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      <Badge tone={r.bids > 0 ? "brand" : "neutral"}>{r.bids} teklif</Badge>
                      <Badge tone={REQUEST_STATUS[r.status]?.tone ?? "neutral"}>{REQUEST_STATUS[r.status]?.label ?? r.status}</Badge>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="xl:col-span-4">
          <CardHeader title="Evlilik Paketleri" icon="Gift" action={{ label: "Tüm Paketler", href: "/paketler" }} />
          {nearbyPackages.length === 0 ? (
            <EmptyState compact icon="Package" title="Henüz yayında paket yok" text="Doğrulanmış işletmeler paket yayımladıkça gerçek fiyatlarıyla burada listelenir. Beklemeden teklif isteyebilirsiniz." action={<ButtonLink href="/panel/teklifler" size="sm" variant="outline">Teklif iste</ButtonLink>} />
          ) : (
            <ul className="divide-y divide-line px-5 pb-3">
              {nearbyPackages.map((p) => (
                <li key={p.id}>
                  <Link href={`/paketler/${p.id}`} className="flex items-center justify-between gap-3 py-3 hover:text-brand">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {p.image && <img {...mediaImg(p.image, "48px")} alt="" loading="lazy" className="size-12 shrink-0 rounded-xl object-cover" />}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink">{p.name}</span>
                      <span className="block truncate text-xs text-muted">{p.kind ? p.kindLabel : (PACKAGE_TIERS[p.tier as keyof typeof PACKAGE_TIERS] ?? "Paket")} · {p.businessName}, {p.city}</span>
                    </span>
                    <span className="shrink-0 text-sm font-bold text-plum">{p.price.amount ? formatMoney(p.price.amount, p.price.currency) : "Teklifle"}{p.price.amount && p.price.from ? "+" : ""}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card className="xl:col-span-3">
          <CardHeader title="Takvimim" icon="Calendar" />
          {agenda.length === 0 ? (
            <EmptyState compact icon="Calendar" title="Yaklaşan etkinlik yok" text="Randevular, ödeme tarihleri ve planlama adımları burada görünür." />
          ) : (
            <ul className="space-y-2 px-4 pb-4">
              {agenda.map((a, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="grid w-12 shrink-0 rounded-xl bg-powder-50 py-1.5 text-center leading-tight">
                    <span className="text-lg font-bold text-brand">{formatDate(a.date, { day: "numeric" })}</span>
                    <span className="text-xs text-ink">{formatDate(a.date, { month: "short" })}</span>
                  </span>
                  <span className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-line px-3 py-2">
                    <Icon name={a.icon} className="size-5 shrink-0 text-brand" />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-ink">{a.title}</span>
                      <span className="block truncate text-xs text-muted">{a.sub}</span>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
