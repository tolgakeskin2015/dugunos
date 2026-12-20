import { redirect } from "next/navigation";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { getSessionViewer } from "@/lib/auth/session";
import { verifyMfa } from "@/server/actions/auth";

export const metadata = { title: "İki Aşamalı Doğrulama", robots: { index: false } };

export default async function MfaPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const v = await getSessionViewer();
  if (!v) redirect("/giris");
  const sp = await searchParams;
  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-plum">İki aşamalı doğrulama</h1>
      <p className="mt-2 text-muted">Doğrulama uygulamanızdaki 6 haneli kodu girin.</p>
      <ActionForm action={verifyMfa} className="mt-8 space-y-4">
        <FormAlert />
        <input type="hidden" name="next" value={sp.next ?? ""} />
        <Field label="Doğrulama kodu" name="code">
          <Input name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required autoFocus />
        </Field>
        <SubmitButton size="lg" className="w-full" pendingText="Doğrulanıyor…">
          Doğrula
        </SubmitButton>
      </ActionForm>
    </>
  );
}
