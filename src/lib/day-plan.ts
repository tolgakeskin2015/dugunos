/** Düğün günü akışı — saf yardımcılar (birim testi vardır). */
export const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
export const isTime = (v: string) => TIME_RE.test(v);
export const toMinutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
export const fromMinutes = (m: number) => {
  const x = ((m % 1440) + 1440) % 1440;
  return `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(x % 60).padStart(2, "0")}`;
};

/**
 * Örnek akış: tören saatine göre (dakika farkı) kaydırılır. Gece yarısını geçen maddeler
 * saat olarak sarılır ve gün içindeki sıra korunur (ör. 00:30 kapanış).
 */
export const STARTER_PLAN: { offset: number; title: string; responsible?: string }[] = [
  { offset: -660, title: "Kuaför ve makyaj", responsible: "Gelin" },
  { offset: -480, title: "Damat hazırlığı ve tıraş", responsible: "Damat" },
  { offset: -420, title: "Gelinlik giyimi ve gelin alma", responsible: "Aile" },
  { offset: -360, title: "Dış çekim", responsible: "Fotoğrafçı" },
  { offset: -150, title: "Salona varış, son kontroller", responsible: "Organizasyon" },
  { offset: -60, title: "Misafir karşılama", responsible: "Aile" },
  { offset: 0, title: "Nikâh / tören" },
  { offset: 30, title: "İlk dans" },
  { offset: 60, title: "Yemek servisi", responsible: "Mekân" },
  { offset: 150, title: "Pasta kesimi" },
  { offset: 180, title: "Takı töreni" },
  { offset: 270, title: "Kapanış ve uğurlama" },
];

export function starterItems(ceremony: string | null | undefined) {
  const base = ceremony && isTime(ceremony) ? toMinutes(ceremony) : 20 * 60;
  return STARTER_PLAN.map((s, i) => ({ ...s, startTime: fromMinutes(base + s.offset), order: i }));
}

/** 05:00'ten önceki saatler gece yarısını geçen kapanış gibi önceki günün devamı sayılır. */
export const NIGHT_CUTOFF = 5 * 60;
export const dayMinutes = (t: string) => (toMinutes(t) < NIGHT_CUTOFF ? toMinutes(t) + 1440 : toMinutes(t));

/** Gün + saat sırası; gün yoksa düğün gününe ait sayılır. Gece 00:00–04:59 arası günün sonuna dizilir. */
export function sortPlan<T extends { day: string | null; startTime: string }>(items: T[], weddingDay: string | null) {
  return [...items].sort((a, b) => (a.day ?? weddingDay ?? "").localeCompare(b.day ?? weddingDay ?? "") || dayMinutes(a.startTime) - dayMinutes(b.startTime));
}

/** Aynı sorumlu/firmada çakışan saatleri bulur (bitiş saati olanlar için). */
export function findOverlaps<T extends { id: string; day: string | null; startTime: string; endTime: string | null; businessId: string | null }>(items: T[]) {
  const out = new Set<string>();
  const withEnd = items.filter((i) => i.endTime && i.businessId);
  for (let i = 0; i < withEnd.length; i++)
    for (let j = i + 1; j < withEnd.length; j++) {
      const a = withEnd[i], b = withEnd[j];
      if (a.businessId !== b.businessId || a.day !== b.day) continue;
      if (dayMinutes(a.startTime) < dayMinutes(b.endTime!) && dayMinutes(b.startTime) < dayMinutes(a.endTime!)) {
        out.add(a.id);
        out.add(b.id);
      }
    }
  return out;
}
