/**
 * "Düğününü Planla" sihirbazının kişisel plan önizlemesi (saf fonksiyonlar — birim testleri var).
 *
 * Tamamen kural tabanlıdır, ücretli bir servis veya yapay zekâ kullanmaz:
 *  - Planlama adımları TASK_TEMPLATES'ten, düğün tarihinden geriye sayılarak üretilir (panelde oluşan adımlarla aynı).
 *  - Bütçe dağılımı seçilen hizmetlere göre oransal bölünür (panelde oluşan bütçe kalemleriyle aynı).
 *  - Fiyat uydurulmaz: kategori tutarları yalnızca kullanıcının girdiği toplam bütçenin oransal payıdır.
 */
import { ek } from "./tr-ek";
import { DEFAULT_BUDGET_SPLIT, splitBudget } from "./budget";
import { SERVICE_NEEDS } from "./wedding-options";
import { buildTasks, TASK_TEMPLATES } from "./task-templates";

export const AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

/** İhtiyaç anahtarı → DüğünOS ana/alt kategori slug'ı (firma listeleri ve arama bağlantıları için). */
export const NEED_CATEGORY: Record<string, { slug: string; icon: string }> = {
  salon: { slug: "dugun-mekanlari", icon: "Landmark" },
  organizasyon: { slug: "organizasyon-hizmetleri", icon: "Flower2" },
  gelinlik: { slug: "gelinlik", icon: "Shirt" },
  damatlik: { slug: "damatlik", icon: "Shirt" },
  fotograf: { slug: "fotograf-ve-video", icon: "Camera" },
  kuyumcu: { slug: "kuyumcu-ve-taki", icon: "Gem" },
  ceyiz: { slug: "ceyiz-ve-ev-tekstili", icon: "Sofa" },
  mobilya: { slug: "mobilya-ve-dekorasyon", icon: "Armchair" },
  beyaz_esya: { slug: "beyaz-esya-ve-elektronik", icon: "Refrigerator" },
  kuafor: { slug: "guzellik-ve-bakim", icon: "Sparkles" },
  davetiye: { slug: "davetiye", icon: "Mail" },
  muzik: { slug: "muzik-ve-eglence", icon: "Music" },
  gelin_arabasi: { slug: "gelin-arabasi", icon: "Car" },
  balayi: { slug: "balayi-ve-seyahat", icon: "Plane" },
};

export const DEFAULT_NEEDS = ["salon", "organizasyon", "gelinlik", "fotograf"];

/** Bütçe kalemi → onu gerektiren ihtiyaçlar. Listede olmayan kalem ("diger") her zaman kalır. */
const BUDGET_NEEDS: Record<string, string[]> = {
  salon: ["salon"],
  organizasyon: ["organizasyon"],
  gelinlik_damatlik: ["gelinlik", "damatlik"],
  ceyiz: ["ceyiz"],
  mobilya: ["mobilya"],
  beyaz_esya: ["beyaz_esya"],
  kuyumcu: ["kuyumcu"],
  foto_video: ["fotograf"],
  balayi: ["balayi"],
};

/** Seçilen hizmetlere göre bütçe oranları. Hiç hizmet seçilmediyse varsayılan dağılım kullanılır. */
export function budgetSplitForNeeds(needs: string[]) {
  if (!needs.length) return DEFAULT_BUDGET_SPLIT;
  const out = DEFAULT_BUDGET_SPLIT.filter((x) => !BUDGET_NEEDS[x.key] || BUDGET_NEEDS[x.key].some((n) => needs.includes(n)));
  return out.length > 1 ? out : DEFAULT_BUDGET_SPLIT;
}

export type PlanInput = { date: string | null; guests: number | null; budget: number | null; needs: string[] };

const VALID_NEEDS = new Set<string>(SERVICE_NEEDS.map((s) => s.key));

