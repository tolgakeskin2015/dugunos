"use client";
import { useEffect, useState } from "react";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea, useFormResult } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { MAX_PACKAGE_ITEMS, PACKAGE_TIERS, PRICING_MODELS, type PackageItemInput } from "@/lib/catalog";
import { formatTRY, parseTRYToKurus } from "@/lib/money";
import { savePackage, saveService } from "@/server/actions/catalog";

export type ServiceDefaults = {
  id?: string;
  name?: string;
  categoryId?: string;
  description?: string | null;
  pricingModel?: string;
  basePrice?: string;
  weekendPrice?: string;
  minGuests?: string;
  maxGuests?: string;
  status?: string;
};

function PublishToggle({ canPublish, active }: { canPublish: boolean; active?: boolean }) {
  if (!canPublish) return <p className="text-xs text-muted">İşletmeniz onaylanana kadar taslak olarak kaydedilir.</p>;
  if (active) return <p className="text-xs text-muted">Yayındaki kayıt hemen güncellenir.</p>;
  return (
    <label className="flex items-center gap-2 text-sm text-ink">
      <input type="checkbox" name="publish" value="1" defaultChecked className="size-4 accent-[var(--color-brand)]" /> Kaydettiğimde yayına al
    </label>
  );
}

export function ServiceForm({ d, categories, canPublish, submitLabel = "Hizmeti kaydet" }: { d: ServiceDefaults; categories: { id: string; name: string }[]; canPublish: boolean; submitLabel?: string }) {
  const [model, setModel] = useState(d.pricingModel ?? "fixed");
  return (
    <ActionForm action={saveService} resetOnSuccess={!d.id} className="grid grid-cols-1 gap-3 sm:grid-cols-4">
      <input type="hidden" name="id" value={d.id ?? ""} />
      <Field label="Hizmet adı" name="name" className="sm:col-span-2"><Input name="name" maxLength={200} required defaultValue={d.name ?? ""} placeholder="ör. Kır düğünü organizasyonu" /></Field>
      <Field label="Kategori" name="categoryId" className="sm:col-span-2">
        <Select name="categoryId" defaultValue={d.categoryId ?? categories[0]?.id}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</Select>
      </Field>
      <Field label="Fiyatlandırma" name="pricingModel">
        <Select name="pricingModel" value={model} onChange={(e) => setModel(e.target.value)}>{Object.entries(PRICING_MODELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select>
      </Field>
      {model !== "quote" ? (
        <>
          <Field label={model === "per_person" ? "Kişi başı fiyat (₺)" : model === "per_hour" ? "Saatlik fiyat (₺)" : "Fiyat (₺)"} name="basePrice"><Input name="basePrice" inputMode="decimal" defaultValue={d.basePrice ?? ""} placeholder="25.000" /></Field>
          <Field label="Hafta sonu fiyatı (₺)" name="weekendPrice" hint="isteğe bağlı"><Input name="weekendPrice" inputMode="decimal" defaultValue={d.weekendPrice ?? ""} /></Field>
        </>
      ) : (
        <p className="self-end pb-2 text-sm text-muted sm:col-span-2">Çiftler bu hizmet için size teklif talebi gönderir.</p>
      )}
      <div className="grid grid-cols-2 gap-3 sm:col-span-1">
        <Field label="En az kişi" name="minGuests"><Input name="minGuests" type="number" min={1} defaultValue={d.minGuests ?? ""} /></Field>
        <Field label="En çok kişi" name="maxGuests"><Input name="maxGuests" type="number" min={1} defaultValue={d.maxGuests ?? ""} /></Field>
      </div>
      <Field label="Açıklama" name="description" className="sm:col-span-4"><Textarea name="description" rows={3} maxLength={2000} defaultValue={d.description ?? ""} placeholder="Neler dahil, neler hariç, süre, ekip sayısı…" /></Field>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-4">
        <SubmitButton>{submitLabel}</SubmitButton>
        <PublishToggle canPublish={canPublish} active={d.status === "active"} />
        <FormAlert />
      </div>
    </ActionForm>
  );
}

export type PackageDefaults = { id?: string; name?: string; tier?: string; description?: string | null; status?: string; items?: PackageItemInput[] };

function ResetOnOk({ onOk }: { onOk: () => void }) {
  const st = useFormResult();
  useEffect(() => {
    if (st?.ok) onOk();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [st]);
  return null;
}

function ItemsError() {
  const st = useFormResult();
  const msg = st?.fieldErrors?.items;
  return msg ? <p className="text-[13px] text-red-700">{msg}</p> : null;
}

export function PackageForm({ d, services, canPublish, submitLabel = "Paketi kaydet" }: { d: PackageDefaults; services: { id: string; name: string; price: string }[]; canPublish: boolean; submitLabel?: string }) {
  const blank = (): PackageItemInput => ({ description: "", amount: "", serviceId: "" });
  const [items, setItems] = useState<PackageItemInput[]>(d.items?.length ? d.items : [blank(), blank()]);
  const update = (i: number, patch: Partial<PackageItemInput>) => setItems((xs) => xs.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  const total = items.reduce((t, it) => t + (parseTRYToKurus(it.amount) ?? 0), 0);
  const unpriced = items.some((it) => (it.description || it.serviceId) && !it.amount);
  return (
    <ActionForm action={savePackage} resetOnSuccess={!d.id} className="grid grid-cols-1 gap-3 sm:grid-cols-4">
      {!d.id && <ResetOnOk onOk={() => setItems([blank(), blank()])} />}
      <input type="hidden" name="id" value={d.id ?? ""} />
      <input type="hidden" name="items" value={JSON.stringify(items)} />
      <Field label="Paket adı" name="name" className="sm:col-span-3"><Input name="name" maxLength={200} required defaultValue={d.name ?? ""} placeholder="ör. Hafta içi düğün paketi" /></Field>
      <Field label="Seviye" name="tier">
        <Select name="tier" defaultValue={d.tier ?? "standart"}>{Object.entries(PACKAGE_TIERS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select>
      </Field>
      <Field label="Açıklama" name="description" className="sm:col-span-4"><Textarea name="description" rows={2} maxLength={2000} defaultValue={d.description ?? ""} placeholder="Paketin kime uygun olduğu, geçerli olduğu günler, koşullar…" /></Field>
      <div className="sm:col-span-4">
        <p className="mb-1.5 text-sm font-medium text-ink">Paket kalemleri</p>
        <div className="space-y-2">
          {items.map((it, i) => (
            <div key={i} className="grid grid-cols-[minmax(0,1fr)_7rem_auto] gap-2 rounded-xl border border-line p-2 sm:grid-cols-[200px_minmax(0,1fr)_140px_auto]">
              <select
                aria-label={`${i + 1}. kalem hizmeti`}
                value={it.serviceId ?? ""}
                onChange={(e) => {
                  const sv = services.find((x) => x.id === e.target.value);
                  update(i, { serviceId: e.target.value, description: it.description || sv?.name || "", amount: it.amount || sv?.price || "" });
                }}
                className="col-span-3 min-w-0 rounded-lg border border-line bg-white px-2 py-2 text-sm sm:col-span-1"
              >
                <option value="">Serbest kalem</option>
                {services.map((sv) => <option key={sv.id} value={sv.id}>{sv.name}</option>)}
              </select>
              <input aria-label={`${i + 1}. kalem açıklaması`} value={it.description} maxLength={255} onChange={(e) => update(i, { description: e.target.value })} placeholder="ör. 4 saat salon kullanımı" className="min-w-0 rounded-lg border border-line px-3 py-2 text-sm" />
              <input aria-label={`${i + 1}. kalem tutarı`} value={it.amount} inputMode="decimal" onChange={(e) => update(i, { amount: e.target.value })} placeholder="Tutar (₺)" className="min-w-0 rounded-lg border border-line px-3 py-2 text-sm" />
              <button type="button" onClick={() => setItems((xs) => (xs.length > 1 ? xs.filter((_, j) => j !== i) : [blank()]))} className="grid place-items-center rounded-lg px-2 text-muted hover:bg-red-50 hover:text-red-700" aria-label={`${i + 1}. kalemi kaldır`}>
                <Icon name="Trash2" className="size-4" />
              </button>
            </div>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          {items.length < MAX_PACKAGE_ITEMS && (
            <button type="button" onClick={() => setItems((xs) => [...xs, blank()])} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"><Icon name="Plus" className="size-4" />Kalem ekle</button>
          )}
          <p className="text-sm text-muted">Paket toplamı: <strong className="text-ink">{total ? formatTRY(total) : "Teklifle"}{total && unpriced ? " +" : ""}</strong></p>
        </div>
        <p className="mt-1 text-xs text-muted">Tutarı boş bırakılan kalem “fiyat için teklif alın” olarak gösterilir.</p>
        <ItemsError />
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-4">
        <SubmitButton>{submitLabel}</SubmitButton>
        <PublishToggle canPublish={canPublish} active={d.status === "active"} />
        <FormAlert />
      </div>
    </ActionForm>
  );
}
