import { Card, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { AccountSections } from "@/components/account/account-sections";
import { updateBusinessProfile } from "@/server/actions/business";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Firma Ayarları" };
const STATUS = { pending: ["İnceleniyor", "warning"], approved: ["Onaylı", "success"], rejected: ["Reddedildi", "neutral"], suspended: ["Askıda", "neutral"] } as const;

export default async function SettingsPage() {
  const ctx = await requireBusiness();
  const b = ctx.business;
  const canEdit = ctx.role === "owner" || ctx.role === "manager";
  const [label, tone] = STATUS[b.status as keyof typeof STATUS] ?? ["—", "neutral"];
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <h1 className="font-serif text-3xl font-semibold text-plum">Firma Ayarları</h1>
      <Card>
        <CardHeader title="Firma bilgileri" icon="Building2" />
        <div className="flex flex-wrap gap-4 px-5 pb-2 text-sm text-muted">
          <span>Durum: <Badge tone={tone}>{label}</Badge></span>
          <span>Profil adresi: <a className="text-brand hover:underline" href={`/firma/${b.slug}`}>/firma/{b.slug}</a></span>
        </div>
        <ActionForm action={updateBusinessProfile} className="grid gap-3 px-5 pb-5 sm:grid-cols-2">
          <div className="sm:col-span-2"><FormAlert /></div>
          <Field label="Firma adı" name="displayName" className="sm:col-span-2"><Input name="displayName" defaultValue={b.displayName} disabled={!canEdit} required /></Field>
          <Field label="Tanıtım" name="description" className="sm:col-span-2"><Textarea name="description" rows={5} defaultValue={b.description ?? ""} disabled={!canEdit} /></Field>
          <Field label="Telefon" name="phone"><Input name="phone" defaultValue={b.phone ?? ""} disabled={!canEdit} /></Field>
          <Field label="E-posta" name="email"><Input name="email" type="email" defaultValue={b.email ?? ""} disabled={!canEdit} /></Field>
          <Field label="Web sitesi" name="website" className="sm:col-span-2"><Input name="website" defaultValue={b.website ?? ""} placeholder="https://" disabled={!canEdit} /></Field>
          <Field label="Adres" name="address" className="sm:col-span-2"><Textarea name="address" rows={2} defaultValue={b.address ?? ""} disabled={!canEdit} /></Field>
          <Field label="Logo" name="logo" hint="JPG, PNG veya WEBP · en fazla 10 MB" className="sm:col-span-2"><Input name="logo" type="file" accept="image/jpeg,image/png,image/webp" disabled={!canEdit} /></Field>
          {canEdit && <SubmitButton className="sm:col-span-2 sm:justify-self-start">Kaydet</SubmitButton>}
        </ActionForm>
        <p className="border-t border-line px-5 py-3 text-xs text-muted">Vergi numarası ve yasal unvan değişiklikleri güvenlik nedeniyle destek talebiyle yapılır.</p>
      </Card>
      <AccountSections viewer={ctx.viewer} />
    </div>
  );
}
