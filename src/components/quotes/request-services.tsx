"use client";
import { useState } from "react";
import { CityDistrictFields } from "@/components/home/district-select";
import { Field, Input, Select, inputClass, useFormResult } from "@/components/ui/form";
import { QuoteFieldInputs } from "@/components/quotes/quote-fields";
import { cn } from "@/lib/cn";
import type { QuoteForm } from "@/lib/quote-forms";

export type ServiceOption = { id: string; name: string; formKey: string; children: { id: string; name: string; formKey: string }[] };
type Defaults = { cityId?: number | null; districtId?: number | null; eventDate?: string | null; guestCount?: number | null };

function DateField({ form, name, defaults, today }: { form: QuoteForm; name: string; defaults: Defaults; today: string }) {
  const wedding = defaults.eventDate ? new Date(`${defaults.eventDate}T12:00:00Z`).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : null;
  const own = form.date.role === "own";
  return (
    <Field label={form.date.label} name={name} hint={form.date.hint} className="flex min-w-0 flex-col justify-end">
      <Input name={name} type="date" min={today} defaultValue={own ? "" : (defaults.eventDate ?? "")} />
      {own && wedding && <p className="mt-1 text-xs text-muted">Düğün tarihiniz: {wedding}</p>}
    </Field>
  );
}

function PeopleField({ form, name, defaults }: { form: QuoteForm; name: string; defaults: Defaults }) {
  const p = form.people;
  if (!p) return null;
  return (
    <Field label={p.label} name={name} hint={p.hint} className="flex min-w-0 flex-col justify-end">
      <Input name={name} type="number" min={1} max={10000} inputMode="numeric" placeholder={p.placeholder} defaultValue={(p.guests ? defaults.guestCount : p.initial) ?? ""} />
    </Field>
  );
}

/** Hizmete özgü sorular. compact: öne çıkanlar açık, kalanlar "daha fazla ayrıntı" altında. */
function Questions({ form, prefix, compact, grid }: { form: QuoteForm; prefix: string; compact?: boolean; grid: string }) {
  const errors = useFormResult()?.fieldErrors ?? {};
  const main = compact ? form.fields.filter((f) => f.brief) : form.fields;
  const more = compact ? form.fields.filter((f) => !f.brief) : [];
  return (
    <>
      <QuoteFieldInputs fields={main} prefix={prefix} />
      {more.length > 0 && (
        <details className="col-span-full rounded-xl border border-line p-3" open={more.some((f) => errors[`${prefix}${f.key}`]) || undefined}>
          <summary className="cursor-pointer text-sm font-medium text-ink">Daha fazla ayrıntı <span className="font-normal text-muted">(isteğe bağlı, daha isabetli fiyat için)</span></summary>
          <div className={cn(grid, "mt-3")}><QuoteFieldInputs fields={more} prefix={prefix} /></div>
        </details>
      )}
    </>
  );
}

/**
 * Hizmet seçimi ve seçilen hizmete özel sorular. Ek hizmetler kendi sorularıyla açılır; düğün tarihi ve davetli
 * sayısı ortaksa yeniden sorulmaz.
 */
