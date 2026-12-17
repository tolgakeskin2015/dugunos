import type { summarizeBudget } from "./budget";
import { formatTRY } from "./money";

type Summary = ReturnType<typeof summarizeBudget>;

/**
 * Kural tabanlı öneriler (Faz 1). Yalnızca kullanıcının kendi verisinden türetilir, fiyat uydurmaz.
 * Faz 4'te sağlayıcıdan bağımsız yapay zekâ katmanı bu önerileri zenginleştirecek.
 */
export function buildSuggestions(input: { summary: Summary; overdueTasks: number; hasDate: boolean; partnerCount: number; guestCount: number; plannedGuests: number | null }) {
  const out: { text: string; href: string; tone: "warning" | "info" }[] = [];
  const { summary } = input;
  const over = summary.categories.filter((c) => c.over);
  for (const c of over.slice(0, 2)) {
    const extra = c.used - c.allocated;
    const donor = summary.categories.filter((d) => !d.over && d.remaining >= extra).sort((a, b) => b.remaining - a.remaining)[0];
    out.push({
      text: donor
        ? `${c.name} bütçesi ${formatTRY(extra)} aşıldı. ${donor.name} kaleminde ${formatTRY(donor.remaining)} kullanılmamış bütçe var; dağılımı güncellemeyi düşünebilirsiniz.`
        : `${c.name} bütçesi ${formatTRY(extra)} aşıldı. Toplam bütçenizi veya bu kalemi gözden geçirin.`,
      href: "/panel/butce",
      tone: "warning",
    });
  }
  if (summary.overBudget) out.push({ text: `Taahhüt edilen harcamalar toplam bütçenizi ${formatTRY(summary.spent + summary.planned - summary.total)} aşıyor.`, href: "/panel/butce", tone: "warning" });
  if (summary.total === 0) out.push({ text: "Toplam bütçenizi belirleyin; kategori dağılımını sizin için hazırlayalım.", href: "/panel/butce", tone: "info" });
  else if (summary.unallocated > 0) out.push({ text: `${formatTRY(summary.unallocated)} tutarındaki bütçe henüz bir kategoriye ayrılmadı.`, href: "/panel/butce", tone: "info" });
  if (input.overdueTasks > 0) out.push({ text: `Tarihi geçmiş ${input.overdueTasks} planlama adımınız var.`, href: "/panel/planlama", tone: "warning" });
  if (!input.hasDate) out.push({ text: "Düğün tarihinizi belirlediğinizde planlama adımlarınız tarihe göre sıralanır.", href: "/panel/ayarlar#plan", tone: "info" });
  if (input.partnerCount < 2) out.push({ text: "Eşinizi davet edin; ikiniz de kendi hesabınızla aynı plan üzerinde çalışın.", href: "/panel/ayarlar#davet", tone: "info" });
  if (input.plannedGuests && input.guestCount < input.plannedGuests) out.push({ text: `Misafir listenizde ${input.guestCount} kişi var; hedefiniz ${input.plannedGuests} kişi.`, href: "/panel/misafirler", tone: "info" });
  return out;
}
