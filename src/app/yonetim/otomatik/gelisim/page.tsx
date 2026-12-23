import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { WEEKLY_LOG } from "@/content/haftalik-gelisim";
import { formatDate, formatTime } from "@/lib/dates";
import { resolveSystemError } from "@/server/actions/system";
import { requireAdmin } from "@/server/authz";
import { openErrors } from "@/server/sistem/errors";

export const metadata = { title: "Haftalık Gelişim" };

const SOURCE = { server: ["Sunucu", "danger"], client: ["Tarayıcı", "warning"], timeout: ["Geç cevap", "warning"] } as const;
const REPO = "https://github.com/tolgakeskin2015/dugunos";

export default async function WeeklyProgress() {
  await requireAdmin("admin.audit.view");
  const errors = await openErrors();
  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Haftalık Gelişim</h1>
        <p className="mt-1 text-sm text-muted">Site her pazartesi sabahı kontrol edilir. Küçük sorunlar düzeltilir, büyük değişiklikler önce size sorulur.</p>
      </div>
      <Card>
        <CardHeader title="Açık hatalar" icon="TriangleAlert" />
        {errors.length === 0 ? <EmptyState compact icon="CircleCheck" title="Açık hata yok" text="Son 30 günde kaydedilen ve çözülmeyen hata bulunmuyor." /> : (
          <ul className="divide-y divide-line px-5 pb-3">
            {errors.map((e) => {
              const [label, tone] = SOURCE[e.source as keyof typeof SOURCE] ?? [e.source, "neutral"];
              return (
                <li key={e.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-start">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <Badge tone={tone}>{label}</Badge>
                      <span className="font-medium break-all">{e.route}</span>
                      <span className="text-xs text-muted">{e.count} kez · son: {formatDate(e.lastSeenAt)} {formatTime(e.lastSeenAt)}</span>
                    </div>
                    <p className="mt-1 text-sm break-words text-muted">{e.message}</p>
                  </div>
                  <form action={resolveSystemError}>
                    <input type="hidden" name="id" value={e.id} />
                    <button className="min-h-9 rounded-full bg-stone-100 px-3 text-xs font-semibold whitespace-nowrap hover:bg-powder-50">Çözüldü</button>
                  </form>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
      <Card>
        <CardHeader title="Haftalık yapılanlar" icon="TrendingUp" />
        <ol className="divide-y divide-line px-5 pb-3">
          {WEEKLY_LOG.map((w) => (
            <li key={w.date} className="py-4">
              <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-ink">
                {formatDate(w.date)}
                {w.pr && <a href={`${REPO}/pull/${w.pr}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline">Değişiklikler <Icon name="ExternalLink" className="size-3" /></a>}
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-muted">
                {w.done.map((d) => <li key={d} className="flex gap-2"><Icon name="CircleCheck" className="mt-0.5 size-4 shrink-0 text-success" />{d}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
