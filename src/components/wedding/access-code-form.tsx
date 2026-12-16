"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ActionForm, Field, FormAlert, Input, SubmitButton, useFormResult } from "@/components/ui/form";
import { unlockWeddingSite } from "@/server/actions/wedding-site";

function RefreshOnOk() {
  const r = useFormResult();
  const router = useRouter();
  useEffect(() => {
    if (r?.ok) router.refresh();
  }, [r, router]);
  return null;
}

export function AccessCodeForm({ slug }: { slug: string }) {
  return (
    <ActionForm action={unlockWeddingSite} className="mt-5 space-y-3 text-left">
      <input type="hidden" name="slug" value={slug} />
      <Field label="Erişim kodu" name="code"><Input name="code" autoComplete="off" required /></Field>
      <SubmitButton className="w-full" pendingText="Kontrol ediliyor…">Davetiyeyi aç</SubmitButton>
      <FormAlert />
      <RefreshOnOk />
    </ActionForm>
  );
}
