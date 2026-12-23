import Link from "next/link";
import { SourceField } from "@/components/site/visit-tracker";
import { ConsentFields } from "@/components/auth/consent-fields";
import { ActionForm, Field, FormAlert, FormIncomplete, Input, SubmitButton } from "@/components/ui/form";
import { registerCouple } from "@/server/actions/auth";

export const metadata = { title: "Çift Kaydı" };

export default async function CoupleRegister({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const sp = await searchParams;
  return (
    <>
      <p className="text-sm font-semibold text-brand">Evleniyorum</p>
      <h1 className="mt-1 font-display text-4xl font-semibold text-plum">Hesabınızı oluşturun</h1>
      <p className="mt-2 text-muted">Her eş kendi hesabını kullanır; şifre paylaşmanız gerekmez. Kayıttan sonra eşinizi güvenli bağlantıyla davet edebilirsiniz.</p>
      <ActionForm action={registerCouple} keepValues className="mt-8 space-y-4">
        <FormAlert />
        <SourceField />
        <input type="hidden" name="next" value={sp.next ?? ""} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Adınız" name="firstName">
            <Input name="firstName" autoComplete="given-name" required />
          </Field>
          <Field label="Soyadınız" name="lastName">
            <Input name="lastName" autoComplete="family-name" required />
          </Field>
        </div>
        <Field label="E-posta" name="email">
          <Input name="email" type="email" autoComplete="email" required />
        </Field>
        <Field label="Cep telefonu" name="phone" hint="(isteğe bağlı)">
          <Input name="phone" type="tel" autoComplete="tel" placeholder="05xx xxx xx xx" />
        </Field>
        <Field label="Şifre" name="password" hint="(en az 10 karakter, harf ve rakam)">
          <Input name="password" type="password" autoComplete="new-password" required />
        </Field>
        <ConsentFields />
        <FormIncomplete>Hesabınız henüz oluşturulmadı.</FormIncomplete>
        <SubmitButton size="lg" className="w-full" pendingText="Hesap oluşturuluyor…">
          Ücretsiz Kayıt Ol
        </SubmitButton>
      </ActionForm>
      <p className="mt-6 text-center text-sm text-muted">
        İşletme mi kaydediyorsunuz?{" "}
        <Link href="/kayit/isletme" className="font-semibold text-brand hover:underline">
          İşletme kaydı
        </Link>
      </p>
    </>
  );
}
