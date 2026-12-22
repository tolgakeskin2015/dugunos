/** Araç belgeleri: bitiş günü yaklaşınca uyarı verilir. Saf modül. */
export const VEHICLE_DATES: { key: string; label: string }[] = [
  { key: "muayene", label: "Muayene" },
  { key: "sigorta", label: "Trafik sigortası" },
  { key: "kasko", label: "Kasko" },
  { key: "bakim", label: "Bakım" },
];
export const WARN_DAYS = 30;

export function vehicleAlerts(details: Record<string, string> | null, today: string) {
  const limit = new Date(Date.parse(`${today}T12:00:00Z`) + WARN_DAYS * 864e5).toISOString().slice(0, 10);
  return VEHICLE_DATES.flatMap((d) => {
    const day = details?.[d.key];
    return day && day <= limit ? [{ ...d, day, expired: day < today }] : [];
  }).sort((a, b) => a.day.localeCompare(b.day));
}
