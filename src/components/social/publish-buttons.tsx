"use client";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Field, FormAlert, Input } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";

/** Kaydet / onayla düğmeleri. Seçilen işlem "intent" alanıyla gider. */
export function PublishButtons({ scheduled, defaultAt, minAt, nextSlot, disabled }: { scheduled?: boolean; defaultAt: string; minAt: string; nextSlot: string | null; disabled?: boolean }) {
  const { pending } = useFormStatus();
  const [custom, setCustom] = useState(Boolean(scheduled));
  const [confirm, setConfirm] = useState(false);
  const off = pending || disabled;
  return (
    <div className="space-y-4 border-t border-line pt-4">
      <FormAlert />
      {nextSlot && !scheduled && (
        <Button type="submit" name="intent" value="siradaki" disabled={off} className="w-full" size="lg"><Icon name="CalendarCheck" className="size-5" /> {pending ? "İşleniyor…" : "Onayla: sıradaki boş saat"}</Button>
      )}
      {nextSlot && !scheduled && <p className="-mt-2 text-center text-xs text-muted">{nextSlot}</p>}
      <div className="flex flex-wrap gap-2">
        <Button type="submit" name="intent" value="taslak" variant="outline" disabled={off}>{scheduled ? "Değişiklikleri kaydet" : "Taslak olarak kaydet"}</Button>
        <Button type="button" variant="soft" onClick={() => setCustom(!custom)} aria-expanded={custom}><Icon name="CalendarClock" className="size-4" /> Tarih seç</Button>
        {/* key: React iki düğmeyi aynı öğede birleştirmesin; yoksa ilk tıklama onay beklemeden formu gönderir */}
        {confirm ? (
          <Button key="gonder" type="submit" name="intent" value="hemen" disabled={off}><Icon name="Send" className="size-4" /> {pending ? "Paylaşılıyor…" : "Evet, şimdi paylaş"}</Button>
        ) : (
          <Button key="sor" type="button" variant="soft" onClick={() => setConfirm(true)} disabled={off}><Icon name="Zap" className="size-4" /> Hemen paylaş</Button>
        )}
      </div>
      {custom && (
        <div className="flex flex-wrap items-end gap-2 rounded-2xl bg-ivory p-3">
          <Field label="Paylaşım tarihi ve saati" name="scheduledAt" className="min-w-56 flex-1"><Input name="scheduledAt" type="datetime-local" defaultValue={defaultAt} min={minAt} /></Field>
          <Button type="submit" name="intent" value="planla" disabled={off}>{scheduled ? "Saati değiştir" : "Bu saate onayla"}</Button>
        </div>
      )}
    </div>
  );
}