export function RequestServices({ options, forms, fixed, defaults, today, grid, cities }: { options: ServiceOption[]; forms: Record<string, QuoteForm>; fixed?: { id: string; formKey: string }; defaults: Defaults; today: string; grid: string; cities: { id: number; name: string }[] }) {
  const [categoryId, setCategoryId] = useState(fixed?.id ?? "");
  const [extras, setExtras] = useState<string[]>([]);
  const flat = options.flatMap((p) => [p, ...p.children]);
  const formKey = fixed?.formKey ?? flat.find((c) => c.id === categoryId)?.formKey;
  const form = formKey ? forms[formKey] : undefined;
  const chosen = options.filter((p) => extras.includes(p.id) && p.id !== categoryId);
  return (
    <>
      {fixed ? (
        <input type="hidden" name="categoryId" value={fixed.id} />
      ) : (
        <Field label="Hizmet" name="categoryId" className="col-span-full">
          <Select name="categoryId" required value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
            <option value="" disabled>Hizmet seçin</option>
            {options.map((p) => (
              <optgroup key={p.id} label={p.name}>
                <option value={p.id}>{p.children.length ? `${p.name} (tümü)` : p.name}</option>
                {p.children.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </optgroup>
            ))}
          </Select>
        </Field>
      )}
      {form ? (
        <div key={form.key} className="contents">
          <DateField form={form} name="eventDate" defaults={defaults} today={today} />
          <Field label="Tarih esnekliği" name="dateFlex" className="flex min-w-0 flex-col justify-end">
            <Select name="dateFlex" defaultValue="exact"><option value="exact">Tarih kesin</option><option value="flexible">Birkaç gün esnek</option><option value="undecided">Henüz belli değil</option></Select>
          </Field>
          <PeopleField form={form} name="guestCount" defaults={defaults} />
          <Questions form={form} prefix="q_" compact={!!fixed} grid={grid} />
        </div>
      ) : (
        <p className="col-span-full rounded-xl bg-powder-50 px-3 py-2 text-sm text-muted">Hizmeti seçince yalnızca o hizmetle ilgili sorular açılır.</p>
      )}
      <CityDistrictFields
        cities={cities}
        defaultCity={defaults.cityId ?? undefined}
        defaultDistrict={defaults.districtId ?? undefined}
        selectClass={inputClass}
        required={false}
        cityLabel={<label htmlFor="cityId" className="mb-1.5 block text-sm font-medium">{form?.cityLabel ?? "İl"}</label>}
        districtLabel={<label htmlFor="districtId" className="mb-1.5 block text-sm font-medium">İlçe (isteğe bağlı)</label>}
      />
      {!fixed && options.length > 1 && (
        <details className="col-span-full rounded-xl border border-line p-3 text-sm">
          <summary className="cursor-pointer font-medium text-ink">Aynı talepte başka hizmetler için de teklif alın <span className="font-normal text-muted">(isteğe bağlı, en fazla 5)</span></summary>
          <p className="mt-2 text-xs text-muted">Seçtiğiniz her hizmet için bölgenizdeki uygun işletmelere kendi sorularıyla ayrı bir talep gider. Açıklamanız hepsine eklenir.</p>
          <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {options.map((p) => (
              <label key={p.id} className={cn("flex items-center gap-2 rounded-lg px-2 py-1 hover:bg-powder-50", p.id === categoryId && "opacity-50")}>
                <input type="checkbox" name="extraCategoryIds" value={p.id} checked={extras.includes(p.id) && p.id !== categoryId} disabled={p.id === categoryId || (chosen.length >= 5 && !extras.includes(p.id))} onChange={(e) => setExtras((x) => (e.target.checked ? [...x, p.id] : x.filter((y) => y !== p.id)))} className="accent-brand" />
                {p.name}
              </label>
            ))}
          </div>
        </details>
      )}
      {chosen.map((p) => {
        const f = forms[p.formKey];
        const sharedDate = form?.date.role === "event" && f.date.role === "event";
        const sharedPeople = !!form?.people?.guests && !!f.people?.guests;
        return (
          <fieldset key={p.id} className="col-span-full min-w-0 rounded-xl border border-line p-3">
            <legend className="px-1 text-sm font-semibold text-plum">{p.name}</legend>
            <div className={grid}>
              {!sharedDate && <DateField form={f} name={`x_${p.id}_date`} defaults={defaults} today={today} />}
              {!sharedPeople && <PeopleField form={f} name={`x_${p.id}_people`} defaults={defaults} />}
              <Questions form={f} prefix={`x_${p.id}_q_`} compact grid={grid} />
            </div>
          </fieldset>
        );
      })}
    </>
  );
}
