"use client";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export type FilledTemplate = { id: string; title: string; body: string };

/** Hazır yanıtı aynı formdaki metin alanına yerleştirir (alanlar sunucuda doldurulmuş gelir; gönderim öncesi düzenlenebilir). */
export function TemplatePicker({ templates, target }: { templates: FilledTemplate[]; target: string }) {
  if (!templates.length)
    return (
      <Link href="/isletme/mesajlar#sablonlar" className="inline-flex items-center gap-1 text-xs text-muted hover:text-brand">
        <Icon name="Plus" className="size-3.5" />Hazır yanıt şablonu oluştur
      </Link>
    );
  return (
    <label className="inline-flex max-w-full items-center gap-1.5 text-xs text-muted">
      <Icon name="Sparkles" className="size-3.5 text-brand" />
      <select
        aria-label="Hazır yanıt ekle"
        className="min-w-0 rounded-full border border-line bg-white px-2 py-1 text-xs text-ink"
        value=""
        onChange={(e) => {
          const t = templates.find((x) => x.id === e.target.value);
          const el = e.currentTarget.form?.elements.namedItem(target);
          if (t && el instanceof HTMLTextAreaElement) {
            el.value = el.value.trim() ? `${el.value.trim()}\n\n${t.body}` : t.body;
            el.focus();
          }
        }}
      >
        <option value="">Hazır yanıt ekle…</option>
        {templates.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
      </select>
    </label>
  );
}