/** URL parametrelerinden güvenli girdi. budget kuruş cinsindendir. */
export function parsePlanParams(sp: Record<string, string | string[] | undefined>, today = new Date()): PlanInput & { cityId: number | null; districtId: number | null; concept: string | null } {
  const one = (k: string) => {
    const v = sp[k];
    return (Array.isArray(v) ? v[0] : v)?.trim() || undefined;
  };
  const all = (k: string) => {
    const v = sp[k];
    return (Array.isArray(v) ? v : v ? [v] : []).flatMap((x) => x.split(",")).map((x) => x.trim());
  };
  const rawDate = one("tarih");
  const todayIso = today.toISOString().slice(0, 10);
  const date = rawDate && /^\d{4}-\d{2}-\d{2}$/.test(rawDate) && !Number.isNaN(Date.parse(rawDate)) && rawDate >= todayIso && rawDate <= "2035-12-31" ? rawDate : null;
  const int = (k: string, max: number) => {
    const n = Number((one(k) ?? "").replace(/[.\s₺]/g, ""));
    return Number.isInteger(n) && n > 0 && n <= max ? n : null;
  };
  const budgetTl = int("butce", 1_000_000_000);
  const needs = [...new Set(all("hizmet").filter((n) => VALID_NEEDS.has(n)))];
  return {
    date,
    guests: int("misafir", 5000),
    budget: budgetTl ? budgetTl * 100 : null,
    needs,
    cityId: int("il", 81),
    districtId: int("ilce", 100000),
    concept: one("konsept")?.slice(0, 64) ?? null,
  };
}

export function daysBetween(fromIso: string, toIso: string) {
  return Math.round((Date.parse(`${toIso}T12:00:00Z`) - Date.parse(`${fromIso}T12:00:00Z`)) / 864e5);
}

export type PlanTask = { title: string; dueDate: string | null; need: string | null; late: boolean; offsetDays: number };
export type PlanPhase = { key: string; label: string; sub: string; tasks: PlanTask[] };

/** Görev başlığından ilgili ihtiyacı bulur (firma bağlantısı için). */
function needOf(title: string) {
  const t = TASK_TEMPLATES.find((x) => x.title === title);
  return t?.needs?.[0] ?? null;
}

/**
 * Ay ay yol haritası. Tarih varsa adımlar takvim aylarına, yoksa "kaç ay kala" dönemlerine gruplanır.
 * Önerilen zamanı geçmiş adımlar (late) bugünden itibaren sıraya konur; buildTasks ile aynı kural.
 */
export function buildRoadmap(input: PlanInput, today = new Date()): PlanPhase[] {
  const todayIso = today.toISOString().slice(0, 10);
  const needs = input.needs.length ? input.needs : DEFAULT_NEEDS;
  // Tarih zaten girildiyse "tarihi belirle" adımı gösterilmez
  const tasks = buildTasks(input.date, needs).filter((t) => !(input.date && t.title === "Düğün tarihini belirle"));
  const items: PlanTask[] = tasks.map((t) => {
    const tpl = TASK_TEMPLATES.find((x) => x.title === t.title)!;
    const ideal = input.date ? new Date(Date.parse(`${input.date}T12:00:00Z`) - tpl.offsetDays * 864e5).toISOString().slice(0, 10) : null;
    return { title: t.title, dueDate: t.dueDate, need: needOf(t.title), late: !!ideal && ideal < todayIso, offsetDays: tpl.offsetDays };
  });

  const phases = new Map<string, PlanPhase>();
  if (input.date) {
    items.sort((a, b) => (a.dueDate! < b.dueDate! ? -1 : a.dueDate! > b.dueDate! ? 1 : b.offsetDays - a.offsetDays));
    for (const it of items) {
      const [y, m] = it.dueDate!.split("-").map(Number);
      const key = `${y}-${String(m).padStart(2, "0")}`;
      if (!phases.has(key)) {
        const monthsLeft = Math.max(0, (Number(input.date.slice(0, 4)) - y) * 12 + Number(input.date.slice(5, 7)) - m);
        phases.set(key, { key, label: `${AYLAR[m - 1]} ${y}`, sub: monthsLeft === 0 ? "Düğün ayı" : `Düğüne ${monthsLeft} ay var`, tasks: [] });
      }
      phases.get(key)!.tasks.push(it);
    }
  } else {
    const buckets = [
      { min: 270, key: "12-9", label: "12 – 9 ay kala", sub: "Temeller" },
      { min: 150, key: "9-5", label: "9 – 5 ay kala", sub: "Ana firmalar" },
      { min: 60, key: "5-2", label: "5 – 2 ay kala", sub: "Detaylar" },
      { min: 21, key: "2-1", label: "2 – 1 ay kala", sub: "Davet ve resmî işler" },
      { min: 0, key: "son", label: "Son 3 hafta", sub: "Kesinleştirme" },
    ];
    for (const b of buckets) phases.set(b.key, { key: b.key, label: b.label, sub: b.sub, tasks: [] });
    for (const it of [...items].sort((a, b) => b.offsetDays - a.offsetDays)) phases.get(buckets.find((b) => it.offsetDays >= b.min)!.key)!.tasks.push(it);
  }
  return [...phases.values()].filter((p) => p.tasks.length);
}

