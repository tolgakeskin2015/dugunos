"use client";
import { useRef, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { invoiceTotals, lineNet, type InvoiceLine } from "@/lib/accounting";
import { formatTRY, parseTRYToKurus } from "@/lib/money";

type Row = { key: number; title: string; quantity: string; price: string; vat: string };
const toRow = (l: InvoiceLine, key: number): Row => ({ key, title: l.title, quantity: String(l.quantity), price: (l.unitPrice / 100).toLocaleString("tr-TR", { useGrouping: false, maximumFractionDigits: 2 }), vat: String(l.vatRate) });

/** Fatura satırları; toplamlar yazdıkça hesaplanır, kesin hesap sunucuda yapılır. */
export function LineEditor({ initial }: { initial: InvoiceLine[] }) {
  const next = useRef(initial.length || 1);
  const [rows, setRows] = useState<Row[]>(initial.length ? initial.map(toRow) : [{ key: 0, title: "", quantity: "1", price: "", vat: "20" }]);
  const set = (key: number, v: Partial<Row>) => setRows((r) => r.map((x) => (x.key === key ? { ...x, ...v } : x)));
  const parsed = rows.map((r): InvoiceLine => ({ title: r.title, quantity: Math.max(0, Math.trunc(Number(r.quantity) || 0)), unitPrice: parseTRYToKurus(r.price) ?? 0, vatRate: Number(r.vat) }));
  const t = invoiceTotals(parsed);
  return (
    <div className="space-y-3">
      {rows.map((r, i) => (
        <div key={r.key} className="grid grid-cols-[64px_minmax(0,1fr)_104px] gap-2 rounded-2xl bg-ivory p-3 md:grid-cols-[minmax(0,1fr)_80px_130px_100px_110px_36px] md:items-center md:bg-transparent md:p-0">
          <Input name="lineTitle" id={`satir-ad-${r.key}`} aria-label={`${i + 1}. satır hizmet adı`} placeholder="Hizmetin adı" maxLength={200} value={r.title} onChange={(e) => set(r.key, { title: e.target.value })} className="col-span-3 md:col-span-1" />
          <Input name="lineQuantity" id={`satir-adet-${r.key}`} aria-label={`${i + 1}. satır adet`} type="number" min={1} step={1} value={r.quantity} onChange={(e) => set(r.key, { quantity: e.target.value })} />
          <Input name="linePrice" id={`satir-fiyat-${r.key}`} aria-label={`${i + 1}. satır birim fiyat, KDV hariç`} inputMode="decimal" placeholder="Birim fiyat" value={r.price} onChange={(e) => set(r.key, { price: e.target.value })} />
          <Select name="lineVat" id={`satir-kdv-${r.key}`} aria-label={`${i + 1}. satır KDV oranı`} value={r.vat} onChange={(e) => set(r.key, { vat: e.target.value })} className="px-2.5">
            {[20, 10, 1].map((v) => <option key={v} value={v}>%{v}</option>)}
          </Select>
          <span className="col-span-2 self-center text-sm font-semibold md:col-span-1 md:text-right">{formatTRY(lineNet(parsed[i]), { decimals: true })}</span>
          <button type="button" disabled={rows.length === 1} onClick={() => setRows((x) => x.filter((y) => y.key !== r.key))} aria-label={`${i + 1}. satırı sil`} className="grid size-9 place-items-center justify-self-end rounded-full text-muted hover:bg-red-50 hover:text-red-700 disabled:opacity-30">
            <Icon name="Trash2" className="size-4" />
          </button>
        </div>
      ))}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <button type="button" disabled={rows.length >= 20} onClick={() => setRows((x) => [...x, { key: next.current++, title: "", quantity: "1", price: "", vat: "20" }])} className={buttonClass("soft", "sm")}>
          <Icon name="Plus" className="size-4" /> Satır ekle
        </button>
        <dl className="ml-auto grid min-w-56 grid-cols-2 gap-y-1 text-sm" aria-live="polite">
          <dt className="text-muted">KDV hariç</dt><dd className="text-right">{formatTRY(t.net, { decimals: true })}</dd>
          <dt className="text-muted">KDV</dt><dd className="text-right">{formatTRY(t.vat, { decimals: true })}</dd>
          <dt className="font-semibold">Toplam</dt><dd className="text-right text-lg font-bold text-plum">{formatTRY(t.total, { decimals: true })}</dd>
        </dl>
      </div>
    </div>
  );
}
