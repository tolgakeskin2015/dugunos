import Link from "next/link";
import { cn } from "@/lib/cn";
import { STATUS_LABELS, type ReservationStatus } from "@/lib/reservation-flow";
import { monthDays, overlapsSession, type Session } from "@/lib/venue";

type Res = { id: string; resourceId: string | null; title: string; startsAt: Date; endsAt: Date; status: string };
type Col = { id: string | null; name: string };

const CELL: Record<string, string> = {
  pending: "bg-amber-50 text-amber-800 ring-amber-200",
  awaiting_deposit: "bg-amber-50 text-amber-800 ring-amber-200",
  confirmed: "bg-brand text-white ring-brand",
  completed: "bg-plum text-white ring-plum",
  disputed: "bg-red-50 text-red-700 ring-red-200",
};
const WD = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];

/**
 * Seanslı doluluk panosu: satırlar ayın günleri, sütunlar salon × seans.
 * Dolu hücre rezervasyona, boş hücre o gün/seans/salon için önceden doldurulmuş yeni rezervasyon formuna gider.
 */
export function SessionBoard({ y, mo, sessions, columns, reservations, monthKey, today, parallel }: { y: number; mo: number; sessions: Session[]; columns: Col[]; reservations: Res[]; monthKey: string; today: string; parallel: number }) {
  const days = monthDays(y, mo);
  const active = reservations.filter((r) => r.status !== "cancelled");
  const general = columns.length === 1 && columns[0].id === null;
  let free = 0;
  let busy = 0;
  const cells = days.map((day) =>
    columns.map((c) =>
      sessions.map((s) => {
        const hits = active.filter((r) => (general ? true : r.resourceId === c.id) && overlapsSession(day, s, r.startsAt, r.endsAt));
        const full = general ? hits.length >= parallel : hits.length > 0;
        if (day >= today) {
          if (full) busy++;
          else free++;
        }
        return { hits, full };
      }),
    ),
  );
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 pb-3 text-xs text-muted">
        <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-brand" />Kesin</span>
        <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-amber-100 ring-1 ring-amber-200" />Opsiyon / kapora bekliyor</span>
        <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-plum" />Tamamlandı</span>
        <span className="flex items-center gap-1.5"><span className="size-3 rounded bg-white ring-1 ring-line" />Boş (tıklayıp rezervasyon açın)</span>
        <span className="ml-auto font-semibold text-ink">Bugünden sonra: {free} boş · {busy} dolu seans</span>
      </div>
      <div className="max-h-[70vh] overflow-auto border-t border-line">
        <table className="w-full border-separate border-spacing-0 text-xs">
          <thead className="sticky top-0 z-10 bg-white">
            <tr>
              <th rowSpan={2} className="sticky left-0 z-20 min-w-24 border-b border-line bg-white px-3 py-2 text-left font-semibold text-muted">Gün</th>
              {columns.map((c) => (
                <th key={c.id ?? "genel"} colSpan={sessions.length} className="border-b border-l border-line px-2 py-2 text-center font-semibold text-ink">{c.name}</th>
              ))}
            </tr>
            <tr>
              {columns.map((c) => sessions.map((s) => (
                <th key={`${c.id}-${s.key}`} className="min-w-28 border-b border-l border-line px-2 py-1 text-center font-medium text-muted">{s.label}<span className="block text-[10px] font-normal">{s.start}–{s.end}</span></th>
              )))}
            </tr>
          </thead>
          <tbody>
            {days.map((day, di) => {
              const wd = new Date(`${day}T12:00:00Z`).getUTCDay();
              const past = day < today;
              const weekend = wd === 0 || wd === 6;
              return (
                <tr key={day} className={cn(weekend && "bg-powder-50/60", day === today && "bg-brand-50")}>
                  <th className={cn("sticky left-0 z-[5] border-b border-line px-3 py-1.5 text-left font-semibold whitespace-nowrap", weekend ? "bg-[#fff8fb]" : "bg-white", day === today && "bg-brand-50 text-brand")}>
                    {Number(day.slice(8))} <span className="font-normal text-muted">{WD[wd]}</span>
                  </th>
                  {columns.map((c, ci) =>
                    sessions.map((s, si) => {
                      const { hits, full } = cells[di][ci][si];
                      const first = hits[0];
                      return (
                        <td key={`${c.id}-${s.key}`} className={cn("border-b border-l border-line p-1", past && "opacity-60")}>
                          {first ? (
                            <div className="space-y-0.5">
                              {hits.slice(0, general ? 3 : 1).map((r) => (
                                <Link key={r.id} href={`/isletme/rezervasyonlar/${r.id}`} title={`${r.title} · ${STATUS_LABELS[r.status as ReservationStatus] ?? r.status}`} className={cn("block truncate rounded-md px-1.5 py-1 font-semibold ring-1 hover:opacity-90", CELL[r.status] ?? "bg-stone-100 ring-line")}>
                                  {r.title}
                                </Link>
                              ))}
                              {general && !full && !past && (
                                <Link href={`?ay=${monthKey}&tarih=${day}&seans=${s.key}#yeni`} className="block rounded-md px-1.5 text-center text-[10px] font-semibold text-brand hover:bg-powder-50">+ ekle</Link>
                              )}
                            </div>
                          ) : past ? (
                            <span className="block h-6" />
                          ) : (
                            <Link href={`?ay=${monthKey}&tarih=${day}&seans=${s.key}${c.id ? `&kaynak=${c.id}` : ""}#yeni`} aria-label={`${day} ${s.label} ${c.name} için rezervasyon oluştur`} className="group grid h-6 place-items-center rounded-md text-transparent ring-1 ring-transparent hover:bg-powder-50 hover:text-brand hover:ring-powder">
                              <span className="text-sm leading-none font-bold">+</span>
                            </Link>
                          )}
                        </td>
                      );
                    }),
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
