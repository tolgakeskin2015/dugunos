import { Card, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { FileInput } from "@/components/ui/file-input";
import { directUploadsEnabled } from "@/server/storage";
import { AccountSections } from "@/components/account/account-sections";
import { updateBusinessProfile } from "@/server/actions/business";
import { requireBusiness } from "@/server/authz";
import { saveBusinessStyle } from "@/server/actions/business-style";
import { isBridalBusiness } from "@/server/queries/business-style";
import { GELINLIK_ATTRIBUTES, STYLE_TAGS } from "@/lib/styles";

export const metadata = { title: "Firma Ayarları" };
const STATUS = { pending: ["İnceleniyor", "warning"], approved: ["Onaylı", "success"], rejected: ["Reddedildi", "neutral"], suspended: ["Askıda", "neutral"] } as const;

export default async function SettingsPage() {
  const ctx = await requireBusiness();
  const b = ctx.business;
  const canEdit = ctx.role === "owner" || ctx.role === "manager";
  const bridal = await isBridalBusiness(b.id);
  const chip = "flex cursor-pointer items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-line has-[:checked]:bg-powder-50 has-[:checked]:text-brand has-[:checked]:ring-brand";
  const [label, tone] = STATUS[b.status as keyof typeof STATUS] ?? ["—", "neutral"];
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Firma Ayarları</h1>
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
          <Field label="Web sitesi" name="website" className="sm:col-span-2"><Input name="website" defaultValue={b.website ?? ""} inputMode="url" autoComplete="url" placeholder="ornek.com" disabled={!canEdit} /></Field>
          <Field label="Başlayan fiyat (₺)" name="priceFrom" hint="Aramada fiyat filtresi ve kartlarda gösterilir. Gerçek, güncel fiyat yazın."><Input name="priceFrom" inputMode="numeric" defaultValue={b.priceFrom ? String(b.priceFrom / 100) : ""} disabled={!canEdit} /></Field>
          <Field label="Fiyat birimi" name="priceUnit">
            <Select name="priceUnit" defaultValue={b.priceUnit ?? "paket"} disabled={!canEdit}><option value="kisi">Kişi başı</option><option value="paket">Paket</option><option value="saat">Saatlik</option><option value="gun">Günlük</option><option value="adet">Adet</option></Select>
          </Field>
          <Field label="En yüksek misafir kapasitesi" name="capacity" hint="Mekânlar için. Salon/alan kaynaklarınız varsa en büyük kapasite otomatik kullanılır."><Input name="capacity" type="number" min={1} max={20000} defaultValue={b.capacity ?? ""} disabled={!canEdit} /></Field>
          <Field label="Adres" name="address" className="sm:col-span-2"><Textarea name="address" rows={2} defaultValue={b.address ?? ""} disabled={!canEdit} /></Field>
          <Field label="Logo" name="logo" hint="JPG, PNG veya WEBP · en fazla 10 MB" className="sm:col-span-2"><FileInput direct={directUploadsEnabled()} name="logo" accept="image/jpeg,image/png,image/webp" disabled={!canEdit} /></Field>
          {canEdit && <SubmitButton className="sm:col-span-2 sm:justify-self-start">Kaydet</SubmitButton>}
        </ActionForm>
        <p className="border-t border-line px-5 py-3 text-xs text-muted">Vergi numarası ve yasal unvan değişiklikleri güvenlik nedeniyle destek talebiyle yapılır.</p>
      </Card>
      <Card id="tarz">
        <CardHeader title="Tarz ve özellikler" icon="Palette" />
        <ActionForm action={saveBusinessStyle} className="space-y-4 px-5 pb-5">
          <p className="text-sm text-muted">
            Sizi en iyi anlatan en fazla 5 tarzı seçin. Çiftler aramada tarza göre filtreler; stil testi de bu bilgilerle öneri yapar. Önerilerde ücretli öne çıkarma yoktur, bu yüzden yalnızca gerçekten sunduğunuz tarzları seçin.
          </p>
          <fieldset disabled={!canEdit} className="flex flex-wrap gap-2">
            <legend className="sr-only">Tarzlar</legend>
            {Object.entries(STYLE_TAGS).map(([k, v]) => (
              <label key={k} className={chip}><input type="checkbox" name="styleTags" value={k} defaultChecked={b.styleTags.includes(k)} className="accent-brand" />{v}</label>
            ))}
          </fieldset>
          {bridal &&
            (Object.keys(GELINLIK_ATTRIBUTES) as (keyof typeof GELINLIK_ATTRIBUTES)[]).map((g) => (
              <fieldset key={g} disabled={!canEdit}>
                <legend className="mb-2 text-sm font-medium text-ink">{GELINLIK_ATTRIBUTES[g].label} <span className="font-normal text-muted">(koleksiyonunuzda olanlar)</span></legend>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(GELINLIK_ATTRIBUTES[g].options).map(([k, v]) => (
                    <label key={k} className={chip}><input type="checkbox" name={`attr_${g}`} value={k} defaultChecked={(b.attributes[g] ?? []).includes(k)} className="accent-brand" />{v}</label>
                  ))}
                </div>
              </fieldset>
            ))}
          {canEdit && <div className="flex items-center gap-3"><SubmitButton variant="soft" size="sm">Kaydet</SubmitButton><FormAlert /></div>}
        </ActionForm>
      </Card>
      <AccountSections viewer={ctx.viewer} />
    </div>
  );
}
