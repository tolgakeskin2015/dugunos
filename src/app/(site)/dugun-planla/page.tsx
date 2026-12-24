import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { DemoBadge } from "@/components/ui/badge";
import { PlanWizard } from "@/components/plan/plan-wizard";
import { PrintButton } from "@/components/plan/print-button";
import { cn } from "@/lib/cn";
import { ek } from "@/lib/tr-ek";
import { formatTRY } from "@/lib/money";
import { priceStats } from "@/lib/price-stats";
import { cityMarriage, TUIK_KAYNAK_URL, TUIK_YIL } from "@/lib/tuik";
import { AYLAR, buildBudget, buildRoadmap, daysBetween, DEFAULT_NEEDS, NEED_CATEGORY, parsePlanParams, planInsights } from "@/lib/wedding-plan";
import { SERVICE_NEEDS } from "@/lib/wedding-options";
import { getCoupleContext, getViewer } from "@/server/authz";
import { priceRows } from "@/server/queries/geo-seo";
import { getCategoryTree, getCities, getDistricts } from "@/server/queries/public";
import { searchBusinesses } from "@/server/queries/search";
import { mediaImg } from "@/lib/media-variants";

type SP = { searchParams: Promise<Record<string, string | string[] | undefined>> };

const PLAN_KEYS = ["tarih", "il", "ilce", "misafir", "butce", "hizmet", "konsept"];
const hasPlan = (sp: Record<string, unknown>) => !sp.duzenle && PLAN_KEYS.some((k) => sp[k]);

export async function generateMetadata({ searchParams }: SP): Promise<Metadata> {
  const sp = await searchParams;
  const personal = PLAN_KEYS.some((k) => sp[k]) || !!sp.duzenle;
  return {
    title: "Düğününü Planla: 30 Saniyede Ücretsiz Kişisel Düğün Planı",
    description:
      "Düğün tarihinizi, şehrinizi, misafir sayınızı ve bütçenizi girin; ay ay yapılacaklar listesi, kalem kalem bütçe dağılımı ve şehrinizdeki doğrulanmış firmalarla kişisel düğün planınızı hemen görün. Ücretsiz.",
    alternates: { canonical: "/dugun-planla" },
    robots: personal ? { index: false, follow: true } : undefined,
    openGraph: { title: "Düğününü Planla | DüğünOS", description: "30 saniyede ücretsiz kişisel düğün planı: ay ay yapılacaklar, bütçe dağılımı ve şehrinizdeki firmalar.", type: "website" },
  };
}

const needLabel = (k: string) => SERVICE_NEEDS.find((s) => s.key === k)?.label ?? k;
const fmtInt = (n: number) => new Intl.NumberFormat("tr-TR").format(n);
const fmtDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const fmtShort = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("tr-TR", { day: "numeric", month: "short", timeZone: "UTC" });

const BAR_COLORS = ["#FF005E", "#5A005B", "#FF5FA3", "#B3007A", "#8A3B8C", "#FF8CBE", "#3D0A3E", "#E0457F", "#C77DC9", "#FFB3D3"];

function toQuery(sp: Record<string, string | string[] | undefined>) {
  const q = new URLSearchParams();
  for (const k of PLAN_KEYS) for (const v of ([] as string[]).concat(sp[k] ?? [])) if (v) q.append(k, v);
  return q;
}

