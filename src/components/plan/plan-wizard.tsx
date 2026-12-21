"use client";
import { useMemo, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { useDistricts } from "@/components/home/district-select";
import { cn } from "@/lib/cn";
import { BUDGET_RANGES, CONCEPTS, SERVICE_NEEDS } from "@/lib/wedding-options";

type City = { id: number; name: string };
export type WizardInitial = { tarih?: string; il?: string; ilce?: string; misafir?: string; butce?: string; hizmet?: string[]; konsept?: string };

const NEED_ICONS: Record<string, string> = {
  salon: "Landmark", organizasyon: "Flower2", gelinlik: "Shirt", damatlik: "Shirt", fotograf: "Camera", kuyumcu: "Gem", ceyiz: "Sofa",
  mobilya: "Armchair", beyaz_esya: "Refrigerator", kuafor: "Sparkles", davetiye: "Mail", muzik: "Music", gelin_arabasi: "Car", balayi: "Plane",
};

const STEPS = [
  { key: "tarih", title: "Düğün tarihiniz ne zaman?", hint: "Plan, bu tarihten geriye doğru ay ay hazırlanır.", icon: "CalendarHeart" },
  { key: "yer", title: "Nerede evleniyorsunuz?", hint: "Şehrinizdeki gerçek firmaları ve yoğun sezonu gösteririz.", icon: "MapPin" },
  { key: "misafir", title: "Kaç misafir bekliyorsunuz?", hint: "Yaklaşık bir sayı yeterli, sonra değiştirebilirsiniz.", icon: "Users" },
  { key: "butce", title: "Toplam bütçeniz ne kadar?", hint: "Bütçenizi kalemlere böler, kişi başı tutarı hesaplarız.", icon: "Wallet" },
  { key: "hizmet", title: "Hangi hizmetlere ihtiyacınız var?", hint: "Seçtiklerinize göre adımlar ve bütçe kalemleri oluşur.", icon: "LayoutGrid" },
] as const;

const GUEST_PRESETS = [50, 100, 200, 300, 500, 800];
const fmt = (n: number) => new Intl.NumberFormat("tr-TR").format(n);
const digits = (s: string) => s.replace(/\D/g, "").slice(0, 10);

export function PlanWizard({ cities, initial = {}, compact = false }: { cities: City[]; initial?: WizardInitial; compact?: boolean }) {
  const [step, setStep] = useState(0);
  const [tarih, setTarih] = useState(initial.tarih ?? "");
  const [noDate, setNoDate] = useState(!!initial.il && !initial.tarih);
  const [il, setIl] = useState(initial.il ?? "");
  const [ilce, setIlce] = useState(initial.ilce ?? "");
  const [misafir, setMisafir] = useState(initial.misafir ?? "");
  const [butce, setButce] = useState(digits(initial.butce ?? ""));
  const [hizmet, setHizmet] = useState<string[]>(initial.hizmet?.length ? initial.hizmet : ["salon", "organizasyon", "gelinlik", "fotograf"]);
  const [konsept, setKonsept] = useState(initial.konsept ?? "");
  const districts = useDistricts(il);
  const formRef = useRef<HTMLFormElement>(null);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const last = STEPS.length - 1;
  const cur = STEPS[step];
  const canNext = step === 1 ? !!il : true;
  const cityName = cities.find((c) => String(c.id) === il)?.name;

  const next = () => {
    if (!canNext) return;
    if (step < last) setStep(step + 1);
    else formRef.current?.requestSubmit();
  };

  const summary = [
    tarih && !noDate ? new Date(`${tarih}T12:00:00`).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : "Tarih belli değil",
    cityName ?? null,
    misafir ? `${fmt(Number(misafir))} misafir` : null,
    butce ? `${fmt(Number(butce))} ₺` : null,
  ].filter(Boolean);

  return (
    <form
      ref={formRef}
      action="/dugun-planla"
      method="get"
      className={cn("overflow-hidden rounded-[28px] border border-white/70 bg-white shadow-[0_30px_60px_-30px_rgb(90_0_91/0.45)]", compact && "shadow-[var(--shadow-card)]")}
      onKeyDown={(e) => {
        if (e.key === "Enter" && (e.target as HTMLElement).tagName === "INPUT") {
          e.preventDefault();
          next();
        }
      }}
    >
      {/* Gönderilecek değerler */}
      {tarih && !noDate && <input type="hidden" name="tarih" value={tarih} />}
      {il && <input type="hidden" name="il" value={il} />}
      {ilce && <input type="hidden" name="ilce" value={ilce} />}
      {misafir && <input type="hidden" name="misafir" value={misafir} />}
      {butce && <input type="hidden" name="butce" value={butce} />}
      {hizmet.map((h) => (
        <input key={h} type="hidden" name="hizmet" value={h} />
      ))}
      {konsept && <input type="hidden" name="konsept" value={konsept} />}

      {/* Üst: ilerleme */}
      <div className="border-b border-line bg-gradient-to-r from-powder-50 to-white px-5 pt-5 pb-4 sm:px-7">
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs font-semibold tracking-[0.25em] text-brand uppercase">
            Adım {step + 1} / {STEPS.length}
          </p>
          <p className="text-xs text-muted">Yaklaşık 30 saniye</p>
        </div>
        <ol className="mt-3 grid grid-cols-5 gap-1.5" aria-label="Adımlar">
          {STEPS.map((s, i) => (
            <li key={s.key}>
              <button
                type="button"
                onClick={() => (i <= step || il) && setStep(i)}
                aria-current={i === step ? "step" : undefined}
                aria-label={`${i + 1}. adım: ${s.title}`}
                className={cn("block h-1.5 w-full rounded-full transition-colors", i < step ? "bg-brand" : i === step ? "brand-gradient" : "bg-line")}
              />
            </li>
          ))}
        </ol>
      </div>

      <div className="px-5 py-6 sm:px-7 sm:py-7">
        <div key={cur.key} className="plan-step">
          <div className="flex items-start gap-3.5">
            <span className="brand-gradient grid size-11 shrink-0 place-items-center rounded-2xl text-white shadow-[0_10px_20px_-10px_rgb(255_0_94/0.8)]">
              <Icon name={cur.icon} className="size-5.5" />
            </span>
            <div>
              <h2 className="font-display text-xl font-semibold text-plum sm:text-2xl">{cur.title}</h2>
              <p className="mt-0.5 text-sm text-muted">{cur.hint}</p>
            </div>
          </div>

          <div className="mt-6 min-h-[150px]">
            {step === 0 && (
              <div className="space-y-4">
                <label className={cn("block rounded-2xl border-2 px-4 py-3 transition-colors", noDate ? "border-line opacity-50" : "border-brand/30 focus-within:border-brand")}>
                  <span className="block text-xs font-semibold text-muted">Düğün tarihi</span>
                  <input
                    type="date"
                    value={tarih}
                    min={today}
                    max="2035-12-31"
                    disabled={noDate}
                    onChange={(e) => setTarih(e.target.value)}
                    className="mt-1 w-full bg-transparent font-display text-lg font-semibold text-ink focus:outline-none"
                    aria-label="Düğün tarihi"
                  />
                </label>
                <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-line px-4 py-3 text-sm font-medium text-ink has-[:checked]:border-brand has-[:checked]:bg-brand-50">
                  <input type="checkbox" checked={noDate} onChange={(e) => setNoDate(e.target.checked)} className="size-4.5 accent-brand" />
                  Henüz tarih belirlemedik
                  <span className="ml-auto text-xs text-muted">Plan &quot;kaç ay kala&quot; dönemlerine göre hazırlanır</span>
                </label>
              </div>
            )}

            {step === 1 && (
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block rounded-2xl border-2 border-brand/30 px-4 py-3 focus-within:border-brand">
                  <span className="block text-xs font-semibold text-muted">İl</span>
                  <select
                    value={il}
                    onChange={(e) => {
                      setIl(e.target.value);
                      setIlce("");
                    }}
                    className="mt-1 w-full bg-transparent text-base font-semibold text-ink focus:outline-none"
                    aria-label="İl"
                    autoFocus
                  >
                    <option value="">İl seçin</option>
                    {cities.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={cn("block rounded-2xl border-2 border-line px-4 py-3 focus-within:border-brand", !il && "opacity-50")}>
                  <span className="block text-xs font-semibold text-muted">İlçe (isteğe bağlı)</span>
                  <select value={ilce} disabled={!il} onChange={(e) => setIlce(e.target.value)} className="mt-1 w-full bg-transparent text-base font-semibold text-ink focus:outline-none" aria-label="İlçe">
                    <option value="">Tüm ilçeler</option>
                    {districts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </label>
                {!il && <p className="text-sm text-muted sm:col-span-2">Devam etmek için bir il seçin.</p>}
              </div>
            )}

            {step === 2 && (
              <div>
                <div className="flex items-end gap-3">
                  <label className="block flex-1 rounded-2xl border-2 border-brand/30 px-4 py-3 focus-within:border-brand">
                    <span className="block text-xs font-semibold text-muted">Misafir sayısı</span>
                    <input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={5000}
                      value={misafir}
                      onChange={(e) => setMisafir(digits(e.target.value).slice(0, 4))}
                      placeholder="Örn. 300"
                      className="mt-1 w-full bg-transparent font-display text-2xl font-semibold text-ink focus:outline-none"
                      autoFocus
                    />
                  </label>
                </div>
                <input
                  type="range"
                  min={20}
                  max={1500}
                  step={10}
                  value={Number(misafir) || 20}
                  onChange={(e) => setMisafir(e.target.value)}
                  className="mt-5 w-full accent-brand"
                  aria-label="Misafir sayısı kaydırıcısı"
                />
                <div className="mt-4 flex flex-wrap gap-2">
                  {GUEST_PRESETS.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setMisafir(String(g))}
                      className={cn("rounded-full border px-4 py-1.5 text-sm font-semibold", misafir === String(g) ? "border-brand bg-brand text-white" : "border-line text-ink hover:border-brand/50")}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <label className="block rounded-2xl border-2 border-brand/30 px-4 py-3 focus-within:border-brand">
                  <span className="block text-xs font-semibold text-muted">Toplam bütçe</span>
                  <span className="mt-1 flex items-baseline gap-2">
                    <input
                      inputMode="numeric"
                      value={butce ? fmt(Number(butce)) : ""}
                      onChange={(e) => setButce(digits(e.target.value))}
                      placeholder="Örn. 750.000"
                      className="w-full bg-transparent font-display text-2xl font-semibold text-ink focus:outline-none"
                      aria-label="Toplam bütçe (TL)"
                      autoFocus
                    />
                    <span className="font-display text-xl font-semibold text-muted">₺</span>
                  </span>
                </label>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {BUDGET_RANGES.map((b) => (
                    <button
                      key={b.value}
                      type="button"
                      onClick={() => setButce(b.value)}
                      className={cn("rounded-xl border px-3 py-2 text-left text-[13px] font-semibold", butce === b.value ? "border-brand bg-brand-50 text-brand" : "border-line text-ink hover:border-brand/50")}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-xs text-muted">Bütçe belli değilse boş bırakın; plan yine hazırlanır.</p>
              </div>
            )}

            {step === 4 && (
              <div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {SERVICE_NEEDS.map((s) => {
                    const on = hizmet.includes(s.key);
                    return (
                      <button
                        key={s.key}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setHizmet((h) => (on ? h.filter((x) => x !== s.key) : [...h, s.key]))}
                        className={cn("flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[13px] font-semibold transition-colors", on ? "border-brand bg-brand-50 text-brand" : "border-line text-ink hover:border-brand/50")}
                      >
                        <Icon name={NEED_ICONS[s.key] ?? "Circle"} className="size-4 shrink-0" />
                        <span className="min-w-0 flex-1 truncate">{s.label}</span>
                        {on && <Icon name="Check" className="size-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                <label className="mt-4 block text-sm font-semibold text-ink">
                  Düğün konsepti <span className="font-normal text-muted">(isteğe bağlı)</span>
                  <select value={konsept} onChange={(e) => setKonsept(e.target.value)} className="mt-1 block w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm font-normal">
                    <option value="">Henüz karar vermedik</option>
                    {CONCEPTS.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>
              </div>
            )}
          </div>
        </div>

        {summary.length > 0 && step > 0 && (
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">
            <Icon name="Check" className="size-3.5 text-brand" />
            {summary.join(" · ")}
          </p>
        )}

        <div className="mt-5 flex items-center gap-3">
          {step > 0 && (
            <button type="button" onClick={() => setStep(step - 1)} className="flex h-12 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-ink hover:bg-powder-50">
              <Icon name="ChevronLeft" className="size-4" /> Geri
            </button>
          )}
          {step > 1 && step < last && (
            <button type="button" onClick={() => setStep(step + 1)} className="h-12 rounded-full px-3 text-sm font-medium text-muted hover:text-brand">
              Atla
            </button>
          )}
          <button
            type="button"
            onClick={next}
            disabled={!canNext}
            className="brand-gradient ml-auto flex h-12 items-center gap-2 rounded-full px-7 text-[15px] font-semibold text-white shadow-[0_10px_24px_-10px_rgb(255_0_94/0.8)] disabled:opacity-50"
          >
            {step === last ? (
              <>
                <Icon name="Sparkles" className="size-4.5" /> Planımı Oluştur
              </>
            ) : (
              <>
                Devam <Icon name="ArrowRight" className="size-4.5" />
              </>
            )}
          </button>
        </div>
      </div>
      <noscript>
        <p className="px-7 pb-6 text-sm text-muted">Sihirbaz için JavaScript gerekir. Dilerseniz doğrudan ücretsiz kayıt olup ihtiyaç analizini doldurabilirsiniz.</p>
      </noscript>
    </form>
  );
}
