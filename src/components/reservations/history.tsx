import { formatDate, formatTime } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { ACTOR_LABELS, STATUS_LABELS, type ReservationStatus } from "@/lib/reservation-flow";

type Ev = { e: { id: string; actorSide: string; kind: string; fromStatus: string | null; toStatus: string | null; note: string | null; metadata: Record<string, unknown>; createdAt: Date }; firstName: string | null };

const label = (s: string | null) => (s ? (STATUS_LABELS[s as ReservationStatus] ?? s) : "");

function describe(e: Ev["e"]) {
  if (e.kind === "created") return `Rezervasyon oluşturuldu: ${label(e.toStatus)}`;
  if (e.kind === "reschedule") {
    const to = typeof e.metadata.toStart === "string" ? new Date(e.metadata.toStart) : null;
    return to ? `Tarih değiştirildi: ${formatDate(to)} ${formatTime(to)}` : "Tarih değiştirildi";
  }
  const dep = typeof e.metadata.depositAmount === "number" ? ` (kapora ${formatTRY(e.metadata.depositAmount)})` : "";
  return `${label(e.fromStatus)} → ${label(e.toStatus)}${dep}`;
}

/** Rezervasyon işlem geçmişi. Kişi adı yalnızca ad olarak gösterilir. */
export function ReservationHistory({ events }: { events: Ev[] }) {
  if (events.length === 0) return <p className="text-sm text-muted">Henüz işlem kaydı yok.</p>;
  return (
    <ol className="space-y-3 border-l border-line pl-4">
      {events.map(({ e, firstName }) => (
        <li key={e.id} className="relative text-sm">
          <span className="absolute -left-[21px] top-1.5 size-2.5 rounded-full bg-brand" aria-hidden />
          <p className="font-medium">{describe(e)}</p>
          <p className="text-xs text-muted">
            {formatDate(e.createdAt, { day: "numeric", month: "short", year: "numeric" })} {formatTime(e.createdAt)} · {ACTOR_LABELS[e.actorSide] ?? e.actorSide}
            {firstName && e.actorSide !== "admin" ? ` (${firstName})` : ""}
          </p>
          {e.note && <p className="mt-1 whitespace-pre-line rounded-lg bg-powder-50 px-3 py-2 text-xs">{e.note}</p>}
        </li>
      ))}
    </ol>
  );
}
