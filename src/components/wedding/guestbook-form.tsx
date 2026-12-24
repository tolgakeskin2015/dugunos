"use client";
import Link from "next/link";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { submitGuestbook } from "@/server/actions/wedding-extras";

export function GuestbookForm({ slug, token, defaultName }: { slug: string; token: string; defaultName: string }) {
  return (
    <ActionForm action={submitGuestbook} resetOnSuccess className="mt-4 space-y-3">
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="token" value={token} />
      <Field label="Adınız" name="authorName"><Input name="authorName" defaultValue={defaultName} maxLength={120} required /></Field>
      <Field label="Çifte mesajınız" name="message"><Textarea name="message" rows={3} maxLength={500} required placeholder="Güzel dilekleriniz, bir anınız…" /></Field>
      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton variant="soft" pendingText="Gönderiliyor…">Anı defterine yaz</SubmitButton>
        <FormAlert />
      </div>
      <p className="text-xs text-muted">Mesajınız çift onaylarsa diğer davetlilere görünür. <Link href="/yasal/misafir-aydinlatma-metni" target="_blank" className="underline">Aydınlatma metni</Link></p>
    </ActionForm>
  );
}
