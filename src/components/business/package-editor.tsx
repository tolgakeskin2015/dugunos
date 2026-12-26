"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea, inputClass, useFormResult } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { PACKAGE_TIERS, type PackageItemInput } from "@/lib/catalog";
import { CURRENCIES, LIMITS, MAX_PHOTOS, PRICE_DAYS, PRICE_SESSIONS, formatMoney, type Currency, type DayPlan, type Hotel, type KindField, type PackageDetails, type PackageKind, type PackagePhoto } from "@/lib/package-kinds";
import { parseTRYToKurus } from "@/lib/money";
import { savePackage } from "@/server/actions/catalog";
import { requestUploadUrl } from "@/server/actions/uploads";
import { shrinkImage } from "@/lib/client-image";
import { ItemsEditor } from "./catalog-forms";

export type EditorDefaults = {
  id?: string;
  name?: string;
  tier?: string;
  description?: string | null;
  status?: string;
  details?: PackageDetails;
  items?: PackageItemInput[];
};

type PriceInput = { label: string; start: string; end: string; days: string; session: string; price: string; note: string };
export type Pending = { key: string; label: string; preview: string; file?: File; ticket?: string; busy: boolean; error?: string };

const tl = (k: number | null | undefined) => (k === null || k === undefined ? "" : String(k / 100).replace(".", ","));
const blankPrice = (): PriceInput => ({ label: "", start: "", end: "", days: "", session: "", price: "", note: "" });
const smallInput = "min-w-0 rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-stone-400 focus:border-brand focus:ring-2 focus:ring-brand/15 focus:outline-none";

export function Section({ n, id, title, icon, hint, children }: { n: number; id: string; title: string; icon: string; hint?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 rounded-2xl border border-line bg-white">
      <header className="flex items-start gap-3 border-b border-line px-5 py-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-powder-50 text-brand"><Icon name={icon} className="size-[18px]" /></span>
        <div className="min-w-0">
          <h3 className="font-display text-[17px] font-semibold text-ink"><span className="mr-1.5 text-muted">{n}.</span>{title}</h3>
          {hint && <p className="mt-0.5 text-[13px] text-muted">{hint}</p>}
        </div>
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}

export function Chips({ options, value, onChange, label }: { options: string[]; value: string[]; onChange: (v: string[]) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value.includes(o);
        return (
          <button
            key={o}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}
            className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium ring-1 transition-colors", on ? "bg-plum text-white ring-plum" : "bg-white text-ink ring-line hover:ring-brand/40")}
          >
            {on && <Icon name="Check" className="size-3.5" />}{o}
          </button>
        );
      })}
    </div>
  );
}

