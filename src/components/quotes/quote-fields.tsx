"use client";
import { Field, FieldError, Input, Select, Textarea, inputClass } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import type { QuoteField, QuoteRow, QuoteValues } from "@/lib/quote-forms";

/** İş koluna özel alanlar (talep ve teklif formlarında ortak). Alan adları `${prefix}${key}` olarak gönderilir. */
export function QuoteFieldInputs({ fields, prefix, values = {} }: { fields: QuoteField[]; prefix: string; values?: QuoteValues }) {
  return fields.map((f) => {
    const name = `${prefix}${f.key}`;
    const v = values[f.key];
    const one = typeof v === "string" ? v : "";
    if (f.type === "multi") {
      const chosen = Array.isArray(v) ? v : [];
      return (
        <fieldset key={name} className="col-span-full min-w-0">
          <legend className="mb-1.5 text-sm font-medium text-ink">{f.label} <span className="font-normal text-muted">{f.hint ?? "birden çok seçebilirsiniz"}</span></legend>
          <div className="flex flex-wrap gap-1.5">
            {f.options!.map((o) => (
              <label key={o} className="cursor-pointer rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink has-checked:border-brand has-checked:bg-powder-50 has-checked:font-semibold has-checked:text-brand has-focus-visible:ring-2 has-focus-visible:ring-brand/30">
                <input type="checkbox" name={name} value={o} defaultChecked={chosen.includes(o)} className="sr-only" />
                {o}
              </label>
            ))}
          </div>
          <FieldError name={name} />
        </fieldset>
      );
    }
    return (
      <Field key={name} label={f.label} name={name} hint={f.hint} className={cn("flex min-w-0 flex-col justify-end", f.wide && "col-span-full")}>
        {f.type === "select" ? (
          <Select name={name} defaultValue={one}>
            <option value="">Seçin</option>
            {f.options!.map((o) => <option key={o} value={o}>{o}</option>)}
          </Select>
        ) : f.type === "list" ? (
          <Textarea name={name} rows={3} maxLength={4000} placeholder={f.placeholder} defaultValue={Array.isArray(v) ? v.join("\n") : one} />
        ) : f.type === "number" && f.unit ? (
          <span className="relative block">
            <Input name={name} type="number" min={1} max={999999} inputMode="numeric" placeholder={f.placeholder} defaultValue={one} className={cn(inputClass, "pr-20")} />
            <span aria-hidden className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted">{f.unit}</span>
          </span>
        ) : (
          <Input name={name} type={f.type === "date" || f.type === "time" || f.type === "number" ? f.type : "text"} min={f.type === "number" ? 1 : undefined} maxLength={f.type === "text" ? 200 : undefined} placeholder={f.placeholder} defaultValue={one} />
        )}
      </Field>
    );
  });
}

/** Doldurulmuş alanların okunur listesi. */
export function QuoteFacts({ rows, className }: { rows: QuoteRow[]; className?: string }) {
  if (!rows.length) return null;
  return (
    <dl className={cn("grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2", className)}>
      {rows.map((r) => (
        <div key={r.key} className="min-w-0">
          <dt className="text-xs text-muted">{r.label}</dt>
          <dd className="font-medium break-words text-ink">
            {r.list ? <ul className="list-disc pl-4 font-normal">{r.list.map((x, i) => <li key={i}>{x}</li>)}</ul> : r.text}
          </dd>
        </div>
      ))}
    </dl>
  );
}
