"use client";
import { createContext, use, useActionState, useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/cn";
import type { ActionState } from "@/lib/action";
import { buttonClass } from "./button";

export const inputClass =
  "block w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-stone-400 focus:border-brand focus:ring-2 focus:ring-brand/15 focus:outline-none disabled:bg-stone-50";

export function Label({ htmlFor, children, hint }: { htmlFor?: string; children: ReactNode; hint?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-ink">
      {children}
      {hint && <span className="ml-1 font-normal text-muted">{hint}</span>}
    </label>
  );
}

const FormStateContext = createContext<ActionState>(undefined);
/** Aynı sayfada aynı alan adını taşıyan birden çok form olduğunda etiketlerin doğru alana bağlanması için ön ek. */
const FormScopeContext = createContext<string | undefined>(undefined);
const useFieldId = (name: string | undefined) => {
  const scope = use(FormScopeContext);
  return scope && name ? `${scope}-${name}` : name;
};

/** htmlFor: aynı form sayfada birden çok kez varsa (satır içi düzenleme) alanın kendine özgü kimliği. */
export function Field({ label, name, htmlFor, error, hint, children, className }: { label: string; name: string; htmlFor?: string; error?: string; hint?: string; children: ReactNode; className?: string }) {
  const state = use(FormStateContext);
  const fieldId = useFieldId(name);
  error = error ?? state?.fieldErrors?.[name];
  return (
    <div className={className}>
      <Label htmlFor={htmlFor ?? fieldId} hint={hint}>
        {label}
      </Label>
      {children}
      {error && (
        <p id={`${fieldId}-error`} data-form-error className="mt-1 text-[13px] text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input(props: ComponentProps<"input">) {
  const fieldId = useFieldId(props.name);
  return <input {...props} id={props.id ?? fieldId} className={cn(inputClass, props.className)} />;
}
export function Textarea(props: ComponentProps<"textarea">) {
  const fieldId = useFieldId(props.name);
  return <textarea rows={4} {...props} id={props.id ?? fieldId} className={cn(inputClass, props.className)} />;
}
export function Select(props: ComponentProps<"select">) {
  const fieldId = useFieldId(props.name);
  return <select {...props} id={props.id ?? fieldId} className={cn(inputClass, "pr-8", props.className)} />;
}

export function SubmitButton({ children, variant = "primary", size = "md", className, pendingText = "Kaydediliyor…" }: { children: ReactNode; variant?: Parameters<typeof buttonClass>[0]; size?: Parameters<typeof buttonClass>[1]; className?: string; pendingText?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={buttonClass(variant, size, className)}>
      {pending && <span aria-hidden className="brand-ring size-4 shrink-0 rounded-full border-2 border-current border-t-transparent" />}
      {pending ? pendingText : children}
    </button>
  );
}

export function FormAlert({ state: explicit }: { state?: ActionState }) {
  const ctx = use(FormStateContext);
  const state = explicit ?? ctx;
  if (!state) return null;
  if (state.error)
    return (
      <div role="alert" data-form-error className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
        {state.error}
      </div>
    );
  if (state.ok && state.message)
    return (
      <div role="status" className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-success">
        {state.message}
      </div>
    );
  return null;
}

/** Sunucu eylemine bağlı form. Alan hataları Field bileşenlerinde, genel uyarı FormAlert'te gösterilir. */
export function ActionForm({
  action,
  children,
  className,
  resetOnSuccess = false,
  keepValues = false,
  id,
  scope,
}: {
  action: (state: ActionState, fd: FormData) => Promise<ActionState>;
  children: ReactNode;
  className?: string;
  resetOnSuccess?: boolean;
  /** Başarılı kayıttan sonra da alanlar olduğu gibi kalsın. Hata durumunda yazılanlar her formda korunur. */
  keepValues?: boolean;
  id?: string;
  /** Sayfada aynı alan adlarını kullanan başka formlar varsa benzersiz ön ek (ör. kaydın kimliği) */
  scope?: string;
}) {
  const [state, formAction] = useActionState(action, undefined);
  const ref = useRef<HTMLFormElement>(null);
  const orphan = useRef<HTMLParagraphElement>(null);
  // React, eylem bitince formu kendiliğinden sıfırlar; hatada kullanıcının yazdıkları silinmesin
  const keep = keepValues || Boolean(state?.error || state?.fieldErrors);
  useEffect(() => {
    if (resetOnSuccess && state?.ok) ref.current?.reset();
  }, [state, resetOnSuccess]);
  useEffect(() => {
    if (!state?.error && !state?.fieldErrors) return;
    // Formda yeri olmayan alan hatası (seçenek düğmeleri, gizli alanlar) sessiz kalmasın: formun sonunda gösterilir
    if (orphan.current && ref.current) {
      const shown = [...ref.current.querySelectorAll('[role="alert"], [data-form-error]')].filter((el) => el !== orphan.current).map((el) => el.textContent?.trim());
      const missing = [...new Set(Object.values(state.fieldErrors ?? {}))].filter((m) => m && !shown.includes(m.trim()));
      orphan.current.textContent = missing.join(" ");
      orphan.current.hidden = missing.length === 0;
    }
    // Uzun formda hata ekranın dışında kalırsa kişi gönderildiğini sanıyor: ilk hataya götür
    const first = ref.current?.querySelector<HTMLElement>("[data-form-error]:not([hidden])");
    if (!first) return;
    const { top, bottom } = first.getBoundingClientRect();
    if (top < 0 || bottom > window.innerHeight) first.scrollIntoView({ block: "center" });
  }, [state]);
  return (
    <FormStateContext value={state}>
      <form ref={ref} id={id} action={formAction} onReset={keep ? (e) => e.preventDefault() : undefined} className={className} noValidate>
        <FormScopeContext value={scope}>{children}</FormScopeContext>
        {state?.fieldErrors && <p ref={orphan} role="alert" data-form-error hidden className="text-[13px] text-red-700" />}
      </form>
    </FormStateContext>
  );
}

/** Form içindeki son eylem sonucunu okur. */
export function useFormResult() {
  return use(FormStateContext);
}

export function CopyableResult({ field, label }: { field: string; label: string }) {
  const state = use(FormStateContext);
  const value = state?.data?.[field];
  if (typeof value !== "string") return null;
  return (
    <div className="rounded-xl border border-line bg-ivory p-3">
      <p className="text-xs font-semibold text-muted">{label}</p>
      <input readOnly value={value} onFocus={(e) => e.currentTarget.select()} className="mt-1 w-full bg-transparent text-sm text-ink" aria-label={label} />
    </div>
  );
}

/** Etiketi kendi içinde olan alanların (onay kutusu) hata satırı. */
export function FieldError({ name }: { name: string }) {
  const error = use(FormStateContext)?.fieldErrors?.[name];
  return error ? <p role="alert" data-form-error className="text-[13px] text-red-700">{error}</p> : null;
}

/** Uzun formlarda gönder düğmesinin yanında: başvurunun gitmediğini ve kaç alanın düzeltileceğini söyler. */
export function FormIncomplete({ children }: { children: ReactNode }) {
  const n = Object.keys(use(FormStateContext)?.fieldErrors ?? {}).length;
  if (!n) return null;
  return (
    <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
      {children} Kırmızı uyarı olan {n} alanı düzeltip yeniden gönderin. Yazdıklarınız silinmedi.
    </p>
  );
}
