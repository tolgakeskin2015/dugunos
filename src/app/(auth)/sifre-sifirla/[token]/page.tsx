import { and, eq, gt, isNull } from "drizzle-orm";
import { db } from "@/db";
import { authTokens } from "@/db/schema";
import { ButtonLink } from "@/components/ui/button";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { sha256 } from "@/lib/crypto";
import { resetPassword } from "@/server/actions/auth";

export const metadata = { title: "Yeni Şifre", robots: { index: false } };

export default async function ResetPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const [valid] = await db
    .select({ id: authTokens.id })
    .from(authTokens)
    .where(and(eq(authTokens.tokenHash, sha256(token)), eq(authTokens.purpose, "password_reset"), isNull(authTokens.usedAt), gt(authTokens.expiresAt, new Date())))
    .limit(1);
  if (!valid)
    return (
      <>
        <h1 className="font-display text-3xl font-semibold text-plum">Bu bağlantı artık geçerli değil</h1>
        <p className="mt-2 text-muted">Bağlantı daha önce kullanılmış, süresi dolmuş veya yerine yenisi gönderilmiş olabilir. Yeni bir bağlantı isteyebilir ya da şifrenizi yenilediyseniz giriş yapabilirsiniz.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/sifremi-unuttum">Yeni bağlantı iste</ButtonLink>
          <ButtonLink href="/giris" variant="outline">Giriş Yap</ButtonLink>
        </div>
      </>
    );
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
