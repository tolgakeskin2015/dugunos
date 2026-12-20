import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DayTimeline } from "@/components/wedding/day-timeline";
import { PrintButton } from "@/components/ui/print-button";
import { formatDate } from "@/lib/dates";
import { getSharedDayPlan } from "@/server/queries/day-plan";

export const metadata: Metadata = { title: "Düğün Günü Akışı", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function SharedDayPlan({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const plan = await getSharedDayPlan(key);
  if (!plan) notFound();
  return (
    <main className="mx-auto max-w-2xl space-y-6 px-4 py-10">
      <header className="text-center">
        <p className="text-sm font-medium uppercase tracking-wide text-brand">Düğün günü akışı</p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-plum">{plan.couple}</h1>
        {plan.date && <p className="mt-1 text-muted">{formatDate(plan.date, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}{plan.time ? ` · Tören ${plan.time}` : ""}</p>}
      </header>
      {plan.items.length === 0 ? <p className="text-center text-muted">Akış henüz hazırlanıyor.</p> : <DayTimeline items={plan.items} weddingDate={plan.date} />}
      {plan.items.length > 0 && <div className="text-center"><PrintButton label="Yazdır / PDF" /></div>}
      <p className="text-center text-xs text-muted">Bu sayfa salt okunurdur ve yalnızca bağlantıya sahip kişilerle paylaşılmıştır. DüğünOS ile hazırlandı.</p>
    </main>
  );
}
