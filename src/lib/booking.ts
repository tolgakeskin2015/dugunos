/**
 * Randevu linki: hangi mesleklerde var, varsayılan hizmetler ve firma ayarları. Saf modül (sunucu ve istemci ortak).
 */
export const BOOKING: Record<string, { services: string[]; title: string; /** Onaylanan talep neye dönüşür */ target: "job" | "appointment" }> = {
  kuafor: { title: "Randevu iste", target: "job", services: ["Gelin saçı ve makyajı", "Gelin yakını saç ve makyaj", "Kına veya nişan saçı ve makyajı", "Deneme (prova)", "Manikür ve pedikür"] },
  gelinlik: { title: "Prova randevusu iste", target: "appointment", services: ["Gelinlik denemesi", "Damatlık denemesi", "Abiye veya kına elbisesi denemesi", "Tadilat provası", "Teslim alma veya iade"] },
};

export type BookingSettings = { enabled: boolean; services: string[]; note: string };

export function bookingFromSettings(settings: Record<string, unknown> | null | undefined, profession: string): BookingSettings {
  const v = (settings?.booking ?? {}) as Partial<BookingSettings>;
  const services = Array.isArray(v.services) ? v.services.filter((x): x is string => typeof x === "string" && !!x.trim()) : [];
  return { enabled: v.enabled === true, services: services.length ? services : (BOOKING[profession]?.services ?? []), note: typeof v.note === "string" ? v.note : "" };
}
