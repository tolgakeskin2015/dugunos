"use client";
import { useState } from "react";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { REFERRAL_KINDS } from "@/lib/partners";
import { requestPartnership } from "@/server/actions/partners";

export function PartnerRequestForm({ partnerId, partnerName }: { partnerId: string; partnerName: string }) {
  const [kind, setKind] = useState("none");
  return (
    <ActionForm action={requestPartnership} className="grid gap-3">
      <input type="hidden" name="partnerId" value={partnerId} />
      <Field label={`${partnerName} için öneriniz`} name="terms">
        <Textarea name="terms" rows={3} maxLength={1500} required placeholder="ör. Düğün salonumuzda çekim yapan çiftlere sizi öneriyoruz; ortak hafta içi paketi hazırlayabiliriz." />
      </Field>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_140px]">
        <Field label="Yönlendirme" name="referral">
          <Select name="referral" value={kind} onChange={(e) => setKind(e.target.value)}>{Object.entries(REFERRAL_KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select>
        </Field>
        {kind === "commission" && <Field label="Oran (%)" name="commission"><Input name="commission" inputMode="decimal" placeholder="5" /></Field>}
      </div>
      <div className="flex flex-wrap items-center gap-3"><SubmitButton size="sm">Ortaklık öner</SubmitButton><FormAlert /></div>
    </ActionForm>
  );
}
