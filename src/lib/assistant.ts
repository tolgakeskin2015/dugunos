/** Akıllı asistan kuralları — saf yardımcılar (birim testi vardır). Ücretli yapay zekâ kullanmaz. */

/** Bütçe kalemi anahtarı → arama kategorisi */
export const BUDGET_KEY_CATEGORY: Record<string, string> = {
  salon: "dugun-mekanlari",
  organizasyon: "organizasyon-hizmetleri",
  gelinlik_damatlik: "gelinlik-ve-damatlik",
  ceyiz: "ceyiz-ve-ev-tekstili",
  mobilya: "mobilya-ve-dekorasyon",
  beyaz_esya: "beyaz-esya-ve-elektronik",
  kuyumcu: "kuyumcu-ve-taki",
  foto_video: "fotograf-ve-video",
  balayi: "balayi-ve-seyahat",
};

type T = { id: string; title: string; status: string; dueDate: string | null };

/** Bu haftanın odağı: tarihi geçmiş adımlar + önümüzdeki 14 gün içinde yapılması gerekenler (en fazla 6). */
export function weeklyFocus(tasks: T[], todayIso: string) {
  const limit = new Date(Date.parse(`${todayIso}T12:00:00Z`) + 14 * 864e5).toISOString().slice(0, 10);
  const open = tasks.filter((t) => t.status === "todo" && t.dueDate);
  const overdue = open.filter((t) => t.dueDate! < todayIso).sort((a, b) => a.dueDate!.localeCompare(b.dueDate!));
  const soon = open.filter((t) => t.dueDate! >= todayIso && t.dueDate! <= limit).sort((a, b) => a.dueDate!.localeCompare(b.dueDate!));
  return { overdue: overdue.slice(0, 6), soon: soon.slice(0, Math.max(0, 6 - Math.min(overdue.length, 6))) };
}

/** Bütçe ayrılmış ama henüz hiçbir harcama / firma girilmemiş kalemler → firma araması önerisi. */
export function vendorGaps(categories: { key: string; name: string; allocated: number; used: number }[]) {
  return categories.filter((c) => c.allocated > 0 && c.used === 0 && BUDGET_KEY_CATEGORY[c.key]).map((c) => ({ name: c.name, kategori: BUDGET_KEY_CATEGORY[c.key] }));
}