export type BudgetRow = { key: string; name: string; pct: number; amount: number };

export function buildBudget(input: PlanInput) {
  if (!input.budget) return null;
  const split = budgetSplitForNeeds(input.needs);
  const rows: BudgetRow[] = splitBudget(input.budget, split).map((x) => ({ key: x.key, name: x.name, pct: x.pct, amount: x.amount }));
  const pctSum = split.reduce((s, x) => s + x.pct, 0);
  // Gösterilen yüzde, seçilmeyen kalemler çıkarıldıktan sonraki gerçek pay
  for (const r of rows) r.pct = Math.round((r.pct / pctSum) * 1000) / 10;
  const salon = rows.find((r) => r.key === "salon");
  return {
    total: input.budget,
    rows,
    perGuest: input.guests ? Math.floor(input.budget / input.guests / 100) * 100 : null,
    salonPerGuest: salon && input.guests ? Math.floor(salon.amount / input.guests / 100) * 100 : null,
  };
}

/** Takvime göre dürüst uyarılar ve ipuçları (yalnızca girilen verilerden ve TÜİK aylarından türetilir). */
export function planInsights(input: PlanInput & { topMonths?: string[]; cityName?: string | null }, today = new Date()) {
  const out: { icon: string; tone: "warning" | "info" | "success"; title: string; text: string }[] = [];
  const todayIso = today.toISOString().slice(0, 10);
  if (input.date) {
    const d = daysBetween(todayIso, input.date);
    const month = AYLAR[Number(input.date.slice(5, 7)) - 1];
    if (d < 120)
      out.push({ icon: "Timer", tone: "warning", title: "Sıkışık bir takvim", text: `Düğününüze ${d} gün var. Önerilen zamanı geçmiş adımları önümüzdeki haftalara sıraladık; önce salon ve ana firmaları kesinleştirin.` });
    else if (d < 300)
      out.push({ icon: "Hourglass", tone: "info", title: "Zamanınız var ama acele edin", text: `Düğününüze ${d} gün var. Popüler salonlar ve fotoğrafçılar genellikle aylar önceden dolar; ilk iki adımı bu ay tamamlamaya çalışın.` });
    else out.push({ icon: "CalendarCheck", tone: "success", title: "Rahat bir başlangıç", text: `Düğününüze ${d} gün var. Bu sürede tüm hazırlıkları acele etmeden, teklif karşılaştırarak yapabilirsiniz.` });
    if (input.topMonths?.length && input.cityName && input.topMonths.slice(0, 3).includes(month))
      out.push({
        icon: "TriangleAlert",
        tone: "warning",
        title: `${month}, ${input.cityName} için yoğun sezon`,
        text: `TÜİK verisine göre ${ek(input.cityName, "de")} en çok evlenilen aylar ${input.topMonths.slice(0, 3).join(", ")}. Bu aylarda tarih bulmak zorlaşır; salon rezervasyonunu erkenden yapın.`,
      });
    const wd = new Date(`${input.date}T12:00:00Z`).getUTCDay();
    if (wd >= 1 && wd <= 4) out.push({ icon: "Coins", tone: "info", title: "Hafta içi tarih avantajı", text: "Hafta içi düğünlerde birçok salon ve firma daha esnek fiyat ve tarih sunar. Teklif isterken bunu belirtin." });
  } else {
    out.push({ icon: "CalendarHeart", tone: "info", title: "Önce tarihi netleştirin", text: "Tarih belli olduğunda adımlarınız gerçek takvime oturur ve firmalardan müsaitlik sorabilirsiniz." });
  }
  return out;
}
