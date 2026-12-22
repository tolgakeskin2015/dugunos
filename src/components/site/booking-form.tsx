"use client";
import Link from "next/link";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea, useFormResult } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { requestAppointment } from "@/server/actions/booking";

type Props = { slug: string; services: string[]; today: string };

export function BookingForm(props: Props) {
  return (
    <ActionForm action={requestAppointment} keepValues>
      <Fields {...props} />
    </ActionForm>
  );
}

function Fields({ slug, services, today }: Props) {
  const state = useFormResult();
  if (state?.ok)
    return (
      <div role="status" className="space-y-2 py-8 text-center">
        <Icon name="CheckCircle2" className="mx-auto size-10 text-success" />
        <p className="font-display text-xl font-semibold text-plum">Talebiniz alındı</p>
        <p className="text-muted">{state.message}</p>
      </div>
    );
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="slug" value={slug} />
      <div className="hidden" aria-hidden><input name="website" tabIndex={-1} autoComplete="off" /></div>
      <Field label="Ad soyad" name="fullName"><Input name="fullName" autoComplete="name" required maxLength={160} /></Field>
      <Field label="Telefon" name="phone"><Input name="phone" type="tel" autoComplete="tel" required maxLength={32} placeholder="05XX XXX XX XX" /></Field>
      <Field label="Hizmet" name="service" className="sm:col-span-2"><Select name="service" defaultValue=""><option value="">Seçin</option>{services.map((x) => <option key={x}>{x}</option>)}</Select></Field>
      <Field label="İstediğiniz gün" name="date"><Input name="date" type="date" min={today} required /></Field>
      <Field label="Saat" name="time" hint="isteğe bağlı"><Input name="time" type="time" /></Field>
      <Field label="Kaç kişi?" name="people" hint="gelin ve yakınları"><Input name="people" type="number" min={1} max={60} defaultValue={1} required /></Field>
      <Field label="Not" name="note" hint="isteğe bağlı" className="sm:col-span-2"><Textarea name="note" rows={3} maxLength={500} placeholder="Düğün 15.00'te başlıyor, 14.00'te hazır olmamız gerekiyor." /></Field>
      <Field label="" name="consent" className="sm:col-span-2">
        <label className="flex items-start gap-2.5 text-sm">
          <input type="checkbox" name="consent" value="1" className="mt-0.5 size-4 accent-brand" />
          <span><Link href="/yasal/kvkk-aydinlatma-metni" target="_blank" className="font-medium text-brand underline">KVKK Aydınlatma Metni</Link>&apos;ni okudum. Bilgilerimin randevu için bu işletmeye iletileceğini biliyorum.</span>
        </label>
      </Field>
      <div className="space-y-3 sm:col-span-2"><FormAlert /><SubmitButton size="lg" className="w-full" pendingText="Gönderiliyor…">Randevu iste</SubmitButton></div>
    </div>
  );
}
