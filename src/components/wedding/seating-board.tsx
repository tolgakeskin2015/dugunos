"use client";
import { useOptimistic, useState, useTransition } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { seatsNeeded, type SeatGuest, type TableSummary } from "@/lib/seating";
import { assignGuestToTable } from "@/server/actions/seating";

const SIDE_DOT: Record<string, string> = {
  gelin: "bg-brand",
  damat: "bg-plum",
  ortak: "bg-amber-500",
};

/**
 * Sürükle-bırak masa planı. Klavye ve dokunmatik ekranda her misafirin yanındaki seçim kutusu
 * aynı işi görür (sürükleme zorunlu değildir).
 */
export function SeatingBoard({
  tables,
  unseated,
  canEdit,
}: {
  tables: TableSummary[];
  unseated: SeatGuest[];
  canEdit: boolean;
}) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [over, setOver] = useState<string | null>(null);
  // İyimser güncelleme: sunucu yanıtı gelene kadar misafir hedef masada görünür
  const [moves, applyMove] = useOptimistic(
    new Map<string, string | null>(),
    (m, [g, t]: [string, string | null]) => new Map(m).set(g, t),
  );

  const all = [...tables.flatMap((t) => t.guests), ...unseated];
  const where = (g: SeatGuest) =>
    moves.has(g.id) ? moves.get(g.id)! : g.seatingTableId;
  const tableIds = new Set(tables.map((t) => t.id));
  const move = (guestId: string, tableId: string | null) =>
    start(async () => {
      setError(null);
      applyMove([guestId, tableId]);
      const r = await assignGuestToTable(guestId, tableId);
      if (r?.error) setError(r.error);
    });

  const chip = (g: SeatGuest, inTable: boolean) => (
    <li
      key={g.id}
      draggable={canEdit}
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", g.id);
        e.dataTransfer.effectAllowed = "move";
      }}
      className={cn(
        "rounded-lg border border-line bg-white px-2 py-1.5 text-sm",
        canEdit && "cursor-grab active:cursor-grabbing",
      )}
    >
      <div className="flex items-center gap-2">
        <span
          className={cn(
            "size-2 shrink-0 rounded-full",
            SIDE_DOT[g.side ?? "ortak"] ?? "bg-stone-400",
          )}
          aria-hidden
        />
        <span className="min-w-0 flex-1 truncate text-ink">
          {g.fullName}
          {seatsNeeded(g) > 1 && (
            <span className="text-muted"> · {seatsNeeded(g)} kişi</span>
          )}
          {g.rsvpStatus === "pending" && (
            <span className="ml-1 text-xs text-amber-700">(yanıt yok)</span>
          )}
        </span>
      </div>
      {canEdit && (
        <select
          aria-label={`${g.fullName} için masa`}
          className="mt-1 w-full rounded border border-line bg-white px-1 py-0.5 text-xs text-muted"
          value={where(g) ?? ""}
          onChange={(e) => move(g.id, e.target.value || null)}
        >
          <option value="">{inTable ? "Masadan çıkar" : "Masa seç"}</option>
          {tables.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name} ({t.free} boş)
            </option>
          ))}
        </select>
      )}
    </li>
  );

  const dropProps = (tableId: string | null) =>
    canEdit
      ? {
          onDragOver: (e: React.DragEvent) => {
            e.preventDefault();
            setOver(tableId ?? "none");
          },
          onDragLeave: () => setOver(null),
          onDrop: (e: React.DragEvent) => {
            e.preventDefault();
            setOver(null);
            const id = e.dataTransfer.getData("text/plain");
            if (id) move(id, tableId);
          },
        }
      : {};

  const waiting = all.filter(
    (g) => seatsNeeded(g) > 0 && (!where(g) || !tableIds.has(where(g)!)),
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
      <section
        {...dropProps(null)}
        className={cn(
          "h-fit rounded-2xl border border-line bg-ivory p-4 lg:sticky lg:top-4",
          over === "none" && "ring-2 ring-brand",
        )}
        aria-label="Yerleşmemiş misafirler"
      >
        <h2 className="flex items-center justify-between font-semibold text-ink">
          Yerleşmemiş misafirler{" "}
          <span className="rounded-full bg-white px-2 py-0.5 text-sm text-brand">
            {waiting.reduce((n, g) => n + seatsNeeded(g), 0)} kişi
          </span>
        </h2>
        {canEdit && (
          <p className="mt-1 text-xs text-muted">
            Misafiri bir masaya sürükleyin veya yanındaki listeden masa seçin.
          </p>
        )}
        <ul className="mt-3 max-h-[60vh] space-y-1.5 overflow-y-auto">
          {waiting.length ? (
            waiting.map((g) => chip(g, false))
          ) : (
            <li className="text-sm text-muted">Herkes yerleşti.</li>
          )}
        </ul>
        <p className="mt-3 flex flex-wrap gap-3 text-xs text-muted">
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-brand" />
            Gelin
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-plum" />
            Damat
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="size-2 rounded-full bg-amber-500" />
            Ortak
          </span>
        </p>
      </section>

      <div>
        {error && (
          <p
            className="mb-3 rounded-xl bg-red-50 px-4 py-2 text-sm text-red-700"
            role="alert"
          >
            {error}
          </p>
        )}
        {pending && (
          <p className="sr-only" aria-live="polite">
            Kaydediliyor
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {tables.map((t) => {
            const guests = all.filter(
              (g) => where(g) === t.id && seatsNeeded(g) > 0,
            );
            const used = guests.reduce((n, g) => n + seatsNeeded(g), 0);
            const full = used > t.capacity;
            return (
              <section
                key={t.id}
                {...dropProps(t.id)}
                className={cn(
                  "rounded-2xl border bg-white p-4 shadow-soft transition",
                  full ? "border-red-300" : "border-line",
                  over === t.id && "ring-2 ring-brand",
                )}
                aria-label={t.name}
              >
                <div className="flex items-center gap-3">
                  <TableGlyph
                    shape={t.shape}
                    capacity={t.capacity}
                    used={used}
                  />
                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-ink">
                      {t.name}
                    </h3>
                    <p
                      className={cn(
                        "text-sm",
                        full ? "font-semibold text-red-700" : "text-muted",
                      )}
                    >
                      {used}/{t.capacity} kişi
                      {full
                        ? ` · ${used - t.capacity} fazla`
                        : used === t.capacity
                          ? " · dolu"
                          : ""}
                    </p>
                  </div>
                </div>
                <ul className="mt-3 min-h-10 space-y-1.5">
                  {guests.length ? (
                    guests.map((g) => chip(g, true))
                  ) : (
                    <li className="rounded-lg border border-dashed border-line px-3 py-2 text-center text-xs text-muted">
                      Boş masa
                    </li>
                  )}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** Masayı ve dolu koltukları küçük bir çizimle gösterir. */
function TableGlyph({
  shape,
  capacity,
  used,
}: {
  shape: string;
  capacity: number;
  used: number;
}) {
  const seats = Math.min(capacity, 16);
  const filled = Math.min(used, seats);
  const r = 22;
  return (
    <svg viewBox="0 0 64 64" className="size-14 shrink-0" aria-hidden>
      {shape === "round" ? (
        <circle
          cx="32"
          cy="32"
          r="15"
          className="fill-powder-50 stroke-brand/40"
        />
      ) : (
        <rect
          x="14"
          y="22"
          width="36"
          height="20"
          rx="3"
          className="fill-powder-50 stroke-brand/40"
        />
      )}
      {Array.from({ length: seats }).map((_, i) => {
        const a = (i / seats) * Math.PI * 2 - Math.PI / 2;
        return (
          <circle
            key={i}
            cx={32 + r * Math.cos(a)}
            cy={32 + r * Math.sin(a)}
            r="3.6"
            className={
              i < filled
                ? used > capacity
                  ? "fill-red-500"
                  : "fill-brand"
                : "fill-white stroke-line"
            }
          />
        );
      })}
    </svg>
  );
}

export function ClearSeatingButton() {
  return (
    <button
      type="submit"
      name="confirm"
      value="1"
      onClick={(e) => {
        if (
          !window.confirm(
            "Tüm misafirler masalardan çıkarılsın mı? Masalar silinmez.",
          )
        )
          e.preventDefault();
      }}
      className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-red-700"
    >
      <Icon name="RefreshCw" className="size-4" /> Yerleşimi sıfırla
    </button>
  );
}
