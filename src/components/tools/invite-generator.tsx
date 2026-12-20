"use client";
import { useMemo, useState } from "react";
import { INVITE_TONES, INVITE_TYPES, buildInvite, variantCount, type InviteInput, type InviteTone, type InviteType } from "@/content/araclar/davetiye";
import { inputClass, Label } from "@/components/ui/form";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const FIELDS: { name: keyof InviteInput; label: string; hint?: string; type?: string; placeholder?: string }[] = [
  { name: "bride", label: "Gelin adı", placeholder: "Ayşe" },
  { name: "groom", label: "Damat adı", placeholder: "Mehmet" },
  { name: "brideFamily", label: "Gelin ailesi", hint: "(isteğe bağlı)", placeholder: "Yılmaz Ailesi" },
  { name: "groomFamily", label: "Damat ailesi", hint: "(isteğe bağlı)", placeholder: "Kaya Ailesi" },
  { name: "date", label: "Tarih", type: "date" },
  { name: "time", label: "Saat", type: "time" },
  { name: "venue", label: "Mekân", placeholder: "Mekânın adı" },
  { name: "address", label: "Adres", hint: "(isteğe bağlı)" },
  { name: "rsvp", label: "Katılım teyidi", hint: "(isteğe bağlı)", placeholder: "Telefon numarası veya bağlantı" },
];

export function InviteGenerator() {
  const [form, setForm] = useState<InviteInput>({ type: "dugun", tone: "klasik", bride: "", groom: "", variant: 0 });
  const [copied, setCopied] = useState(false);
  const text = useMemo(() => buildInvite(form), [form]);
  const count = variantCount(form.type, form.tone);
  const set = (patch: Partial<InviteInput>) => {
    setCopied(false);
    setForm((f) => ({ ...f, ...patch }));
  };

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <div className="space-y-5 rounded-2xl border border-line bg-white p-5 sm:p-6">
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-ink">Davetiye türü</legend>
          <div className="flex flex-wrap gap-2">
            {INVITE_TYPES.map((t) => (
              <button key={t.value} type="button" aria-pressed={form.type === t.value} onClick={() => set({ type: t.value as InviteType, variant: 0 })} className={cn("rounded-full border px-3.5 py-1.5 text-sm", form.type === t.value ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand/40")}>
                {t.label}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-ink">Üslup</legend>
          <div className="flex flex-wrap gap-2">
            {INVITE_TONES.map((t) => (
              <button key={t.value} type="button" aria-pressed={form.tone === t.value} onClick={() => set({ tone: t.value as InviteTone, variant: 0 })} className={cn("rounded-full border px-3.5 py-1.5 text-sm", form.tone === t.value ? "border-brand bg-brand text-white" : "border-line bg-white text-ink hover:border-brand/40")}>
                {t.label}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          {FIELDS.map((f) => (
            <div key={f.name} className={f.name === "address" || f.name === "rsvp" ? "sm:col-span-2" : undefined}>
              <Label htmlFor={`davetiye-${f.name}`} hint={f.hint}>
                {f.label}
              </Label>
              <input id={`davetiye-${f.name}`} type={f.type ?? "text"} maxLength={120} placeholder={f.placeholder} value={(form[f.name] as string | undefined) ?? ""} onChange={(e) => set({ [f.name]: e.target.value } as Partial<InviteInput>)} className={inputClass} />
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <div className="rounded-2xl border border-line bg-ivory p-6 sm:p-8">
          <p className="mb-3 text-xs font-semibold tracking-wide text-muted uppercase">Önizleme</p>
          <pre aria-live="polite" className="font-display text-[17px] leading-relaxed whitespace-pre-wrap text-plum">{text}</pre>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={copy} className={buttonClass("primary")}>
            {copied ? "Kopyalandı" : "Metni kopyala"}
          </button>
          {count > 1 && (
            <button type="button" onClick={() => set({ variant: (form.variant ?? 0) + 1 })} className={buttonClass("outline")}>
              Başka bir metin öner
            </button>
          )}
        </div>
        <p className="text-sm text-muted">Bilgileriniz yalnızca tarayıcınızda işlenir, hiçbir yere gönderilmez.</p>
      </div>
    </div>
  );
}
