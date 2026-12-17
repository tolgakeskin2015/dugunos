const TZ = "Europe/Istanbul";

export function formatDate(d: string | Date | null | undefined, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) {
  if (!d) return "—";
  const date = typeof d === "string" ? new Date(d.length === 10 ? `${d}T12:00:00+03:00` : d) : d;
  return new Intl.DateTimeFormat("tr-TR", { timeZone: TZ, ...opts }).format(date);
}

export function formatTime(d: Date) {
  return new Intl.DateTimeFormat("tr-TR", { timeZone: TZ, hour: "2-digit", minute: "2-digit" }).format(d);
}

export function todayISO() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(new Date());
}

/** "Bugün", "Yarın", "3 gün", "Gecikti" */
export function relativeDue(iso: string | null) {
  if (!iso) return null;
  const today = new Date(`${todayISO()}T12:00:00Z`).getTime();
  const due = new Date(`${iso}T12:00:00Z`).getTime();
  const days = Math.round((due - today) / 864e5);
  if (days < 0) return { label: "Gecikti", tone: "danger" as const };
  if (days === 0) return { label: "Bugün", tone: "solid" as const };
  if (days === 1) return { label: "Yarın", tone: "brand" as const };
  return { label: `${days} gün`, tone: "neutral" as const };
}
