const DAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];

/** Ay takvimi: dolu günleri işaretler (sunucu bileşeni). today = YYYY-MM-DD (İstanbul). */
export function MiniCalendar({ busyDays, today, month }: { busyDays: string[]; today: string; month?: string }) {
  const [y, m] = (month ?? today).split("-").map(Number);
  const first = new Date(Date.UTC(y, m - 1, 1));
  const offset = (first.getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const busy = new Set(busyDays);
  const label = new Intl.DateTimeFormat("tr-TR", { month: "long", year: "numeric", timeZone: "UTC" }).format(first);
  return (
    <div>
      <p className="mb-2 text-center font-semibold capitalize">{label}</p>
      <div className="grid min-w-[224px] grid-cols-7 gap-y-1 text-center text-sm">
        {DAYS.map((d) => <span key={d} className="pb-1 text-[11px] text-muted">{d}</span>)}
        {Array.from({ length: offset }).map((_, i) => <span key={`e${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const key = `${y}-${String(m).padStart(2, "0")}-${String(i + 1).padStart(2, "0")}`;
          const isToday = key === today;
          return (
            <span key={key} className={`relative mx-auto grid size-8 place-items-center rounded-full ${isToday ? "brand-gradient font-bold text-white" : "text-ink"}`}>
              {i + 1}
              {busy.has(key) && !isToday && <span className="absolute bottom-0.5 size-1.5 rounded-full bg-brand" aria-label="Kayıt var" />}
            </span>
          );
        })}
      </div>
    </div>
  );
}
