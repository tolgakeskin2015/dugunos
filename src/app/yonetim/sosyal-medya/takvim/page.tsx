import Link from "next/link";
import { SocialHeader } from "@/components/social/tabs";
import { Thumb } from "@/components/social/post-card";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { formatDate, formatTime, todayISO } from "@/lib/dates";
import { DAY_LABELS, VIEW_LABELS, dateToTrLocal, trLocalToDate } from "@/lib/social";
import { requireAdmin } from "@/server/authz";
import { getSocialSettings } from "@/server/social";
import { betweenWhere, listPosts } from "../_data";

export const metadata = { title: "Takvim | Sosyal Medya Merkezi" };
export const dynamic = "force-dynamic";

const shift = (ym: string, n: number) => {
  const [y, m] = ym.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
};

export default async function SocialCalendar({ searchParams }: { searchParams: Promise<{ ay?: string }> }) {
  await requireAdmin("admin.social.manage");
  const { ay } = await searchParams;
  const today = todayISO();
  const ym = ay && /^20\d{2}-(0[1-9]|1[0-2])$/.test(ay) ? ay : today.slice(0, 7);
  const from = trLocalToDate(`${ym}-01T00:00`)!;
  const to = trLocalToDate(`${shift(ym, 1)}-01T00:00`)!;
  const [posts, settings] = await Promise.all([listPosts(betweenWhere(from, to), { order: "takvim" }), getSocialSettings()]);
  const byDay = new Map<string, typeof posts>();
  for (const p of posts) {
    const k = dateToTrLocal(p.scheduledAt!).slice(0, 10);
    byDay.set(k, [...(byDay.get(k) ?? []), p]);
  }
  const first = new Date(`${ym}-01T00:00:00Z`);
  const lead = (first.getUTCDay() || 7) - 1;
  const count = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const days = Array.from({ length: count }, (_, i) => `${ym}-${String(i + 1).padStart(2, "0")}`);

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <SocialHeader active="/takvim" />
      <Card className="p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between">
          <Link href={`?ay=${shift(ym, -1)}`} aria-label="Önceki ay" className="grid size-10 place-items-center rounded-full border border-line hover:border-brand"><Icon name="ChevronLeft" /></Link>
          <h2 className="font-display text-xl font-semibold text-plum">{formatDate(`${ym}-01`, { month: "long", year: "numeric" })}</h2>
          <Link href={`?ay=${shift(ym, 1)}`} aria-label="Sonraki ay" className="grid size-10 place-items-center rounded-full border border-line hover:border-brand"><Icon name="ChevronRight" /></Link>
        </div>

        {/* Bilgisayar: ay görünümü */}
        <div className="hidden overflow-hidden rounded-2xl border border-line md:block">
          <div className="grid grid-cols-7 bg-powder-50 text-center text-xs font-semibold text-plum">{DAY_LABELS.map((d) => <div key={d} className="py-2">{d}</div>)}</div>
          <div className="grid grid-cols-7">
            {Array.from({ length: lead }, (_, i) => <div key={`b${i}`} className="min-h-32 border-t border-r border-line bg-stone-50/60" />)}
            {days.map((d, i) => {
              const weekday = ((lead + i) % 7) + 1;
              const list = byDay.get(d) ?? [];
              const free = d >= today ? settings.slots.filter((s) => s.day === weekday && !list.some((p) => dateToTrLocal(p.scheduledAt!).slice(11) === s.time)) : [];
              return (
                <div key={d} className={`min-h-32 min-w-0 space-y-1.5 border-t border-r border-line p-2 ${d === today ? "bg-powder-50" : ""}`}>
                  <p className={`text-xs font-semibold ${d === today ? "text-brand" : "text-muted"}`}>{i + 1}</p>
                  {list.map((p) => (
                    <Link key={p.id} href={`/yonetim/sosyal-medya/${p.id}`} title={`${p.title} · ${VIEW_LABELS[p.view].label}`} className="flex items-center gap-1.5 rounded-lg border border-line bg-white p-1 text-[11px] hover:border-brand">
                      <Thumb post={{ ...p, kind: "image" }} className="size-8 shrink-0 rounded-md" />
                      <span className="min-w-0"><span className={`block font-semibold ${p.view === "hata" ? "text-red-700" : p.view === "yayinda" ? "text-success" : "text-brand"}`}>{formatTime(p.scheduledAt!)}</span><span className="block truncate">{p.title}</span></span>
                    </Link>
                  ))}
                  {free.map((s) => <p key={s.time} className="rounded-lg border border-dashed border-line px-1.5 py-1 text-[11px] text-muted">{s.time} boş</p>)}
                </div>
              );
            })}
          </div>
        </div>

        {/* Telefon: gün listesi */}
        <div className="md:hidden">
          {posts.length ? (
            <ul className="divide-y divide-line">
              {posts.map((p) => (
                <li key={p.id}>
                  <Link href={`/yonetim/sosyal-medya/${p.id}`} className="flex items-center gap-3 py-3">
                    <Thumb post={{ ...p, kind: "image" }} className="size-14 shrink-0 rounded-xl" />
                    <span className="min-w-0"><span className="block text-xs font-semibold text-brand">{formatDate(p.scheduledAt, { day: "numeric", month: "long", weekday: "long", hour: "2-digit", minute: "2-digit" })}</span><span className="block truncate text-sm font-semibold">{p.title}</span><span className="block text-xs text-muted">{VIEW_LABELS[p.view].label}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState compact icon="CalendarDays" title="Bu ay planlanmış paylaşım yok" />
          )}
        </div>
      </Card>
    </div>
  );
}
