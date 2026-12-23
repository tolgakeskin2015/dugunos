import Link from "next/link";
import { AutoHeader } from "@/components/otomatik/tabs";
import { ADMIN_NAV } from "@/components/panel/nav-config";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { DailyReport } from "@/lib/daily-report";
import { formatDate } from "@/lib/dates";
import { requireAdmin } from "@/server/authz";
import { recentReports } from "@/server/otomatik/rapor";

export const metadata = { title: "Sabah Özeti | Otomatik Yönetici" };
export const dynamic = "force-dynamic";

const dayLabel = (iso: string) => formatDate(iso, { day: "numeric", month: "long", weekday: "long" });

function Sections({ report }: { report: DailyReport }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {report.sections.map((s) => (
        <Card key={s.key} className="p-5">
          <h3 className="flex items-center gap-2 font-semibold">
            <Icon name={s.icon} className="size-5 text-brand" /> <Link href={s.href} className="hover:text-brand">{s.title}</Link>
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {s.lines.map((l, i) => (
              <li key={i} className={cn("flex gap-2", l.tone === "bad" && "text-red-700")}>
                <span aria-hidden className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", l.tone === "good" ? "bg-success" : l.tone === "bad" ? "bg-red-600" : "bg-stone-300")} />
                {l.text}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}

export default async function AutoManagerPage({ searchParams }: { searchParams: Promise<{ gun?: string }> }) {
  const { perms } = await requireAdmin("admin.auto.view");
  const { gun } = await searchParams;
  const reports = await recentReports();
  const current = reports.find((r) => r.day === gun) ?? reports[0];
  // Bu gruba menüden eklenen her otomatik iş burada da görünür
  const modules = ADMIN_NAV.filter((n) => n.group === "Otomatik Yönetici" && n.href !== "/yonetim/otomatik" && perms.has(n.perm));

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <AutoHeader active="" title="Sabah Özeti" text="Her sabah 08.00'de hazırlanır, e-posta ve bildirimle de gelir." />
      {!current ? (
        <Card>
          <EmptyState icon="Bot" title="İlk özet yarın sabah 08.00'de" text="Dünün ziyaretleri, yeni üyeler ve sizi bekleyen işler burada görünecek." />
        </Card>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-plum">{dayLabel(current.data.covers)}</h2>
            <Card>
              <CardHeader title="Sizi bekleyenler" icon="ListChecks" />
              {current.data.todos.length ? (
                <ul className="divide-y divide-line px-5 pb-3 text-sm">
                  {current.data.todos.map((t, i) => (
                    <li key={i}>
                      <Link href={t.href} className="flex items-center gap-3 py-3 font-medium hover:text-brand">
                        <span className="flex-1">{t.text}</span> <Icon name="ChevronRight" className="size-4 shrink-0 text-muted" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-5 pb-5 text-sm text-muted">Sizi bekleyen iş yok.</p>
              )}
            </Card>
            <Sections report={current.data} />
          </div>
          <div className="space-y-6">
            <Card className="p-3">
              <h2 className="px-2 pt-1 pb-2 text-sm font-semibold text-muted">Önceki özetler</h2>
              <ul>
                {reports.map((r) => (
                  <li key={r.day}>
                    <Link href={`/yonetim/otomatik?gun=${r.day}`} aria-current={r.day === current.day ? "page" : undefined} className={cn("block rounded-xl px-3 py-2 text-sm font-medium", r.day === current.day ? "bg-powder-50 text-brand" : "hover:bg-stone-50")}>
                      {dayLabel(r.data.covers)}
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      )}
      {modules.length > 0 && (
        <section>
          <h2 className="mb-3 font-display text-xl font-semibold text-plum">Otomatik işler</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m) => (
              <Link key={m.href} href={m.href} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-semibold ring-1 ring-line hover:text-brand hover:ring-brand/40">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-powder-50 text-brand"><Icon name={m.icon} className="size-5" /></span>
                {m.label}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
