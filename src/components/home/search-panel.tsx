"use client";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { BUDGET_RANGES, CONCEPTS, SERVICE_NEEDS } from "@/lib/wedding-options";
import { useDistricts } from "./district-select";

type City = { id: number; name: string; slug: string };

const TABS = [
  { key: "planla", label: "Düğün Planla", icon: "Heart", cta: "Akıllı Plan Oluştur" },
  { key: "alisveris", label: "Alışveriş Yap", icon: "ShoppingBag", cta: "Ürünleri Keşfet" },
  { key: "teklif", label: "Teklif Al (İhale)", icon: "Gavel", cta: "Teklif Talebi Oluştur" },
  { key: "salon", label: "Salon & Organizasyon", icon: "Landmark", cta: "Mekânları Göster" },
] as const;

const field = "flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-line bg-white px-4 py-2.5 shadow-[var(--shadow-soft)]";
const bare = "w-full min-w-0 truncate bg-transparent text-sm text-muted focus:outline-none";

export function SearchPanel({ cities }: { cities: City[] }) {
  const [tab, setTab] = useState<(typeof TABS)[number]["key"]>("planla");
  const [cityId, setCityId] = useState("");
  const [moreOpen, setMoreOpen] = useState(false);
  const districts = useDistricts(cityId);
  const city = useMemo(() => cities.find((c) => String(c.id) === cityId), [cities, cityId]);
  const active = TABS.find((t) => t.key === tab)!;

  // Sekmeye göre form hedefi
  const action = tab === "salon" ? (city ? `/${city.slug}/dugun-salonlari` : "/kategori/dugun-mekanlari") : tab === "alisveris" ? "/kategoriler" : "/plan";

  return (
    <div className="rounded-[28px] border border-white/70 bg-white/85 p-3 shadow-[0_20px_50px_-20px_rgb(168_45_96/0.35)] backdrop-blur sm:p-4">
      <div role="tablist" aria-label="Arama türü" className="mb-3 flex gap-1.5 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            type="button"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={cn(
              "flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold",
              tab === t.key ? "brand-gradient text-white shadow" : "text-ink hover:bg-powder-50",
            )}
          >
            <Icon name={t.icon} className="size-4.5" />
            {t.label}
          </button>
        ))}
      </div>
      <form action={action} method="get" className="flex flex-col gap-2.5 lg:flex-row lg:items-stretch">
        <input type="hidden" name="mod" value={tab} />
        <label className={cn(field, "lg:flex-[1.5]")}>
          <Icon name="MapPin" className="size-5 shrink-0 text-ink" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-ink">Şehir Seçin</span>
            <select name="il" value={cityId} onChange={(e) => setCityId(e.target.value)} className={bare} aria-label="İl">
              <option value="">Örn. Muğla</option>
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </span>
          <span className="min-w-0 flex-1 border-l border-line pl-3">
            <span className="block text-sm font-semibold text-ink">İlçe</span>
            <select name="ilce" disabled={!cityId} className={bare} aria-label="İlçe" key={cityId}>
              <option value="">{cityId ? "Tümü" : "Örn. Fethiye"}</option>
              {districts.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </span>
        </label>
        {tab !== "alisveris" && (
          <label className={field}>
            <Icon name="CalendarHeart" className="size-5 shrink-0 text-ink" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-ink">Düğün Tarihi</span>
              <input type="date" name="tarih" className={bare} aria-label="Düğün tarihi" min={new Date().toISOString().slice(0, 10)} />
            </span>
          </label>
        )}
        <label className={field}>
          <Icon name="Layers" className="size-5 shrink-0 text-ink" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-ink">Toplam Bütçe</span>
            <select name="butce" className={bare} aria-label="Toplam bütçe">
              <option value="">Bütçe aralığı</option>
              {BUDGET_RANGES.map((b) => (
                <option key={b.value} value={b.value}>
                  {b.label}
                </option>
              ))}
            </select>
          </span>
        </label>
        <div className="relative flex min-w-0 flex-1">
          <button type="button" onClick={() => setMoreOpen((v) => !v)} aria-expanded={moreOpen} className={cn(field, "w-full text-left")}>
            <Icon name="LayoutGrid" className="size-5 shrink-0 text-ink" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-ink">İhtiyaçlarınız</span>
              <span className="block truncate text-sm text-muted">Misafir, hizmetler, konsept…</span>
            </span>
            <Icon name={moreOpen ? "ChevronDown" : "ChevronRight"} className="size-5 text-ink" />
          </button>
          <div className={cn("absolute top-full right-0 left-0 z-30 mt-2 rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-card)] lg:left-auto lg:w-[420px]", !moreOpen && "hidden")}>
            <label className="block text-sm font-semibold text-ink">
              Misafir sayısı
              <input type="number" name="misafir" min={1} max={5000} placeholder="Örn. 300" className="mt-1 block w-full rounded-xl border border-line px-3 py-2 text-sm font-normal" />
            </label>
            <fieldset className="mt-3">
              <legend className="text-sm font-semibold text-ink">İhtiyaç duyulan hizmetler</legend>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {SERVICE_NEEDS.map((s) => (
                  <label key={s.key} className="flex items-center gap-2 text-sm text-ink">
                    <input type="checkbox" name="hizmet" value={s.key} className="size-4 accent-[#A82D60]" /> {s.label}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="mt-3 block text-sm font-semibold text-ink">
              Düğün konsepti
              <select name="konsept" className="mt-1 block w-full rounded-xl border border-line px-3 py-2 text-sm font-normal">
                <option value="">Seçiniz</option>
                {CONCEPTS.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <button type="submit" className="brand-gradient flex h-14 shrink-0 items-center justify-center gap-2.5 rounded-2xl px-7 text-[16px] font-semibold text-white shadow-[0_10px_24px_-10px_rgb(168_45_96/0.8)] lg:h-auto">
          <Icon name="Search" className="size-5" />
          {active.cta}
          <Icon name="Sparkles" className="size-4 text-amber-300" />
        </button>
      </form>
    </div>
  );
}
