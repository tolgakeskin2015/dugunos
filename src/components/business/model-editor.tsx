"use client";
import { useMemo, useState } from "react";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea, inputClass } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { ALL_SIZES, FABRICS, MAX_MODEL_PHOTOS, MODEL_PHOTO_LABELS, type ModelAttributes, type ModelPhoto } from "@/lib/model-catalog";
import type { StyleGroup } from "@/lib/model-styles";
import { saveModel } from "@/server/actions/models";
import { Chips, DoneRedirect, ErrorFor, PhotoManager, Section, UploadGuard, type Pending } from "./package-editor";

export type ModelDefaults = {
  id?: string;
  name?: string;
  categoryId?: string;
  description?: string | null;
  brand?: string | null;
  model?: string | null;
  isForSale?: boolean;
  isForRent?: boolean;
  price?: string;
  rentalPrice?: string;
  deposit?: string;
  status?: string;
  attrs?: ModelAttributes;
};

/** Gelinlik/damatlık modeli düzenleyici. */
export function ModelEditor({ d, categories, styles, canPublish, direct, backHref }: { d: ModelDefaults; categories: { id: string; name: string; slug: string }[]; styles: Record<string, StyleGroup[]>; canPublish: boolean; direct: boolean; backHref: string }) {
  const [categoryId, setCategoryId] = useState(d.categoryId ?? categories[0]?.id ?? "");
  const catSlug = categories.find((c) => c.id === categoryId)?.slug ?? "gelinlik";
  const groups = useMemo(() => styles[catSlug] ?? [], [styles, catSlug]);
  const [picked, setPicked] = useState<string[]>(d.attrs?.styles ?? []);
  const [sizes, setSizes] = useState<string[]>(d.attrs?.sizes ?? []);
  const [fabrics, setFabrics] = useState<string[]>(d.attrs?.fabrics ?? []);
  const [sale, setSale] = useState(d.isForSale ?? true);
  const [rent, setRent] = useState(d.isForRent ?? false);
  const [photos, setPhotos] = useState<ModelPhoto[]>(d.attrs?.photos ?? []);
  const [pending, setPending] = useState<Pending[]>([]);
  const uploading = pending.some((p) => p.busy);
  // Kategori değişince o kategoride olmayan stil etiketleri düşer
  const validStyles = useMemo(() => new Set(groups.flatMap((g) => g.options.map((o) => o.slug))), [groups]);
  const styleValue = picked.filter((x) => validStyles.has(x));

  let n = 0;
  return (
    <ActionForm action={saveModel} className="space-y-4">
      <DoneRedirect to={backHref} />
      <input type="hidden" name="id" value={d.id ?? ""} />
      <input type="hidden" name="styles" value={JSON.stringify(styleValue)} />
      <input type="hidden" name="sizes" value={JSON.stringify(sizes)} />
      <input type="hidden" name="fabrics" value={JSON.stringify(fabrics)} />

      <Section n={++n} id="m-bilgi" title="Model bilgisi" icon="Shirt" hint="Çiftlerin modeli mağazada sorarken kullanabileceği ad ve model kodunu yazın.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Model adı *" name="name" className="sm:col-span-2"><Input name="name" required maxLength={200} defaultValue={d.name ?? ""} placeholder="ör. Prenses kesim dantel gelinlik – Lâl" /></Field>
          <Field label="Kategori *" name="categoryId">
            <select id="categoryId" name="categoryId" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={cn(inputClass, "pr-8")}>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="Tasarımcı / marka" name="brand"><Input name="brand" maxLength={120} defaultValue={d.brand ?? ""} placeholder="ör. Kendi tasarımımız" /></Field>
          <Field label="Model kodu" name="model"><Input name="model" maxLength={120} defaultValue={d.model ?? ""} placeholder="ör. GL-2027-014" /></Field>
          <Field label="Koleksiyon" name="collection"><Input name="collection" maxLength={60} defaultValue={d.attrs?.collection ?? ""} placeholder="ör. 2027 İlkbahar" /></Field>
          <Field label="Renk" name="color"><Input name="color" maxLength={60} defaultValue={d.attrs?.color ?? ""} placeholder="ör. Kırık beyaz" /></Field>
          <Field label="Açıklama" name="description" className="sm:col-span-2 lg:col-span-3"><Textarea name="description" rows={4} maxLength={3000} defaultValue={d.description ?? ""} placeholder="Modelin detayları: işleme, astar, kuyruk uzunluğu, tadilat imkânı…" /></Field>
        </div>
      </Section>

      <Section n={++n} id="m-stil" title="Stil" icon="Sparkles" hint="Seçtiğiniz stiller, modelinizi DüğünOS stil rehberindeki ilgili sayfada ve katalog filtrelerinde gösterir.">
        {groups.length === 0 ? <p className="text-sm text-muted">Bu kategori için stil etiketi yok.</p> : (
          <div className="space-y-4">
            {groups.map((g) => (
              <div key={g.title}>
                <p className="mb-2 text-sm font-semibold text-ink">{g.title}</p>
                <Chips label={g.title} options={g.options.map((o) => o.label)} value={g.options.filter((o) => styleValue.includes(o.slug)).map((o) => o.label)} onChange={(labels) => {
                  const inGroup = new Set(g.options.map((o) => o.slug));
                  setPicked([...styleValue.filter((x) => !inGroup.has(x)), ...g.options.filter((o) => labels.includes(o.label)).map((o) => o.slug)]);
                }} />
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section n={++n} id="m-beden" title="Beden ve kumaş" icon="Tags">
        <p className="mb-2 text-sm font-semibold text-ink">Mevcut bedenler</p>
        <Chips label="Bedenler" options={ALL_SIZES} value={sizes} onChange={setSizes} />
        <p className="mt-5 mb-2 text-sm font-semibold text-ink">Kumaş</p>
        <Chips label="Kumaş" options={FABRICS} value={fabrics} onChange={setFabrics} />
      </Section>

      <Section n={++n} id="m-fiyat" title="Satış, kiralama ve fiyat" icon="Wallet" hint="Fiyat boş bırakılırsa “fiyat için teklif alın” olarak gösterilir.">
        <div className="flex flex-wrap gap-3">
          {[["forSale", "Satılık", sale, setSale], ["forRent", "Kiralık", rent, setRent]].map(([name, label, on, set]) => (
            <label key={name as string} className={cn("flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium ring-1", on ? "bg-powder-50 text-plum ring-brand/40" : "bg-white text-ink ring-line")}>
              <input type="checkbox" name={name as string} value="1" checked={on as boolean} onChange={(e) => (set as (v: boolean) => void)(e.target.checked)} className="size-4 accent-[var(--color-brand)]" />{label as string}
            </label>
          ))}
        </div>
        <ErrorFor name="forSale" />
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sale && <Field label="Satış fiyatı (₺)" name="price"><Input name="price" inputMode="decimal" maxLength={20} defaultValue={d.price ?? ""} placeholder="ör. 45.000" /></Field>}
          {rent && (
            <>
              <Field label="Kiralama fiyatı (₺)" name="rentalPrice"><Input name="rentalPrice" inputMode="decimal" maxLength={20} defaultValue={d.rentalPrice ?? ""} placeholder="ör. 12.000" /></Field>
              <Field label="Depozito (₺)" name="deposit" hint="isteğe bağlı"><Input name="deposit" inputMode="decimal" maxLength={20} defaultValue={d.deposit ?? ""} /></Field>
              <Field label="Kiralama süresi (gün)" name="rentalDays"><Input name="rentalDays" inputMode="numeric" maxLength={3} defaultValue={d.attrs?.rentalDays ? String(d.attrs.rentalDays) : ""} placeholder="ör. 3" /></Field>
            </>
          )}
          <Field label="Hazırlık / teslim süresi (gün)" name="leadTimeDays"><Input name="leadTimeDays" inputMode="numeric" maxLength={4} defaultValue={d.attrs?.leadTimeDays ? String(d.attrs.leadTimeDays) : ""} placeholder="ör. 45" /></Field>
        </div>
      </Section>

      <Section n={++n} id="m-foto" title="Fotoğraflar" icon="Image" hint="Kendi çektiğiniz fotoğrafları yükleyin. Mankende önden ve arkadan çekim, çiftlerin karar vermesini en çok kolaylaştıran görsellerdir.">
        <PhotoManager labels={MODEL_PHOTO_LABELS} max={MAX_MODEL_PHOTOS} existing={photos} setExisting={setPhotos} pending={pending} setPending={setPending} direct={direct} />
      </Section>

      <div className="sticky bottom-(--app-tabs) z-10 -mx-1 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-soft backdrop-blur">
        <SubmitButton>{d.id ? "Değişiklikleri kaydet" : "Modeli kaydet"}</SubmitButton>
        {canPublish ? (
          d.status === "active" ? <p className="text-xs text-muted">Yayındaki model hemen güncellenir.</p> : (
            <label className="flex items-center gap-2 text-sm text-ink"><input type="checkbox" name="publish" value="1" defaultChecked className="size-4 accent-[var(--color-brand)]" />Kaydettiğimde yayına al</label>
          )
        ) : <p className="text-xs text-muted">İşletmeniz onaylanana kadar taslak olarak kaydedilir.</p>}
        {uploading && <p className="text-xs text-plum">Fotoğraflar yükleniyor…</p>}
        <a href={backHref} className="ml-auto text-sm text-muted hover:text-ink">Vazgeç</a>
        <div className="basis-full empty:hidden"><FormAlert /></div>
      </div>
      <UploadGuard busy={uploading} />
    </ActionForm>
  );
}
