import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { inputClass } from "@/components/ui/form";
import { GUIDES } from "@/content/rehber";
import { vendorGaps, weeklyFocus } from "@/lib/assistant";
import { formatDate, relativeDue, todayISO } from "@/lib/dates";
import { matchGuides } from "@/lib/guide-match";
import { buildSuggestions } from "@/lib/suggestions";
import { hasCoupleScope, requireCouple } from "@/server/authz";
import { getBudgetData, getDashboardExtras, getProject, getTasks } from "@/server/queries/couple";
import { getCities } from "@/server/queries/public";

export const metadata = { title: "Akıllı Asistan" };

const guideCard = (g: (typeof GUIDES)[number]) => (
  <Link key={g.slug} href={`/rehber/${g.slug}`} className="block rounded-xl border border-line p-3 hover:border-brand/40 hover:bg-powder-50/40">
    <p className="font-semibold text-ink">{g.title}</p>
    <p className="mt-0.5 line-clamp-2 text-sm text-muted">{g.excerpt}</p>
  </Link>
);

export default async function AssistantPage({ searchParams }: { searchParams: Promise<{ soru?: string }> }) {
  const sp = await searchParams;
  const base = await requireCouple();
  const ctx = { ...base, projectId: base.projectId! };
  const canBudget = hasCoupleScope(ctx, "budget") || ctx.scopes.some((x) => x.startsWith("budget:"));
  const canTasks = hasCoupleScope(ctx, "tasks");
  const [{ project }, tasks, budget, extras, cities] = await Promise.all([
    getProject(ctx),
    canTasks ? getTasks(ctx) : Promise.resolve([]),
    canBudget ? getBudgetData(ctx) : Promise.resolve(null),
    getDashboardExtras(ctx),
    getCities(),
  ]);
  const today = todayISO();
  const soru = sp.soru?.trim().slice(0, 200) ?? "";
  const answers = soru ? matchGuides(soru, GUIDES, 5) : [];
  const focus = weeklyFocus(tasks, today);
  const citySlug = cities.find((c) => c.id === project.cityId)?.slug;
  const gaps = budget ? vendorGaps(budget.summary.categories) : [];
  const overdueCount = tasks.filter((t) => t.status === "todo" && t.dueDate && t.dueDate < today).length;
  const tips = budget ? buildSuggestions({ summary: budget.summary, overdueTasks: overdueCount, hasDate: !!project.weddingDate, partnerCount: extras.partnerCount, guestCount: 0, plannedGuests: null }) : [];
  // Sıradaki adımlar için rehber önerisi (her adıma en uygun bir yazı)
  const nextTasks = tasks.filter((t) => t.status === "todo").slice(0, 4);
  const seen = new Set<string>();
  const forTasks = nextTasks.flatMap((t) => {
    const g = matchGuides(t.title, GUIDES, 3).find((x) => !seen.has(x.slug));
    if (!g) return [];
    seen.add(g.slug);
    return [{ task: t.title, g }];
  });

  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <div>
        <h1 className="flex items-center gap-2 font-display text-3xl font-semibold text-plum">
          <Icon name="Sparkles" className="size-7 text-brand" /> Akıllı Asistan
        </h1>
        <p className="mt-1 text-sm text-muted">Planınızdaki tarih, adım ve bütçe bilgilerinize göre çalışır. Sizin adınıza rezervasyon, ödeme veya mesaj göndermez.</p>
      </div>

      <Card className="p-5">
        <form method="get" className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="soru" className="sr-only">Sorunuz</label>
          <input id="soru" name="soru" defaultValue={soru} maxLength={200} required className={`${inputClass} flex-1`} placeholder="Sorunuzu yazın. Örn. Nikâh için hangi belgeler gerekli?" />
          <button className="brand-gradient h-11 shrink-0 rounded-full px-6 font-semibold text-white">Sor</button>
        </form>
        {soru && (
          <div className="mt-4 space-y-2">
            {answers.length ? (
              <>
                <p className="text-sm font-semibold text-ink">Sorunuzla ilgili rehber yazılarımız</p>
                <div className="grid gap-2 md:grid-cols-2">{answers.map(guideCard)}</div>
              </>
            ) : (
              <p className="text-sm text-muted">Bu soruyla eşleşen bir rehber yazısı bulamadık. Farklı kelimelerle deneyebilir ya da <Link href="/rehber" className="text-brand underline">tüm rehberlere</Link> göz atabilirsiniz.</p>
            )}
            <p className="pt-1 text-sm">
              Firma mı arıyorsunuz?{" "}
              <Link href={`/ara/cumle?s=${encodeURIComponent(soru)}`} className="font-semibold text-brand hover:underline">“{soru}” için firmalarda akıllı arama yapın →</Link>
            </p>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {canTasks && (
          <Card>
            <CardHeader title="Bu hafta odaklanın" icon="ListChecks" action={{ label: "Tüm adımlar", href: "/panel/planlama" }} />
            <div className="space-y-2 px-5 pb-5 text-sm">
              {!project.weddingDate && <p className="text-muted"><Link href="/panel/ayarlar#plan" className="text-brand underline">Düğün tarihinizi</Link> girdiğinizde adımlarınızı tarihe göre sıralarız.</p>}
              {[...focus.overdue.map((t) => ({ t, late: true })), ...focus.soon.map((t) => ({ t, late: false }))].map(({ t, late }) => (
                <div key={t.id} className="flex items-center justify-between gap-3 rounded-xl border border-line px-3 py-2">
                  <span className="min-w-0 text-ink">{t.title}</span>
                  <span className={`shrink-0 text-xs ${late ? "font-semibold text-red-600" : "text-muted"}`}>{late ? "Gecikti" : relativeDue(t.dueDate!)?.label} · {formatDate(t.dueDate!)}</span>
                </div>
              ))}
              {project.weddingDate && !focus.overdue.length && !focus.soon.length && <p className="text-muted">Önümüzdeki iki hafta için bekleyen bir adımınız yok. Harika gidiyorsunuz!</p>}
            </div>
          </Card>
        )}

        {budget && (
          <Card>
            <CardHeader title="Bütçe ve firma önerileri" icon="Wallet" action={{ label: "Bütçem", href: "/panel/butce" }} />
            <div className="space-y-2 px-5 pb-5 text-sm">
              {tips.map((x) => (
                <Link key={x.text} href={x.href} className={`block rounded-xl px-3 py-2 ${x.tone === "warning" ? "bg-amber-50 text-amber-900" : "bg-ivory text-ink"}`}>{x.text}</Link>
              ))}
              {gaps.length > 0 && <p className="pt-1 font-semibold text-ink">Bütçe ayırdığınız ama henüz firma seçmediğiniz hizmetler</p>}
              {gaps.slice(0, 5).map((g) => (
                <Link key={g.kategori} href={`/ara?kategori=${g.kategori}${citySlug ? `&il=${citySlug}` : ""}`} className="flex items-center justify-between rounded-xl border border-line px-3 py-2 hover:border-brand/40">
                  <span>{g.name}</span>
                  <span className="text-xs font-semibold text-brand">Firmalara bak →</span>
                </Link>
              ))}
              {!tips.length && !gaps.length && <p className="text-muted">Bütçenizde dikkat etmeniz gereken bir durum görünmüyor.</p>}
            </div>
          </Card>
        )}
      </div>

      {forTasks.length > 0 && (
        <Card>
          <CardHeader title="Sıradaki adımlarınız için okumanızı önerdiklerimiz" icon="Lightbulb" />
          <div className="grid gap-3 px-5 pb-5 md:grid-cols-2">
            {forTasks.map(({ task, g }) => (
              <div key={g.slug}>
                <p className="mb-1 text-xs text-muted">{task}</p>
                {guideCard(g)}
              </div>
            ))}
          </div>
        </Card>
      )}

      <p className="text-xs text-muted">Akıllı Asistan, ücretli bir yapay zekâ servisi kullanmaz; önerileri planınızdaki bilgilerden ve rehber yazılarımızdan kurallarla hazırlar.</p>
    </div>
  );
}
