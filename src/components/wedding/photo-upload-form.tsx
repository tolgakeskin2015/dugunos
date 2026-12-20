"use client";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { submitGuestPhoto } from "@/server/actions/guest-photos";

export function PhotoUploadForm({ slug, t, k, defaultName }: { slug: string; t?: string; k?: string; defaultName?: string }) {
  return (
    <ActionForm action={submitGuestPhoto} resetOnSuccess className="space-y-3">
      <input type="hidden" name="slug" value={slug} />
      {t && <input type="hidden" name="t" value={t} />}
      {k && <input type="hidden" name="k" value={k} />}
      <Field label="Fotoğraflar (en fazla 5)" name="files" hint="JPG, PNG veya WEBP · her biri en fazla 10 MB">
        <Input name="files" type="file" accept="image/jpeg,image/png,image/webp" multiple required />
      </Field>
      <Field label="Adınız (isteğe bağlı)" name="name"><Input name="name" maxLength={120} defaultValue={defaultName} /></Field>
      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton pendingText="Yükleniyor…"><Icon name="Upload" className="size-4" />Fotoğrafları gönder</SubmitButton>
        <FormAlert />
      </div>
      <p className="text-xs text-muted">Fotoğraflar önce çifte iletilir; yalnızca çiftin onayladıkları misafir galerisinde görünür.</p>
    </ActionForm>
  );
}
