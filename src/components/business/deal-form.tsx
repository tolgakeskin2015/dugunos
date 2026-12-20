"use client";
import { useState } from "react";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { DEAL_KINDS } from "@/lib/deals";
import { saveDeal } from "@/server/actions/deals";

export type DealDefaults = { id?: string; title?: string; description?: string | null; kind?: string; percent?: string; amount?: string; terms?: string | null; validFrom: string; validUntil: string };

export function DealForm({ d, submitLabel = "Kampanyayı yayınla" }: { d: DealDefaults; submitLabel?: string }) {
  const [kind, setKind] = useState(d.kind ?? "percent");
  return (
    <ActionForm action={saveDeal} resetOnSuccess={!d.id} className="grid gap-3 sm:grid-cols-4">
      <input type="hidden" name="id" value={d.id ?? ""} />
      <Field label="Başlık" name="title" className="sm:col-span-4"><Input name="title" maxLength={120} required defaultValue={d.title ?? ""} placeholder="ör. 2027 hafta içi düğünlerine özel indirim" /></Field>
      <Field label="Kampanya türü" name="kind">
        <Select name="kind" value={kind} onChange={(e) => setKind(e.target.value)}>{Object.entries(DEAL_KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select>
      </Field>
      {kind === "percent" && <Field label="İndirim (%)" name="percent"><Input name="percent" type="number" min={1} max={90} defaultValue={d.percent ?? "10"} /></Field>}
      {kind === "amount" && <Field label="İndirim (₺)" name="amount"><Input name="amount" inputMode="numeric" defaultValue={d.amount ?? ""} placeholder="5.000" /></Field>}
      {kind === "gift" && <div className="hidden sm:block" />}
      <Field label="Başlangıç" name="validFrom"><Input name="validFrom" type="date" required defaultValue={d.validFrom} /></Field>
      <Field label="Bitiş" name="validUntil"><Input name="validUntil" type="date" required defaultValue={d.validUntil} /></Field>
      <Field label="Açıklama" name="description" className="sm:col-span-4"><Textarea name="description" rows={2} maxLength={1000} defaultValue={d.description ?? ""} placeholder={kind === "gift" ? "ör. Paket alan çiftlere ücretsiz nikâh şekeri" : "Kampanyanın kapsamı"} /></Field>
      <Field label="Koşullar" name="terms" className="sm:col-span-4"><Textarea name="terms" rows={2} maxLength={1000} defaultValue={d.terms ?? ""} placeholder="ör. Yalnızca pazartesi–perşembe tarihleri için, diğer indirimlerle birleştirilemez." /></Field>
      <div className="flex items-center gap-3 sm:col-span-4"><SubmitButton>{submitLabel}</SubmitButton><FormAlert /></div>
    </ActionForm>
  );
}
