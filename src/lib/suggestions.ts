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

/**
 * Düğün takvimine göre zamanında hatırlatmalar (yeni araçları doğru anda önerir, menüyü kalabalıklaştırmaz).
 * daysToWedding: bugünden düğüne gün sayısı (geçmişse negatif).
 */
export function stageSuggestions(i: { daysToWedding: number | null; dayPlanItems: number; photoSharing: boolean | null; giftRecords: number; hasRealWedding: boolean; isPartner: boolean; canWeddingDay: boolean }) {
  const out: { text: string; href: string; tone: "warning" | "info" }[] = [];
  const d = i.daysToWedding;
  if (d === null) return out;
  if (d >= 0 && d <= 60 && i.canWeddingDay && i.dayPlanItems === 0)
    out.push({ text: `Düğününüze ${d} gün kaldı. Günün akışını saat saat hazırlayıp firmalarınızla paylaşın.`, href: "/panel/dugun-gunu", tone: "info" });
  if (d >= 0 && d <= 21 && i.photoSharing === false)
    out.push({ text: "Misafirlerinizin çektiği fotoğrafları toplamak için QR ile fotoğraf paylaşımını açın.", href: "/panel/fotograflar", tone: "info" });
  if (d < 0 && i.isPartner && i.giftRecords === 0)
    out.push({ text: "Takılan altınları ve hediyeleri deftere işleyin; teşekkür mesajlarını tek tıkla gönderin.", href: "/panel/hediye-defteri", tone: "info" });
  if (d < 0 && d >= -365 && i.isPartner && !i.hasRealWedding)
    out.push({ text: "Düğününüzü bir hikâyeyle paylaşın; çalıştığınız firmalar da hikâyede yer alır.", href: "/panel/gercek-dugunumuz", tone: "info" });
  return out;
}
