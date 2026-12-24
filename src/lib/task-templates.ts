/** Başlangıçta verilen bilgiyle zaten tamamlanmış sayılan adımlar */
export const DATE_TASK = "Düğün tarihini belirle";
export const BUDGET_TASK = "Bütçe planı oluştur";

/** İhtiyaç analizine göre önerilen planlama adımları. offsetDays: düğüne kaç gün kala yapılmalı. */
export const TASK_TEMPLATES: { title: string; offsetDays: number; needs?: string[] }[] = [
  { title: DATE_TASK, offsetDays: 365 },
  { title: BUDGET_TASK, offsetDays: 360 },
  { title: "Misafir listesinin ilk taslağını hazırla", offsetDays: 330 },
  { title: "Düğün salonu seç ve rezerve et", offsetDays: 300, needs: ["salon"] },
  { title: "Organizasyon firmasıyla görüş", offsetDays: 240, needs: ["organizasyon"] },
  { title: "Fotoğrafçı ve video ekibini seç", offsetDays: 240, needs: ["fotograf"] },
  { title: "Gelinlik provası için randevu al", offsetDays: 210, needs: ["gelinlik"] },
  { title: "Damatlık seçimi yap", offsetDays: 150, needs: ["damatlik"] },
  { title: "Alyans ve takıları seç", offsetDays: 150, needs: ["kuyumcu"] },
  { title: "Çeyiz listesini oluştur", offsetDays: 180, needs: ["ceyiz"] },
  { title: "Mobilya ve beyaz eşya için teklif al", offsetDays: 150, needs: ["mobilya", "beyaz_esya"] },
  { title: "Balayı planını tamamla", offsetDays: 120, needs: ["balayi"] },
  { title: "Müzik / DJ ile anlaş", offsetDays: 120, needs: ["muzik"] },
  { title: "Davetiyeleri tasarla ve gönder", offsetDays: 60, needs: ["davetiye"] },
  { title: "Kuaför ve makyaj provası", offsetDays: 30, needs: ["kuafor"] },
  { title: "Gelin arabasını ayarla", offsetDays: 30, needs: ["gelin_arabasi"] },
  { title: "Nikâh başvurusu ve belgeleri tamamla", offsetDays: 45 },
  { title: "Misafir katılımlarını (LCV) kesinleştir", offsetDays: 21 },
  { title: "Oturma planını hazırla", offsetDays: 14 },
  { title: "Düğün günü programını tüm firmalarla teyit et", offsetDays: 7 },
];

export function buildTasks(weddingDate: string | null, needs: string[]) {
  const base = weddingDate ? new Date(`${weddingDate}T12:00:00Z`) : null;
  const today = new Date();
  let lateIndex = 0;
  return TASK_TEMPLATES.filter((t) => !t.needs || t.needs.some((n) => needs.includes(n))).map((t, i) => {
    let due: string | null = null;
    if (base) {
      let d = new Date(base.getTime() - t.offsetDays * 864e5);
      // Önerilen tarihi geçmiş adımlar bugünden itibaren 4'er gün arayla sıraya konur (düğün tarihini aşmadan)
      if (d < today) {
        d = new Date(Math.min(today.getTime() + lateIndex++ * 4 * 864e5, base.getTime() - 864e5));
      }
      due = d.toISOString().slice(0, 10);
    }
    return { title: t.title, dueDate: due, sortOrder: i };
  });
}

/**
 * Tarih ya da ihtiyaçlar değişince hazır adımları günceller: bitmemiş hazır adımların günü yeni tarihe göre yeniden
 * hesaplanır, yeni seçilen hizmetlerin adımları eklenir. Çiftin kendi yazdığı adımlara ve bitmişlere dokunulmaz.
 */
export function planTaskChanges(
  existing: { id: string; title: string; status: string; dueDate: string | null }[],
  weddingDate: string | null,
  oldNeeds: string[],
  needs: string[],
) {
  const fresh = new Map(buildTasks(weddingDate, [...new Set([...oldNeeds, ...needs])]).map((t) => [t.title, t]));
  const update = existing.flatMap((t) => {
    const next = fresh.get(t.title);
    return next && t.status !== "done" && next.dueDate !== t.dueDate ? [{ id: t.id, dueDate: next.dueDate }] : [];
  });
  const have = new Set(existing.map((t) => t.title));
  const before = new Set(buildTasks(null, oldNeeds).map((t) => t.title));
  const add = buildTasks(weddingDate, needs).filter((t) => !before.has(t.title) && !have.has(t.title));
  return { update, add };
}
