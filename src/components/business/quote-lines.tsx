"use client";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { inputClass, useFormResult } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { formatTRY, parseTRYToKurus } from "@/lib/money";

type Line = { description: string; quantity: string; price: string };

const EXAMPLES: [string, string, string][] = [["Hizmet bedeli", "1", "10.000"]];

/**
 * Teklif kalemleri: satır ekle/sil, canlı ara toplam. Alanlar desc_i / qty_i / price_i olarak gönderilir.
 * examples ve quantityLabel iş koluna göre gelir (lib/quote-forms).
 */
export function QuoteLines({ initial, initialDiscount = "", examples = EXAMPLES, quantityLabel = "Miktar", discountable = true }: { initial?: Line[]; initialDiscount?: string; examples?: [string, string, string][]; quantityLabel?: string; discountable?: boolean }) {
  const errors = useFormResult()?.fieldErrors ?? {};
  const wrong = Object.keys(errors).find((k) => /^(desc|qty|price)_\d+$/.test(k));
  const [rows, setRows] = useState<Line[]>(initial?.length ? initial : [{ description: "", quantity: "1", price: "" }, { description: "", quantity: "1", price: "" }]);
  const [discount, setDiscount] = useState(initialDiscount);
  const set = (i: number, k: keyof Line, v: string) => setRows((r) => r.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const subtotal = rows.reduce((a, r) => a + Math.round((Number(r.quantity.replace(",", ".")) || 0) * (parseTRYToKurus(r.price) ?? 0)), 0);
  const disc = parseTRYToKurus(discount) ?? 0;
  return (
    <div className="space-y-2">
      <div className="hidden grid-cols-[minmax(0,1fr)_72px_120px_32px] gap-2 text-xs font-medium text-muted sm:grid">
        <span>Kalem</span><span className="truncate">{quantityLabel}</span><span>Birim fiyat (₺)</span><span />
      </div>
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-[minmax(0,1fr)_72px_120px_32px] gap-2">
          <input name={`desc_${i}`} value={r.description} onChange={(e) => set(i, "description", e.target.value)} placeholder={examples[i] ? `ör. ${examples[i][0]}` : "Kalem"} aria-label="Kalem açıklaması" className={inputClass} />
          <input name={`qty_${i}`} value={r.quantity} onChange={(e) => set(i, "quantity", e.target.value)} inputMode="decimal" aria-label={quantityLabel} placeholder={examples[i]?.[1]} className={inputClass} />
          <input name={`price_${i}`} value={r.price} onChange={(e) => set(i, "price", e.target.value)} inputMode="decimal" placeholder={examples[i]?.[2] ?? "0"} aria-label="Birim fiyat" className={inputClass} />
          <button type="button" onClick={() => setRows((x) => (x.length > 1 ? x.filter((_, j) => j !== i) : x))} className="grid size-8 place-items-center self-center rounded-full text-muted hover:bg-red-50 hover:text-red-700" aria-label="Satırı sil">
            <Icon name="X" className="size-4" />
          </button>
        </div>
      ))}
      {wrong && <p role="alert" data-form-error className="text-[13px] text-red-700">{errors[wrong]}</p>}
      {rows.length < 20 && (
        <button type="button" onClick={() => setRows((x) => [...x, { description: "", quantity: "1", price: "" }])} className="inline-flex items-center gap-1 rounded-full bg-powder-50 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-powder">
          <Icon name="Plus" className="size-3.5" />Kalem ekle
        </button>
      )}
      <div className="ml-auto max-w-xs space-y-1 rounded-2xl bg-powder-50 p-3 text-sm">
        {discountable && <div className="flex justify-between"><span className="text-muted">Ara toplam</span><span className="font-semibold">{formatTRY(subtotal)}</span></div>}
        {discountable && <label className="flex items-center justify-between gap-2"><span className="whitespace-nowrap text-muted">İndirim ₺</span><input name="discount" value={discount} onChange={(e) => setDiscount(e.target.value)} inputMode="decimal" placeholder="0" className={`${inputClass} h-8 w-28 text-right`} /></label>}
        <div className={cn("flex justify-between", discountable && "border-t border-line pt-1")}><span className="font-semibold">Genel toplam</span><span className="font-display text-lg font-semibold text-plum">{formatTRY(Math.max(0, subtotal - disc))}</span></div>
      </div>
    </div>
  );
}