function FieldInput({ f, value, onChange }: { f: KindField; value: string | string[] | undefined; onChange: (v: string | string[]) => void }) {
  const id = `f-${f.key}`;
  const label = (
    <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
      {f.label}{f.required && <span className="text-brand"> *</span>}{f.hint && <span className="ml-1 font-normal text-muted">{f.hint}</span>}
    </label>
  );
  if (f.type === "multi")
    return (
      <div className={cn("sm:col-span-2", f.wide ? "lg:col-span-3" : "")}>
        <p className="mb-1.5 text-sm font-medium text-ink">{f.label}{f.required && <span className="text-brand"> *</span>}</p>
        <Chips label={f.label} options={f.options ?? []} value={Array.isArray(value) ? value : []} onChange={onChange} />
      </div>
    );
  const v = typeof value === "string" ? value : "";
  return (
    <div className={f.type === "textarea" || f.wide ? "sm:col-span-2 lg:col-span-3" : ""}>
      {label}
      {f.type === "select" ? (
        <select id={id} value={v} onChange={(e) => onChange(e.target.value)} className={cn(inputClass, "pr-8")}>
          <option value="">Seçin</option>
          {f.options?.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : f.type === "textarea" ? (
        <textarea id={id} rows={3} value={v} maxLength={LIMITS.longText} onChange={(e) => onChange(e.target.value)} placeholder={f.placeholder} className={inputClass} />
      ) : (
        <div className="relative">
          <input id={id} value={v} inputMode={f.type === "number" ? "numeric" : undefined} maxLength={f.type === "number" ? 6 : LIMITS.text} onChange={(e) => onChange(f.type === "number" ? e.target.value.replace(/\D/g, "") : e.target.value)} placeholder={f.placeholder} className={cn(inputClass, f.unit ? "pr-20" : "")} />
          {f.unit && <span className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-[13px] text-muted">{f.unit}</span>}
        </div>
      )}
    </div>
  );
}

function ListEditor({ label, icon, placeholder, value, onChange }: { label: string; icon: string; placeholder: string; value: string[]; onChange: (v: string[]) => void }) {
  const [draft, setDraft] = useState("");
  const add = () => {
    const parts = draft.split("\n").map((x) => x.trim()).filter(Boolean);
    if (!parts.length) return;
    onChange([...value, ...parts].slice(0, LIMITS.listItems));
    setDraft("");
  };
  return (
    <div>
      <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-ink"><Icon name={icon} className={cn("size-4", icon === "CircleX" ? "text-muted" : "text-brand")} />{label}</p>
      {value.length > 0 && (
        <ul className="mb-2 space-y-1.5">
          {value.map((x, i) => (
            <li key={`${i}-${x}`} className="flex items-center gap-2 rounded-lg bg-ivory px-3 py-1.5 text-sm text-ink ring-1 ring-line">
              <span className="min-w-0 flex-1 break-words">{x}</span>
              <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className="rounded p-1 text-muted hover:text-red-700" aria-label={`${x} satırını kaldır`}><Icon name="X" className="size-3.5" /></button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <input
          value={draft}
          maxLength={LIMITS.text}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          onPaste={(e) => {
            const t = e.clipboardData.getData("text");
            if (t.includes("\n")) {
              e.preventDefault();
              onChange([...value, ...t.split("\n").map((x) => x.replace(/^[-•*]\s*/, "").trim()).filter(Boolean)].slice(0, LIMITS.listItems));
            }
          }}
          placeholder={placeholder}
          aria-label={`${label}: yeni satır`}
          className={cn(smallInput, "min-w-0 flex-1")}
        />
        <button type="button" onClick={add} className="inline-flex shrink-0 items-center gap-1 rounded-lg px-3 text-sm font-semibold text-brand ring-1 ring-brand/30 hover:bg-brand-50"><Icon name="Plus" className="size-4" />Ekle</button>
      </div>
      <p className="mt-1 text-xs text-muted">Enter ile ekleyin; madde madde listeyi yapıştırırsanız her satır ayrı eklenir.</p>
    </div>
  );
}

function RowTools({ onUp, onDown, onRemove, label }: { onUp?: () => void; onDown?: () => void; onRemove: () => void; label: string }) {
  return (
    <div className="flex items-center gap-0.5">
      {onUp && <button type="button" onClick={onUp} className="rounded p-1.5 text-muted hover:bg-powder-50 hover:text-brand" aria-label={`${label} yukarı taşı`}><Icon name="ArrowUp" className="size-4" /></button>}
      {onDown && <button type="button" onClick={onDown} className="rounded p-1.5 text-muted hover:bg-powder-50 hover:text-brand" aria-label={`${label} aşağı taşı`}><Icon name="ArrowDown" className="size-4" /></button>}
      <button type="button" onClick={onRemove} className="rounded p-1.5 text-muted hover:bg-red-50 hover:text-red-700" aria-label={`${label} kaldır`}><Icon name="Trash2" className="size-4" /></button>
    </div>
  );
}

const NOTE_SPAN: Record<number, string> = { 2: "lg:col-span-2", 3: "lg:col-span-3", 4: "lg:col-span-4", 5: "lg:col-span-5", 6: "lg:col-span-6", 11: "lg:col-span-11" };

const move = <T,>(xs: T[], i: number, d: -1 | 1) => {
  const j = i + d;
  if (j < 0 || j >= xs.length) return xs;
  const out = [...xs];
  [out[i], out[j]] = [out[j], out[i]];
  return out;
};

export function ErrorFor({ name }: { name: string }) {
  const st = useFormResult();
  const m = st?.fieldErrors?.[name];
  return m ? <p className="mt-2 text-[13px] text-red-700">{m}</p> : null;
}

export function DoneRedirect({ to }: { to: string }) {
  const st = useFormResult();
  const router = useRouter();
  useEffect(() => {
    if (st?.ok) router.push(to);
  }, [st, router, to]);
  return null;
}

/** Etiketli çoklu fotoğraf yükleyici (paket ve model formları). Canlıda dosyalar doğrudan depolamaya yüklenir. */
export function PhotoManager({ labels, max = MAX_PHOTOS, existing, setExisting, pending, setPending, direct }: { labels: string[]; max?: number; existing: PackagePhoto[]; setExisting: (f: (x: PackagePhoto[]) => PackagePhoto[]) => void; pending: Pending[]; setPending: (f: (x: Pending[]) => Pending[]) => void; direct: boolean }) {
  const kind = { photoLabels: labels };
  const [label, setLabel] = useState(kind.photoLabels[0]);
  const fileRef = useRef<HTMLInputElement>(null);
  const localRef = useRef<HTMLInputElement>(null);
  const total = existing.length + pending.length;

  // Yerel geliştirmede dosyalar forma gizli bir dosya alanıyla eklenir
  useEffect(() => {
    if (direct || !localRef.current) return;
    const dt = new DataTransfer();
    for (const p of pending) if (p.file) dt.items.add(p.file);
    localRef.current.files = dt.files;
  }, [pending, direct]);

  const onFiles = async (files: File[]) => {
    const room = max - total;
    // Büyük telefon fotoğrafları yüklemeden önce web boyutuna küçültülür (sayfa hızı, depolama).
    const take = await Promise.all(files.slice(0, Math.max(0, room)).map(shrinkImage));
    const added: Pending[] = take.map((f) => ({ key: `${Date.now()}-${Math.random()}`, label, preview: URL.createObjectURL(f), file: f, busy: direct }));
    setPending((x) => [...x, ...added]);
    if (!direct) return;
    for (const [i, f] of take.entries()) {
      const key = added[i].key;
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(f.type)) throw new Error("JPG, PNG veya WEBP yükleyin.");
        const r = await requestUploadUrl({ name: f.name, size: f.size, type: f.type });
        if ("error" in r) throw new Error(r.error);
        const put = await fetch(r.url, { method: "PUT", body: f, headers: { "Content-Type": f.type } });
        if (!put.ok) throw new Error("Yüklenemedi.");
        setPending((x) => x.map((p) => (p.key === key ? { ...p, busy: false, ticket: r.ticket, file: undefined } : p)));
      } catch (e) {
        setPending((x) => x.map((p) => (p.key === key ? { ...p, busy: false, error: e instanceof Error ? e.message : "Yüklenemedi." } : p)));
      }
    }
  };

  const tile = "group relative overflow-hidden rounded-xl bg-ivory ring-1 ring-line";
  const labelSelect = (value: string, onChange: (v: string) => void, aria: string) => (
    <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={aria} className="w-full border-0 border-t border-line bg-white px-2 py-1.5 text-xs text-ink focus:ring-0">
      {kind.photoLabels.map((l) => <option key={l}>{l}</option>)}
    </select>
  );

  return (
    <div>
      <input type="hidden" name="photos" value={JSON.stringify(existing)} />
      <input type="hidden" name="newPhotoLabels" value={JSON.stringify(pending.filter((p) => !p.error).map((p) => p.label))} />
      {direct ? pending.filter((p) => p.ticket).map((p) => <input key={p.key} type="hidden" name="newPhotos__staged" value={p.ticket} />) : <input ref={localRef} type="file" name="newPhotos" multiple hidden tabIndex={-1} aria-hidden />}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {existing.map((p, i) => (
          <figure key={p.id} className={tile}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/api/v1/media/${p.id}`} alt={p.label} className="aspect-[4/3] w-full object-cover" />
            {i === 0 && <span className="absolute top-2 left-2 rounded-full bg-plum px-2 py-0.5 text-[11px] font-semibold text-white">Kapak</span>}
            <div className="absolute top-1.5 right-1.5 flex gap-1 rounded-lg bg-white/95 p-0.5 opacity-100 shadow-sm sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100">
              {i > 0 && <button type="button" onClick={() => setExisting((x) => [x[i], ...x.filter((_, j) => j !== i)])} className="rounded px-1.5 py-1 text-[11px] font-semibold text-plum hover:bg-powder-50">Kapak yap</button>}
              <button type="button" onClick={() => setExisting((x) => x.filter((_, j) => j !== i))} className="rounded p-1 text-muted hover:text-red-700" aria-label="Fotoğrafı kaldır"><Icon name="Trash2" className="size-3.5" /></button>
            </div>
            {labelSelect(p.label, (v) => setExisting((x) => x.map((q, j) => (j === i ? { ...q, label: v } : q))), `${i + 1}. fotoğraf etiketi`)}
          </figure>
        ))}
        {pending.map((p) => (
          <figure key={p.key} className={tile}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.preview} alt="" className={cn("aspect-[4/3] w-full object-cover", p.busy && "opacity-50")} />
            {existing.length === 0 && pending[0]?.key === p.key && !p.error && <span className="absolute top-2 left-2 rounded-full bg-plum px-2 py-0.5 text-[11px] font-semibold text-white">Kapak</span>}
            {p.busy && <span className="absolute inset-0 grid place-items-center text-xs font-semibold text-plum">Yükleniyor…</span>}
            {p.error && <span className="absolute inset-x-2 top-2 rounded-lg bg-red-50 px-2 py-1 text-[11px] text-red-800">{p.error}</span>}
            <button type="button" onClick={() => setPending((x) => x.filter((q) => q.key !== p.key))} className="absolute top-1.5 right-1.5 rounded-lg bg-white/95 p-1 text-muted shadow-sm hover:text-red-700" aria-label="Fotoğrafı kaldır"><Icon name="Trash2" className="size-3.5" /></button>
            {labelSelect(p.label, (v) => setPending((x) => x.map((q) => (q.key === p.key ? { ...q, label: v } : q))), "Yeni fotoğraf etiketi")}
          </figure>
        ))}
        {total < max && (
          <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line p-3 text-center sm:aspect-auto sm:min-h-[150px]">
            <Icon name="ImagePlus" className="size-6 text-brand" />
            <select value={label} onChange={(e) => setLabel(e.target.value)} aria-label="Yüklenecek fotoğrafların etiketi" className="w-full max-w-[11rem] rounded-lg border border-line bg-white px-2 py-1 text-xs">
              {kind.photoLabels.map((l) => <option key={l}>{l}</option>)}
            </select>
            <button type="button" onClick={() => fileRef.current?.click()} className="rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-600">Fotoğraf seç</button>
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              hidden
              onChange={(e) => {
                const fs = Array.from(e.currentTarget.files ?? []);
                e.currentTarget.value = "";
                if (fs.length) void onFiles(fs);
              }}
            />
          </div>
        )}
      </div>
      <p className="mt-2 text-xs text-muted">{total}/{max} fotoğraf · JPG, PNG veya WEBP, en fazla 10 MB. İlk fotoğraf kapak olarak kullanılır; her fotoğrafa etiket seçin ({kind.photoLabels.slice(0, 4).join(", ")}…).</p>
      <ErrorFor name="photos" />
    </div>
  );
}

/** Kategoriye özel paket düzenleyici. */
export function PackageEditor({ kind, d, services, canPublish, direct, backHref }: { kind: PackageKind; d: EditorDefaults; services: { id: string; name: string; price: string }[]; canPublish: boolean; direct: boolean; backHref: string }) {
  const init = d.details;
  const [fields, setFields] = useState<Record<string, string | string[]>>(init?.fields ?? {});
  const [lists, setLists] = useState<Record<string, string[]>>(init?.lists ?? {});
  const [extras, setExtras] = useState<string[]>(init?.extras ?? []);
  const [hotels, setHotels] = useState<Hotel[]>(init?.hotels?.length ? init.hotels : kind.hotels ? [{ name: "" }] : []);
  const [days, setDays] = useState<DayPlan[]>(init?.itinerary?.length ? init.itinerary : kind.itinerary ? [{ title: "", text: "" }] : []);
  const [currency, setCurrency] = useState<Currency>(init?.currency ?? "TRY");
  const [basis, setBasis] = useState(init?.basis || kind.pricing.bases[0]);
  const [prices, setPrices] = useState<PriceInput[]>(
    init?.prices?.length ? init.prices.map((r) => ({ label: r.label, start: r.start ?? "", end: r.end ?? "", days: r.days ?? "", session: r.session ?? "", price: tl(r.price), note: r.note ?? "" })) : [blankPrice()],
  );
  const [terms, setTerms] = useState<Record<string, string>>(init?.terms ?? {});
  const [items, setItems] = useState<PackageItemInput[]>(d.items?.length ? d.items : [{ description: "", amount: "", serviceId: "" }]);
  const [photos, setPhotos] = useState<PackagePhoto[]>(init?.photos ?? []);
  const [pending, setPending] = useState<Pending[]>([]);
  const uploading = pending.some((p) => p.busy);

  const details = useMemo(
    () => ({ fields, lists, extras, hotels, itinerary: days, currency, basis, prices, terms }),
    [fields, lists, extras, hotels, days, currency, basis, prices, terms],
  );
  const cols = new Set(kind.pricing.columns);
  // Masaüstünde fiyat satırı 12 sütunluk ızgarada tek satıra sığar; not alanı kalan genişliği alır
  const used = 3 + 2 + 1 + (cols.has("dates") ? 4 : 0) + (cols.has("days") ? 2 : 0) + (cols.has("session") ? 1 : 0);
  const noteSpan = used >= 12 ? 11 : 12 - used;
  const minPrice = prices.map((p) => parseTRYToKurus(p.price)).filter((x): x is number => !!x && x > 0);
  const cur: Currency = kind.pricing.currencies ? currency : "TRY";
  const updPrice = (i: number, patch: Partial<PriceInput>) => setPrices((xs) => xs.map((x, j) => (j === i ? { ...x, ...patch } : x)));

  let n = 0;
  const nav: { id: string; label: string }[] = [
    { id: "p-temel", label: "Temel bilgiler" },
    ...kind.sections.map((s, i) => ({ id: `p-s${i}`, label: s.title })),
    ...(kind.hotels ? [{ id: "p-otel", label: "Oteller" }] : []),
    ...(kind.itinerary ? [{ id: "p-program", label: "Program" }] : []),
    ...(kind.itemized ? [{ id: "p-kalem", label: "Kalemler" }] : []),
    { id: "p-fiyat", label: "Fiyatlar" },
    { id: "p-kapsam", label: "Kapsam" },
    { id: "p-foto", label: "Fotoğraflar" },
    { id: "p-kosul", label: "Koşullar" },
  ];

  return (
    <ActionForm action={savePackage} className="space-y-4">
      <DoneRedirect to={backHref} />
      <input type="hidden" name="id" value={d.id ?? ""} />
      <input type="hidden" name="kind" value={kind.key} />
      <input type="hidden" name="details" value={JSON.stringify(details)} />
      <input type="hidden" name="items" value={JSON.stringify(kind.itemized ? items : [])} />

      <nav aria-label="Form bölümleri" className="sticky top-16 z-10 -mx-1 flex gap-1.5 overflow-x-auto bg-ivory/95 px-1 py-2 backdrop-blur">
        {nav.map((x) => (
          <a key={x.id} href={`#${x.id}`} className="shrink-0 rounded-full bg-white px-3 py-1 text-[13px] font-medium text-ink ring-1 ring-line hover:text-brand">{x.label}</a>
        ))}
      </nav>

      <Section n={++n} id="p-temel" title="Temel bilgiler" icon="PenLine" hint={kind.intro}>
        <div className="grid gap-4 sm:grid-cols-4">
          <Field label="Paket adı *" name="name" className="sm:col-span-3"><Input name="name" maxLength={200} required defaultValue={d.name ?? ""} placeholder={kind.namePlaceholder} /></Field>
          <Field label="Seviye" name="tier">
            <Select name="tier" defaultValue={d.tier ?? "standart"}>{Object.entries(PACKAGE_TIERS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select>
          </Field>
          <Field label="Kısa tanıtım" name="description" className="sm:col-span-4"><Textarea name="description" rows={3} maxLength={2000} defaultValue={d.description ?? ""} placeholder={kind.descriptionPlaceholder} /></Field>
        </div>
      </Section>

      {kind.sections.map((sec, i) => (
        <Section key={sec.title} n={++n} id={`p-s${i}`} title={sec.title} icon={sec.icon}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sec.fields.map((f) => (
              <FieldInput key={f.key} f={f} value={fields[f.key]} onChange={(v) => setFields((x) => ({ ...x, [f.key]: v }))} />
            ))}
          </div>
          {sec.fields.map((f) => <ErrorFor key={f.key} name={f.key} />)}
        </Section>
      ))}

      {kind.hotels && (
        <Section n={++n} id="p-otel" title="Oteller ve konaklama" icon="BedDouble" hint="Rotalı turlarda her otel için ayrı satır ekleyin.">
          <div className="space-y-3">
            {hotels.map((h, i) => {
              const set = (patch: Partial<Hotel>) => setHotels((xs) => xs.map((x, j) => (j === i ? { ...x, ...patch } : x)));
              return (
                <div key={i} className="grid gap-2 rounded-xl border border-line p-3 sm:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_5rem_5rem_auto] lg:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)_5rem_5rem_minmax(0,1.3fr)_minmax(0,1.3fr)_auto]">
                  <input value={h.name} maxLength={LIMITS.text} onChange={(e) => set({ name: e.target.value })} placeholder="Otel adı" aria-label={`${i + 1}. otel adı`} className={smallInput} />
                  <input value={h.location ?? ""} maxLength={LIMITS.text} onChange={(e) => set({ location: e.target.value })} placeholder="Şehir / bölge" aria-label={`${i + 1}. otel konumu`} className={smallInput} />
                  <select value={h.stars ?? ""} onChange={(e) => set({ stars: e.target.value })} aria-label={`${i + 1}. otel yıldızı`} className={smallInput}>
                    <option value="">Yıldız</option>
                    {["3", "4", "5", "6", "7"].map((s) => <option key={s} value={s}>{s}★</option>)}
                  </select>
                  <input value={h.nights ?? ""} inputMode="numeric" maxLength={2} onChange={(e) => set({ nights: e.target.value.replace(/\D/g, "") })} placeholder="Gece" aria-label={`${i + 1}. otel gece sayısı`} className={smallInput} />
                  <input value={h.room ?? ""} maxLength={LIMITS.text} onChange={(e) => set({ room: e.target.value })} placeholder="Oda tipi" aria-label={`${i + 1}. otel oda tipi`} className={cn(smallInput, "sm:col-span-2 lg:col-span-1")} />
                  <input value={h.board ?? ""} maxLength={LIMITS.text} onChange={(e) => set({ board: e.target.value })} placeholder="Pansiyon" aria-label={`${i + 1}. otel pansiyon`} className={cn(smallInput, "sm:col-span-2 lg:col-span-1")} />
                  <RowTools label={`${i + 1}. otel`} onUp={i > 0 ? () => setHotels((x) => move(x, i, -1)) : undefined} onRemove={() => setHotels((x) => x.filter((_, j) => j !== i))} />
                </div>
              );
            })}
          </div>
          {hotels.length < LIMITS.hotels && <button type="button" onClick={() => setHotels((x) => [...x, { name: "" }])} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"><Icon name="Plus" className="size-4" />Otel ekle</button>}
          <ErrorFor name="hotels" />
        </Section>
      )}

      {kind.itinerary && (
        <Section n={++n} id="p-program" title="Gün gün program" icon="Route" hint="Her gün için kısa bir başlık ve açıklama yazın. Serbest günleri de belirtin.">
          <ol className="space-y-3">
            {days.map((x, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-plum text-xs font-bold text-white">{i + 1}</span>
                <div className="grid min-w-0 flex-1 gap-2">
                  <div className="flex gap-2">
                    <input value={x.title} maxLength={LIMITS.text} onChange={(e) => setDays((xs) => xs.map((y, j) => (j === i ? { ...y, title: e.target.value } : y)))} placeholder={`${i + 1}. gün başlığı, ör. İstanbul – Malé uçuşu, otele transfer`} aria-label={`${i + 1}. gün başlığı`} className={cn(smallInput, "flex-1")} />
                    <RowTools label={`${i + 1}. gün`} onUp={i > 0 ? () => setDays((d) => move(d, i, -1)) : undefined} onDown={i < days.length - 1 ? () => setDays((d) => move(d, i, 1)) : undefined} onRemove={() => setDays((d) => d.filter((_, j) => j !== i))} />
                  </div>
                  <textarea value={x.text ?? ""} rows={2} maxLength={LIMITS.longText} onChange={(e) => setDays((xs) => xs.map((y, j) => (j === i ? { ...y, text: e.target.value } : y)))} placeholder="Günün akışı, öğünler, aktiviteler…" aria-label={`${i + 1}. gün açıklaması`} className={smallInput} />
                </div>
              </li>
            ))}
          </ol>
          {days.length < LIMITS.days && <button type="button" onClick={() => setDays((x) => [...x, { title: "", text: "" }])} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"><Icon name="Plus" className="size-4" />Gün ekle</button>}
          <ErrorFor name="itinerary" />
        </Section>
      )}

      {kind.itemized && (
        <Section n={++n} id="p-kalem" title="Paket kalemleri" icon="ListChecks" hint="Her kalemi tutarıyla girin; çiftler neye ne ödediğini net görür.">
          <ItemsEditor items={items} setItems={setItems} services={services} />
        </Section>
      )}

      <Section n={++n} id="p-fiyat" title={kind.pricing.title} icon="Tags" hint={kind.pricing.hint}>
        <div className="mb-4 flex flex-wrap items-end gap-3">
          <label className="text-sm font-medium text-ink">
            <span className="mb-1.5 block">Fiyat birimi</span>
            <select value={basis} onChange={(e) => setBasis(e.target.value)} className={cn(inputClass, "w-auto pr-8")}>{kind.pricing.bases.map((b) => <option key={b}>{b}</option>)}</select>
          </label>
          {kind.pricing.currencies && (
            <label className="text-sm font-medium text-ink">
              <span className="mb-1.5 block">Para birimi</span>
              <select value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className={cn(inputClass, "w-auto pr-8")}>{Object.entries(CURRENCIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
            </label>
          )}
          {minPrice.length > 0 && <p className="ml-auto rounded-xl bg-powder-50 px-3 py-2 text-sm text-plum">Başlayan fiyat: <strong>{formatMoney(Math.min(...minPrice), cur)}</strong> <span className="text-muted">/ {basis.toLocaleLowerCase("tr")}</span></p>}
        </div>
        <div className="space-y-2">
          {prices.map((r, i) => (
            <div key={i} className="grid gap-2 rounded-xl border border-line p-3 sm:grid-cols-2 lg:grid-cols-12">
              <input value={r.label} maxLength={LIMITS.text} onChange={(e) => updPrice(i, { label: e.target.value })} placeholder={kind.pricing.rowPlaceholder} aria-label={`${i + 1}. fiyat satırı adı`} className={cn(smallInput, "lg:col-span-3")} />
              {cols.has("dates") && (
                <>
                  <label className="flex items-center gap-2 text-xs text-muted lg:col-span-2"><span className="w-14 shrink-0 lg:hidden">Başlangıç</span><input type="date" value={r.start} onChange={(e) => updPrice(i, { start: e.target.value })} aria-label={`${i + 1}. satır başlangıç tarihi`} className={cn(smallInput, "w-full")} /></label>
                  <label className="flex items-center gap-2 text-xs text-muted lg:col-span-2"><span className="w-14 shrink-0 lg:hidden">Bitiş</span><input type="date" value={r.end} min={r.start || undefined} onChange={(e) => updPrice(i, { end: e.target.value })} aria-label={`${i + 1}. satır bitiş tarihi`} className={cn(smallInput, "w-full")} /></label>
                </>
              )}
              {cols.has("days") && (
                <select value={r.days} onChange={(e) => updPrice(i, { days: e.target.value })} aria-label={`${i + 1}. satır günü`} className={cn(smallInput, "lg:col-span-2")}>
                  <option value="">Gün</option>
                  {PRICE_DAYS.map((x) => <option key={x}>{x}</option>)}
                </select>
              )}
              {cols.has("session") && (
                <select value={r.session} onChange={(e) => updPrice(i, { session: e.target.value })} aria-label={`${i + 1}. satır seansı`} className={cn(smallInput, "lg:col-span-1")}>
                  <option value="">Seans</option>
                  {PRICE_SESSIONS.map((x) => <option key={x}>{x}</option>)}
                </select>
              )}
              <div className="relative lg:col-span-2">
                <input value={r.price} inputMode="decimal" maxLength={20} onChange={(e) => updPrice(i, { price: e.target.value })} placeholder="Fiyat" aria-label={`${i + 1}. satır fiyatı`} className={cn(smallInput, "w-full pr-8")} />
                <span className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-[13px] text-muted">{cur === "TRY" ? "₺" : cur === "EUR" ? "€" : "$"}</span>
              </div>
              <input value={r.note} maxLength={LIMITS.text} onChange={(e) => updPrice(i, { note: e.target.value })} placeholder="Not (isteğe bağlı)" aria-label={`${i + 1}. satır notu`} className={cn(smallInput, NOTE_SPAN[noteSpan])} />
              <div className="flex justify-end lg:col-span-1"><RowTools label={`${i + 1}. fiyat satırı`} onUp={i > 0 ? () => setPrices((x) => move(x, i, -1)) : undefined} onRemove={() => setPrices((x) => (x.length > 1 ? x.filter((_, j) => j !== i) : [blankPrice()]))} /></div>
            </div>
          ))}
        </div>
        {prices.length < LIMITS.prices && <button type="button" onClick={() => setPrices((x) => [...x, blankPrice()])} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"><Icon name="Plus" className="size-4" />{cols.has("dates") ? "Dönem ekle" : "Fiyat seçeneği ekle"}</button>}
        <p className="mt-2 text-xs text-muted">Fiyat girmediğiniz paket “Fiyat için teklif alın” olarak gösterilir. Fiyatlar çiftlere sizin girdiğiniz şekilde gösterilir; kesin fiyat teklifte netleşir.</p>
        <ErrorFor name="prices" />
      </Section>

      <Section n={++n} id="p-kapsam" title="Kapsam" icon="CircleCheck" hint="Neyin fiyata dahil olduğunu açıkça yazmak, çiftlerin en çok sorduğu soruları baştan yanıtlar.">
        <div className={cn("grid gap-6", kind.lists.length > 2 ? "lg:grid-cols-3" : "md:grid-cols-2")}>
          {kind.lists.map((l) => (
            <ListEditor key={l.key} label={l.label} icon={l.icon} placeholder={l.placeholder} value={lists[l.key] ?? []} onChange={(v) => setLists((x) => ({ ...x, [l.key]: v }))} />
          ))}
        </div>
        {kind.extras && (
          <div className="mt-6 border-t border-line pt-5">
            <p className="mb-2 text-sm font-semibold text-ink">{kind.extras.label}</p>
            <Chips label={kind.extras.label} options={kind.extras.options} value={extras} onChange={setExtras} />
          </div>
        )}
      </Section>

      <Section n={++n} id="p-foto" title="Fotoğraflar" icon="Image" hint="Gerçek fotoğraflarınızı yükleyin; stok veya başka firmaya ait görsel kullanmayın.">
        <PhotoManager labels={kind.photoLabels} existing={photos} setExisting={setPhotos} pending={pending} setPending={setPending} direct={direct} />
      </Section>

      <Section n={++n} id="p-kosul" title="Koşullar" icon="ScrollText">
        <div className="grid gap-4 md:grid-cols-2">
          {kind.terms.map((t) => (
            <label key={t.key} className="block text-sm font-medium text-ink">
              <span className="mb-1.5 block">{t.label}</span>
              <textarea rows={3} maxLength={LIMITS.longText} value={terms[t.key] ?? ""} onChange={(e) => setTerms((x) => ({ ...x, [t.key]: e.target.value }))} placeholder={t.placeholder} className={inputClass} />
            </label>
          ))}
        </div>
      </Section>

      <div className="sticky bottom-(--app-tabs) z-10 -mx-1 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-soft backdrop-blur">
        <SubmitButton>{d.id ? "Değişiklikleri kaydet" : "Paketi kaydet"}</SubmitButton>
        {canPublish ? (
          d.status === "active" ? <p className="text-xs text-muted">Yayındaki paket hemen güncellenir.</p> : (
            <label className="flex items-center gap-2 text-sm text-ink"><input type="checkbox" name="publish" value="1" defaultChecked className="size-4 accent-[var(--color-brand)]" />Kaydettiğimde yayına al</label>
          )
        ) : <p className="text-xs text-muted">İşletmeniz onaylanana kadar taslak olarak kaydedilir.</p>}
        {uploading && <p className="text-xs text-plum">Fotoğraflar yükleniyor…</p>}
        <a href={backHref} className="ml-auto text-sm text-muted hover:text-ink">Vazgeç</a>
        <div className="basis-full empty:hidden"><FormAlert /><ErrorFor name="details" /></div>
      </div>
      <UploadGuard busy={uploading} />
    </ActionForm>
  );
}

/** Fotoğraf yüklemesi bitmeden form gönderilmez. */
export function UploadGuard({ busy }: { busy: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const form = ref.current?.closest("form");
    if (!form) return;
    const block = (e: Event) => {
      if (busy) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    };
    form.addEventListener("submit", block, true);
    return () => form.removeEventListener("submit", block, true);
  }, [busy]);
  return <span ref={ref} hidden />;
}
