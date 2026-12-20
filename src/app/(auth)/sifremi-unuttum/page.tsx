import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { requestPasswordReset } from "@/server/actions/auth";

export const metadata = { title: "Şifremi Unuttum", robots: { index: false } };

export default function ForgotPage() {
  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-plum">Şifrenizi sıfırlayın</h1>
      <p className="mt-2 text-muted">Hesabınıza kayıtlı e-posta adresini girin; size bir sıfırlama bağlantısı gönderelim.</p>
      <ActionForm action={requestPasswordReset} className="mt-8 space-y-4">
        <FormAlert />
        <Field label="E-posta" name="email">
          <Input name="email" type="email" autoComplete="email" required />
        </Field>
        <SubmitButton size="lg" className="w-full" pendingText="Gönderiliyor…">
          Bağlantı Gönder
        </SubmitButton>
      </ActionForm>
    </>
  );
}