export default async function PlanWizardPage({ searchParams }: SP) {
  const sp = await searchParams;
  const [cities, viewer] = await Promise.all([getCities(), getViewer()]);
  const initial = {
    tarih: typeof sp.tarih === "string" ? sp.tarih : undefined,
    il: typeof sp.il === "string" ? sp.il : undefined,
    ilce: typeof sp.ilce === "string" ? sp.ilce : undefined,
    misafir: typeof sp.misafir === "string" ? sp.misafir : undefined,
    butce: typeof sp.butce === "string" ? sp.butce : undefined,
    hizmet: ([] as string[]).concat(sp.hizmet ?? []),
    konsept: typeof sp.konsept === "string" ? sp.konsept : undefined,
  };

  if (!hasPlan(sp)) return <Landing cities={cities} initial={initial} editing={!!sp.duzenle} />;

  const today = new Date();
  const todayIso = today.toISOString().slice(0, 10);
  const input = parsePlanParams(sp, today);
  const needs = input.needs.length ? input.needs : DEFAULT_NEEDS;
  const city = input.cityId ? cities.find((c) => c.id === input.cityId) ?? null : null;
  const [districtList, tree] = await Promise.all([city ? getDistricts(city.id) : Promise.resolve([]), getCategoryTree()]);
  const district = city && input.districtId ? districtList.find((d) => d.id === input.districtId) ?? null : null;
  const tuik = city ? cityMarriage(city.slug) : null;
  const roadmap = buildRoadmap({ ...input, needs }, today);
  const budget = buildBudget({ ...input, needs });
  const insights = planInsights({ ...input, topMonths: tuik?.topMonths, cityName: city?.name }, today);
  const daysLeft = input.date ? daysBetween(todayIso, input.date) : null;
  const totalTasks = roadmap.reduce((s, p) => s + p.tasks.length, 0);

  // Kategori kimlikleri (ana kategori ise alt kategorileriyle birlikte)
  const idsForSlug = (slug: string) => {
    for (const p of tree) {
      if (p.slug === slug) return [p.id, ...p.children.map((c) => c.id)];
      const c = p.children.find((x) => x.slug === slug);
      if (c) return [c.id];
    }
    return [];
  };

  const firmGroups = await Promise.all(
    needs
      .filter((n) => NEED_CATEGORY[n])
      .map(async (n) => {
        const { slug, icon } = NEED_CATEGORY[n];
        const categoryIds = idsForSlug(slug);
        if (!categoryIds.length || !city) return { need: n, slug, icon, items: [], total: 0 };
        const r = await searchBusinesses({ sirala: "onerilen", sayfa: 1, ilce: district?.id, tarih: input.date ?? undefined }, { categoryIds, cityId: city.id });
        return { need: n, slug, icon, items: r.items.slice(0, 3), total: r.total };
      }),
  );

  // Şehirdeki salonların kişi başı başlangıç fiyatları (yalnızca en az 3 farklı firma varsa)
  const salonIds = needs.includes("salon") && city ? idsForSlug("dugun-mekanlari") : [];
  const salonPrice = salonIds.length && city ? priceStats(await priceRows(salonIds, city.id)).find((p) => p.unit === "kisi") ?? null : null;

  const query = toQuery(sp);
  const saveHref = `/plan?${query}`;
  const editHref = `/dugun-planla?duzenle=1&${query}`;
  const isCouple = viewer?.accountType === "couple";
  const hasProject = isCouple ? !!(await getCoupleContext())?.projectId : false;
  const searchHref = (slug: string) => `/ara?${new URLSearchParams({ kategori: slug, ...(city ? { il: String(city.id) } : {}), ...(district ? { ilce: String(district.id) } : {}), ...(input.date ? { tarih: input.date } : {}) })}`;
  const firstSteps = roadmap.flatMap((p) => p.tasks).slice(0, 3);
  const weddingMonth = input.date ? AYLAR[Number(input.date.slice(5, 7)) - 1] : null;

  const saveCta = hasProject ? (
    <Link href="/panel/planlama" className="brand-gradient inline-flex h-12 items-center gap-2 rounded-full px-7 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgb(220_0_82/0.8)]">
      <Icon name="LayoutDashboard" className="size-4.5" /> Panelimdeki plana git
    </Link>
  ) : (
    <Link href={saveHref} className="brand-gradient inline-flex h-12 items-center gap-2 rounded-full px-7 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgb(220_0_82/0.8)]">
      <Icon name="Heart" className="size-4.5" /> {isCouple ? "Planımı panelime kaydet" : "Planımı ücretsiz kaydet"}
    </Link>
  );

  return (
    <div className="bg-gradient-to-b from-powder-50 via-ivory to-ivory pb-20">
      {/* ───────── Özet bandı ───────── */}
      <section className="relative overflow-hidden bg-plum text-white">
        <span aria-hidden className="absolute -top-24 -right-24 size-80 rounded-full bg-brand/30 blur-3xl" />
        <span aria-hidden className="absolute -bottom-32 left-1/4 size-72 rounded-full bg-[#FF5FA3]/20 blur-3xl" />
        <div className="relative mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
          <nav aria-label="Sayfa yolu" className="plan-no-print text-sm text-white/70">
            <Link href="/" className="hover:text-white">Ana Sayfa</Link> <span aria-hidden>/</span> <Link href="/dugun-planla" className="hover:text-white">Düğününü Planla</Link> <span aria-hidden>/</span> <span className="text-white">Planınız</span>
          </nav>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-[#FF5FA3] uppercase">
                <span className="h-px w-8 bg-[#FF5FA3]/60" /> Kişisel düğün planınız
              </p>
              <h1 className="mt-3 font-display text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl">
                {input.date ? (
                  <>
                    {fmtDate(input.date)}
                    <span className="block text-[#FF5FA3]">{daysLeft === 0 ? "Düğün günü bugün!" : `düğününüze ${fmtInt(daysLeft!)} gün var`}</span>
                  </>
                ) : (
                  <>
                    Düğün planınız hazır
                    <span className="block text-[#FF5FA3]">{totalTasks} adımlık yol haritası</span>
                  </>
                )}
              </h1>
              <p className="mt-4 max-w-xl text-white/80">
                {totalTasks} planlama adımı, {budget ? `${budget.rows.length} bütçe kalemi` : "bütçe kalemleri"} ve {city ? `${district ? `${district.name}, ` : ""}${city.name}` : "şehrinizdeki"} firmalarıyla, yalnızca sizin girdiğiniz bilgilere göre hazırlandı.
              </p>
              <div className="plan-no-print mt-6 flex flex-wrap items-center gap-3">
                {saveCta}
                <Link href={editHref} className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 px-5 text-sm font-semibold text-white hover:bg-white/10">
                  <Icon name="Pencil" className="size-4" /> Bilgileri değiştir
                </Link>
                <PrintButton />
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-3">
              {[
                { icon: "CalendarHeart", label: "Tarih", value: input.date ? fmtDate(input.date) : "Belli değil" },
                { icon: "MapPin", label: "Yer", value: city ? `${district ? `${district.name}, ` : ""}${city.name}` : "Seçilmedi" },
                { icon: "Users", label: "Misafir", value: input.guests ? `${fmtInt(input.guests)} kişi` : "Belli değil" },
                { icon: "Wallet", label: "Bütçe", value: input.budget ? formatTRY(input.budget) : "Belli değil" },
              ].map((x) => (
                <div key={x.label} className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <dt className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-white/70 uppercase">
                    <Icon name={x.icon} className="size-3.5" /> {x.label}
                  </dt>
                  <dd className="mt-1 font-display text-lg leading-snug font-semibold">{x.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* ───────── Öne çıkanlar ───────── */}
        <section aria-label="Planınızla ilgili notlar" className="-mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {insights.map((i) => (
            <div key={i.title} className="plan-print-break relative flex gap-3.5 rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)]">
              <span className={cn("grid size-10 shrink-0 place-items-center rounded-xl", i.tone === "warning" ? "bg-amber-50 text-amber-700" : i.tone === "success" ? "bg-green-50 text-success" : "bg-powder-50 text-brand")}>
                <Icon name={i.icon} className="size-5" />
              </span>
              <div>
                <p className="font-semibold text-ink">{i.title}</p>
                <p className="mt-0.5 text-sm text-muted">{i.text}</p>
              </div>
            </div>
          ))}
        </section>

        {/* ───────── İlk 3 adım ───────── */}
        {firstSteps.length > 0 && (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-plum">Hemen başlayın: ilk 3 adımınız</h2>
            <ol className="mt-4 grid gap-3 md:grid-cols-3">
              {firstSteps.map((t, i) => (
                <li key={t.title} className="plan-print-break flex items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-soft)]">
                  <span className="brand-gradient grid size-9 shrink-0 place-items-center rounded-full font-display text-base font-semibold text-white">{i + 1}</span>
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">{t.title}</p>
                    <p className="mt-0.5 text-sm text-muted">{t.dueDate ? `${fmtShort(t.dueDate)} tarihine kadar` : `Düğüne ${Math.round(t.offsetDays / 30)} ay kala`}</p>
                    {t.need && NEED_CATEGORY[t.need] && (
                      <Link href={searchHref(NEED_CATEGORY[t.need].slug)} className="plan-no-print mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">
                        {city ? `${ek(city.name, "de")}ki firmaları gör` : "Firmaları gör"} <Icon name="ArrowRight" className="size-3.5" />
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-start">
          {/* ───────── Yol haritası ───────── */}
          <section aria-labelledby="yol-haritasi">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.25em] text-brand uppercase">Ay ay yapılacaklar</p>
                <h2 id="yol-haritasi" className="mt-1 font-display text-2xl font-semibold text-plum sm:text-3xl">Düğün yol haritanız</h2>
              </div>
              <p className="text-sm text-muted">{totalTasks} adım</p>
            </div>
            <ol className="mt-6 space-y-5">
              {roadmap.map((p, pi) => (
                <li key={p.key} className="plan-print-break relative rounded-3xl border border-line bg-white p-5 shadow-[var(--shadow-soft)] sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className={cn("grid size-11 shrink-0 place-items-center rounded-2xl font-display text-lg font-semibold", pi === 0 ? "brand-gradient text-white" : "bg-powder-50 text-brand")}>{pi + 1}</span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">{p.label}</h3>
                      <p className="text-sm text-muted">{p.sub}</p>
                    </div>
                    {pi === 0 && <span className="ml-auto rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand">Şimdi</span>}
                  </div>
                  <ul className="mt-4 divide-y divide-line">
                    {p.tasks.map((t) => (
                      <li key={t.title} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-3">
                        <span aria-hidden className="grid size-5 shrink-0 place-items-center rounded-full border-2 border-brand/40" />
                        <span className="min-w-0 flex-1 basis-[calc(100%-2rem)] font-medium text-ink sm:basis-auto">{t.title}</span>
                        {t.late && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-800">Öne alındı</span>}
                        {t.dueDate && <span className="text-sm text-muted tabular-nums">{fmtShort(t.dueDate)}</span>}
                        {t.need && NEED_CATEGORY[t.need] && (
                          <Link href={searchHref(NEED_CATEGORY[t.need].slug)} className="plan-no-print text-sm font-semibold text-brand hover:underline" aria-label={`${t.title}: firmaları gör`}>
                            Firma bul
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
              {input.date && (
                <li className="flex items-center gap-4 rounded-3xl border border-brand/30 bg-brand-50 p-5 sm:p-6">
                  <span className="brand-gradient grid size-11 shrink-0 place-items-center rounded-2xl text-white">
                    <Icon name="Heart" className="size-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-plum">{fmtDate(input.date)}: Büyük gün</p>
                    <p className="text-sm text-muted">Panelinizdeki Düğün Günü aracıyla günün akışını saat saat hazırlayıp firmalarınızla paylaşabilirsiniz.</p>
                  </div>
                </li>
              )}
            </ol>
          </section>

          {/* ───────── Bütçe ───────── */}
          <aside className="space-y-5 lg:sticky lg:top-24" aria-labelledby="butce-dagilimi">
            <section className="plan-print-break rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
              <p className="text-xs font-semibold tracking-[0.25em] text-brand uppercase">Kalem kalem</p>
              <h2 id="butce-dagilimi" className="mt-1 font-display text-2xl font-semibold text-plum">Bütçe dağılımınız</h2>
              {budget ? (
                <>
                  <p className="mt-1 font-display text-3xl font-semibold text-ink">{formatTRY(budget.total)}</p>
                  <div className="mt-5 flex h-4 overflow-hidden rounded-full bg-line" role="img" aria-label="Bütçe kalemlerinin oransal dağılımı">
                    {budget.rows.map((r, i) => (
                      <span key={r.key} className="plan-bar h-full" style={{ width: `${r.pct}%`, background: BAR_COLORS[i % BAR_COLORS.length], ["--d" as string]: `${i * 60}ms` }} />
                    ))}
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {budget.rows.map((r, i) => (
                      <li key={r.key} className="flex items-center gap-3 text-sm">
                        <span aria-hidden className="size-3 shrink-0 rounded-full" style={{ background: BAR_COLORS[i % BAR_COLORS.length] }} />
                        <span className="min-w-0 flex-1 text-ink">{r.name}</span>
                        <span className="w-12 text-right text-muted tabular-nums">%{r.pct.toLocaleString("tr-TR")}</span>
                        <span className="w-28 text-right font-semibold text-ink tabular-nums">{formatTRY(r.amount)}</span>
                      </li>
                    ))}
                  </ul>
                  {budget.perGuest !== null && (
                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-powder-50 p-4">
                        <p className="text-xs font-semibold text-muted">Misafir başına toplam</p>
                        <p className="mt-1 font-display text-xl font-semibold text-plum">{formatTRY(budget.perGuest)}</p>
                      </div>
                      {budget.salonPerGuest !== null && (
                        <div className="rounded-2xl bg-powder-50 p-4">
                          <p className="text-xs font-semibold text-muted">Salon için kişi başı</p>
                          <p className="mt-1 font-display text-xl font-semibold text-plum">{formatTRY(budget.salonPerGuest)}</p>
                        </div>
                      )}
                    </div>
                  )}
                  {salonPrice && city && (
                    <div className="mt-3 rounded-2xl border border-line p-4 text-sm">
                      <p className="flex items-center gap-1.5 font-semibold text-ink">
                        <Icon name="BarChart3" className="size-4 text-brand" /> {ek(city.name, "de")}ki salonların kişi başı fiyatları
                      </p>
                      <p className="mt-1 text-muted">
                        DüğünOS&apos;taki {salonPrice.firms} salonun kendi girdiği başlangıç fiyatları {formatTRY(salonPrice.min)} ile {formatTRY(salonPrice.max)} arasında, ortanca {formatTRY(salonPrice.median)}.
                        {budget.salonPerGuest !== null &&
                          (budget.salonPerGuest >= salonPrice.median ? " Salon payınız ortancanın üzerinde." : budget.salonPerGuest >= salonPrice.min ? " Salon payınız aralığın içinde, ortancanın altında." : " Salon payınız en düşük başlangıç fiyatının altında; misafir sayısını veya dağılımı gözden geçirin.")}
                      </p>
                    </div>
                  )}
                  <p className="mt-4 text-xs leading-relaxed text-muted">
                    Tutarlar toplam bütçenizin seçtiğiniz hizmetlere göre <strong>oransal dağılımıdır</strong>, firma fiyatı değildir. Kaydettiğinizde her kalemi panelinizde dilediğiniz gibi değiştirebilirsiniz.
                  </p>
                </>
              ) : (
                <div className="mt-4 rounded-2xl bg-powder-50 p-5 text-sm">
                  <p className="text-muted">Toplam bütçenizi girerseniz kalem kalem dağılımı ve misafir başına düşen tutarı hesaplarız.</p>
                  <Link href={editHref} className="mt-3 inline-flex items-center gap-1 font-semibold text-brand hover:underline">
                    Bütçe ekle <Icon name="ArrowRight" className="size-3.5" />
                  </Link>
                </div>
              )}
            </section>

            {tuik && city && (
              <section className="plan-print-break rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-soft)]">
                <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Icon name="Activity" className="size-4 text-brand" /> {ek(city.name, "de")} düğün sezonu
                </p>
                <p className="mt-2 text-sm text-muted">
                  {TUIK_YIL} yılında {ek(city.name, "de")} {fmtInt(tuik.y2025)} çift evlendi. En yoğun aylar:
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {tuik.topMonths.slice(0, 3).map((m, i) => (
                    <span key={m} className={cn("rounded-full px-3 py-1 text-sm font-semibold", m === weddingMonth ? "brand-gradient text-white" : "bg-powder-50 text-plum")}>
                      {i + 1}. {m}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted">
                  Kaynak:{" "}
                  <a href={TUIK_KAYNAK_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-brand">
                    TÜİK evlenme istatistikleri
                  </a>
                </p>
              </section>
            )}
          </aside>
        </div>

        {/* ───────── Firmalar ───────── */}
        <section className="plan-no-print mt-14" aria-labelledby="firmalar">
          <p className="text-xs font-semibold tracking-[0.25em] text-brand uppercase">{city ? city.name : "Şehrinizde"}</p>
          <h2 id="firmalar" className="mt-1 font-display text-2xl font-semibold text-plum sm:text-3xl">İhtiyaçlarınıza uygun firmalar</h2>
          <p className="mt-1 max-w-2xl text-muted">
            Yalnızca belgeleri doğrulanmış işletmeler listelenir.{input.date ? " Takvimini DüğünOS'ta tutan firmalarda seçtiğiniz tarihin müsaitliği de dikkate alınır." : ""}
          </p>
          {!city ? (
            <div className="mt-6 rounded-3xl border border-line bg-white p-6 text-sm text-muted">
              Şehir seçerseniz o bölgedeki firmaları burada gösteririz.{" "}
              <Link href={editHref} className="font-semibold text-brand hover:underline">Şehir seçin</Link>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {firmGroups.map((g) => (
                <div key={g.need} className="flex flex-col rounded-3xl border border-line bg-white p-5 shadow-[var(--shadow-soft)]">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-powder-50 text-brand">
                      <Icon name={g.icon} className="size-5" />
                    </span>
                    <p className="font-semibold text-ink">{needLabel(g.need)}</p>
                    {g.total > 0 && <span className="ml-auto text-sm text-muted">{fmtInt(g.total)} firma</span>}
                  </div>
                  {g.items.length ? (
                    <ul className="mt-4 space-y-2">
                      {g.items.map((r) => (
                        <li key={r.id}>
                          <Link href={`/firma/${r.slug}`} className="flex items-center gap-3 rounded-2xl p-2 hover:bg-powder-50">
                            <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-powder font-display font-semibold text-brand">
                              {r.thumbId ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img {...mediaImg(r.thumbId, "44px")} alt="" className="size-full object-cover" loading="lazy" />
                              ) : (
                                r.displayName.charAt(0)
                              )}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-semibold text-ink">
                                {r.displayName} {r.isDemo && <DemoBadge />}
                              </span>
                              <span className="block truncate text-xs text-muted">
                                {r.districtName}
                                {r.rating !== null ? ` · ★ ${r.rating.toLocaleString("tr-TR")} (${r.reviewCount})` : ""}
                                {r.priceFrom !== null ? ` · ${formatTRY(r.priceFrom)} başlangıç` : ""}
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 flex-1 rounded-2xl bg-powder-50 p-4 text-sm text-muted">
                      {ek(city.name, "de")} bu hizmette henüz doğrulanmış firma yok. Tek bir teklif talebi oluşturun; bölgenize hizmet veren firmalar katıldıkça size teklif gönderebilsin.
                    </p>
                  )}
                  <div className="mt-4 flex gap-2 pt-1">
                    <Link href={searchHref(g.slug)} className="rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-line hover:text-brand">
                      {g.total > 3 ? "Tümünü gör" : "Aramada aç"}
                    </Link>
                    <Link href={`/plan?mod=teklif&${new URLSearchParams({ ...(city ? { il: String(city.id) } : {}), ...(input.date ? { tarih: input.date } : {}), hizmet: g.need })}`} className="rounded-full px-4 py-2 text-sm font-semibold text-brand hover:bg-brand-50">
                      Teklif iste
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ───────── Kaydet ───────── */}
        {!hasProject && (
          <section className="plan-no-print relative mt-14 overflow-hidden rounded-[32px] bg-plum p-8 text-white sm:p-12">
            <span aria-hidden className="absolute -top-20 -right-10 size-72 rounded-full bg-brand/40 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <p className="text-xs font-semibold tracking-[0.3em] text-[#FF5FA3] uppercase">Ücretsiz, kredi kartı gerekmez</p>
                <h2 className="mt-2 font-display text-3xl leading-tight font-semibold sm:text-4xl">Bu planı kaybetmeyin, panelinize kaydedin</h2>
                <p className="mt-3 max-w-xl text-white/80">
                  Girdiğiniz tarih, şehir, misafir sayısı, bütçe ve hizmetler kayıt sonrası ihtiyaç analizinize hazır gelir. Eşinizin adını ekleyip onaylayın; adımlar ve bütçe kalemleri panelinizde hemen oluşsun.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">{saveCta}</div>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: "ListChecks", t: "Tarihli yapılacaklar", d: `${totalTasks} adım, hatırlatmalarla` },
                  { icon: "Wallet", t: "Bütçe takibi", d: "Ödenen, planlanan, kalan" },
                  { icon: "Gavel", t: "Tek talep, çok teklif", d: "Firmalar size teklif gönderir" },
                  { icon: "UsersRound", t: "Ortak çift hesabı", d: "Eşinizle aynı plan" },
                ].map((x) => (
                  <li key={x.t} className="rounded-2xl border border-white/15 bg-white/10 p-4">
                    <Icon name={x.icon} className="size-5 text-[#FF5FA3]" />
                    <p className="mt-2 font-semibold">{x.t}</p>
                    <p className="text-sm text-white/70">{x.d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <Methodology />
      </div>
    </div>
  );
}

function Methodology() {
  return (
    <details className="plan-no-print mt-10 rounded-2xl border border-line bg-white p-5 text-sm text-muted">
      <summary className="cursor-pointer font-semibold text-ink">Bu plan nasıl hazırlandı?</summary>
      <ul className="mt-3 list-disc space-y-1.5 pl-5">
        <li>Planlama adımları, düğün tarihinizden geriye doğru sayılan hazır bir takvimden oluşur ve yalnızca seçtiğiniz hizmetleri içerir. Önerilen zamanı geçmiş adımlar bugünden itibaren sıraya konur.</li>
        <li>Bütçe kalemleri, toplam bütçenizin seçtiğiniz hizmetlere göre oransal bölünmesidir. Hiçbir tutar firma fiyatı değildir.</li>
        <li>Fiyat aralığı yalnızca şehrinizde en az 3 salonun DüğünOS&apos;a kendi girdiği başlangıç fiyatı varsa gösterilir.</li>
        <li>Düğün sezonu bilgisi TÜİK&apos;in resmî evlenme istatistiklerinden gelir.</li>
        <li>Plan tamamen ücretsizdir; girdiğiniz bilgiler siz kaydetmedikçe hesabınıza veya veritabanımıza yazılmaz.</li>
      </ul>
    </details>
  );
}

function Landing({ cities, initial, editing }: { cities: { id: number; name: string }[]; initial: Parameters<typeof PlanWizard>[0]["initial"]; editing: boolean }) {
  return (
    <div className="bg-gradient-to-b from-powder-50 via-ivory to-ivory pb-20">
      <section className="relative overflow-hidden">
        <span aria-hidden className="absolute -top-32 -left-24 size-96 rounded-full bg-powder blur-3xl" />
        <span aria-hidden className="absolute top-40 -right-24 size-80 rounded-full bg-brand/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-[1400px] gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_minmax(0,620px)] lg:items-center lg:px-10 lg:py-16">
          <div>
            <nav aria-label="Sayfa yolu" className="text-sm text-muted">
              <Link href="/" className="hover:text-brand">Ana Sayfa</Link> <span aria-hidden>/</span> <span className="text-ink">Düğününü Planla</span>
            </nav>
            <p className="mt-6 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-brand uppercase">
              <span className="h-px w-8 bg-brand/50" /> Ücretsiz düğün planlayıcı
            </p>
            <h1 className="mt-3 font-display text-4xl leading-[1.1] font-semibold text-plum sm:text-5xl lg:text-6xl">
              Düğününü Planla,
              <span className="block text-brand">30 saniyede hazır</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted">
              Beş kısa soruyu yanıtlayın; ay ay yapılacaklarınızı, bütçenizin kalem kalem dağılımını ve şehrinizdeki doğrulanmış firmaları içeren kişisel planınızı hemen görün. Üyelik gerekmez.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {[
                { icon: "ListChecks", t: "Ay ay yol haritası", d: "Tarihinizden geriye sayan adımlar" },
                { icon: "Wallet", t: "Bütçe dağılımı", d: "Kalem kalem ve kişi başı" },
                { icon: "MapPin", t: "Şehrinize özel", d: "Gerçek firmalar ve yoğun sezon" },
              ].map((x) => (
                <li key={x.t} className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-[var(--shadow-soft)]">
                    <Icon name={x.icon} className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{x.t}</span>
                    <span className="block text-sm text-muted">{x.d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-8 flex items-center gap-2 text-sm text-muted">
              <Icon name="ShieldCheck" className="size-4.5 text-brand" /> Ücretsizdir. Bilgileriniz siz planı kaydetmedikçe hiçbir hesaba yazılmaz.
            </p>
          </div>
          <div id="sihirbaz">
            {editing && <p className="mb-3 text-sm font-semibold text-brand">Bilgilerinizi güncelleyin, planınız yeniden hazırlansın.</p>}
            <PlanWizard cities={cities} initial={initial} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <h2 className="font-display text-2xl font-semibold text-plum sm:text-3xl">Nasıl çalışır?</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            { icon: "PenLine", t: "Bilgilerinizi girin", d: "Tarih, şehir, misafir sayısı, bütçe ve ihtiyaç duyduğunuz hizmetler. Bilmediklerinizi atlayabilirsiniz." },
            { icon: "Sparkles", t: "Planınızı görün", d: "Ay ay yapılacaklar, kalem kalem bütçe ve şehrinizdeki firmalar tek sayfada. Yazdırabilir veya düzenleyebilirsiniz." },
            { icon: "Heart", t: "Ücretsiz kaydedin", d: "Çift hesabı açın; planınız panelinize aktarılsın, eşinizle birlikte takip edin ve firmalardan teklif alın." },
          ].map((x, i) => (
            <li key={x.t} className="rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-soft)]">
              <div className="flex items-center gap-3">
                <span className="brand-gradient grid size-10 place-items-center rounded-full font-display font-semibold text-white">{i + 1}</span>
                <Icon name={x.icon} className="size-5 text-brand" />
              </div>
              <p className="mt-4 font-display text-lg font-semibold text-ink">{x.t}</p>
              <p className="mt-1 text-sm text-muted">{x.d}</p>
            </li>
          ))}
        </ol>
        <Methodology />
      </section>
    </div>
  );
}
