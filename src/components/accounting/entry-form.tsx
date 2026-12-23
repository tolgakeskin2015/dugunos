"use client";
import { useState } from "react";
import { FileInput } from "@/components/ui/file-input";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { IN_CATEGORIES, METHODS, OUT_CATEGORIES, VAT_RATES } from "@/lib/accounting";
import { addEntry } from "@/server/actions/accounting";

export function EntryForm({ today, direct }: { today: string; direct: boolean }) {
  const [direction, setDirection] = useState<"in" | "out">("out");
  const categories = direction === "in" ? IN_CATEGORIES : OUT_CATEGORIES;
  // Başarılı kayıttan sonra dosya alanı dahil form temizlensin
  const [round, setRound] = useState(0);
  return (
    <ActionForm
      key={direction}
      action={async (state, fd) => {
        const r = await addEntry(state, fd);
        if (r?.ok) setRound((n) => n + 1);
        return r;
      }}
      resetOnSuccess
      keepValues={false}
      className="grid grid-cols-2 gap-3 px-5 pb-5"
    >
      <div className="col-span-2 grid grid-cols-2 gap-1 rounded-full bg-stone-100 p-1" role="group" aria-label="Hareketin yönü">
        {([["out", "Para çıktı"], ["in", "Para girdi"]] as const).map(([k, l]) => (
          <button key={k} type="button" aria-pressed={direction === k} onClick={() => setDirection(k)} className={cn("rounded-full py-1.5 text-sm font-semibold", direction === k ? "bg-white text-plum shadow-sm" : "text-muted")}>{l}</button>
        ))}
      </div>
      <input type="hidden" name="direction" value={direction} />
      <div className="col-span-2 empty:hidden"><FormAlert /></div>
      <Field label="Açıklama" name="title" className="col-span-2"><Input name="title" maxLength={160} placeholder={direction === "out" ? "Örnek: Alan adı yenileme" : "Örnek: Reklam geliri"} required /></Field>
      <Field label="Tutar (₺, KDV dahil)" name="amount"><Input name="amount" inputMode="decimal" required /></Field>
      <Field label="KDV oranı" name="vatRate"><Select name="vatRate" defaultValue={direction === "out" ? "20" : "0"}>{VAT_RATES.map((v) => <option key={v} value={v}>{v ? `%${v}` : "KDV yok"}</option>)}</Select></Field>
      <Field label="Tür" name="category" className="col-span-2"><Select name="category">{Object.entries(categories).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
      <Field label="Tarih" name="occurredOn"><Input name="occurredOn" type="date" max={today} defaultValue={today} required /></Field>
      <Field label="Yöntem" name="method"><Select name="method">{Object.entries(METHODS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
      <Field label={direction === "out" ? "Kime" : "Kimden"} name="counterparty"><Input name="counterparty" maxLength={160} /></Field>
      <Field label="Belge no" name="documentNo"><Input name="documentNo" maxLength={40} /></Field>
      <Field label="Fatura ya da fiş" name="document" hint="PDF ya da fotoğraf" className="col-span-2"><FileInput key={round} name="document" direct={direct} optimize accept="application/pdf,image/jpeg,image/png,image/webp" /></Field>
      <SubmitButton className="col-span-2">{direction === "out" ? "Gideri kaydet" : "Geliri kaydet"}</SubmitButton>
    </ActionForm>
  );
}
