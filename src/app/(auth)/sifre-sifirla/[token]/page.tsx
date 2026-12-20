import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { resetPassword } from "@/server/actions/auth";

export const metadata = { title: "Yeni Şifre", robots: { index: false } };

export default async function ResetPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-plum">Yeni şifre belirleyin</h1>
      <ActionForm action={resetPassword} className="mt-8 space-y-4">
        <FormAlert />
        <input type="hidden" name="token" value={token} />
        <Field label="Yeni şifre" name="password" hint="(en az 10 karakter, harf ve rakam)">
          <Input name="password" type="password" autoComplete="new-password" required />
        </Field>
        <SubmitButton size="lg" className="w-full">
          Şifreyi Güncelle
        </SubmitButton>
      </ActionForm>
    </>
  );
}
