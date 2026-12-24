import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { BUSINESS_ROLE_LABELS } from "@/lib/permissions";
import { acceptTeamInvite, registerTeamMember } from "@/server/actions/team";
import { getViewer } from "@/server/authz";
import { findTeamInvite } from "@/server/queries/team";

export const metadata = { title: "Ekip daveti", robots: { index: false } };

export default async function TeamInvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const found = await findTeamInvite(token);
  if (!found)
    return (
      <>
        <h1 className="font-display text-3xl font-semibold text-plum">Davet geçersiz</h1>
        <p className="mt-2 text-muted">Bu davet bağlantısı kullanılmış, iptal edilmiş veya süresi dolmuş olabilir. İşletme yöneticinizden yeni bir bağlantı isteyin.</p>
      </>
    );
  const viewer = await getViewer();
  const next = `/davet/ekip/${token}`;
  const { invite, businessName } = found;
  const masked = invite.email.replace(/^(.{2}).*@/, "$1***@");
  return (
    <>
      <p className="text-sm font-semibold text-brand">Ekip daveti</p>
      <h1 className="mt-1 font-display text-3xl font-semibold text-plum">{businessName} sizi ekibine davet etti</h1>
      <p className="mt-2 text-muted">
        <strong className="text-ink">{BUSINESS_ROLE_LABELS[invite.role]}</strong>{invite.title ? ` (${invite.title})` : ""} olarak katılacaksınız.
        {invite.role === "staff" ? " Takvim, görevler, teklif talepleri ve mesajları kullanabilirsiniz; finans ve raporlar size kapalıdır." : invite.role === "accountant" ? " Tahsilat, finans ve raporlara erişebilirsiniz." : " Paneli işletme sahibiyle birlikte yönetebilirsiniz."}
      </p>
      {viewer ? (
        <ActionForm action={acceptTeamInvite} className="mt-6 space-y-3">
          <input type="hidden" name="token" value={token} />
          <FormAlert />
          <p className="text-sm text-muted">{viewer.email} hesabıyla katılıyorsunuz.</p>
          <SubmitButton size="lg">Daveti kabul et</SubmitButton>
        </ActionForm>
      ) : (
        <>
          <ActionForm action={registerTeamMember} className="mt-6 grid gap-3 sm:grid-cols-2">
            <input type="hidden" name="token" value={token} />
            <div className="sm:col-span-2"><FormAlert /></div>
            <Field label="Ad" name="firstName"><Input name="firstName" autoComplete="given-name" required /></Field>
            <Field label="Soyad" name="lastName"><Input name="lastName" autoComplete="family-name" required /></Field>
            <Field label="E-posta" name="email" className="sm:col-span-2"><Input name="email" value={masked} disabled readOnly /></Field>
            <Field label="Şifre" name="password" className="sm:col-span-2" hint="en az 10 karakter"><Input name="password" type="password" autoComplete="new-password" required /></Field>
            <Field label="" name="kvkk" className="sm:col-span-2">
              <label className="flex items-start gap-2 text-sm text-ink">
                <input type="checkbox" name="kvkk" className="mt-1 size-4 accent-[var(--color-brand)]" required />
                <span><Link href="/yasal/kvkk-aydinlatma-metni" className="text-brand underline" target="_blank">KVKK Aydınlatma Metni</Link>&apos;ni okudum.</span>
              </label>
            </Field>
            <Field label="" name="terms" className="sm:col-span-2">
              <label className="flex items-start gap-2 text-sm text-ink">
                <input type="checkbox" name="terms" className="mt-1 size-4 accent-[var(--color-brand)]" required />
                <span><Link href="/yasal/kullanim-kosullari" className="text-brand underline" target="_blank">Kullanım Koşulları</Link>&apos;nı kabul ediyorum.</span>
              </label>
            </Field>
            <div className="sm:col-span-2"><SubmitButton size="lg">Hesabımı oluştur ve katıl</SubmitButton></div>
          </ActionForm>
          <p className="mt-4 text-sm text-muted">Zaten DüğünOS işletme hesabınız var mı? <Link href={`/giris?next=${encodeURIComponent(next)}`} className="font-medium text-brand hover:underline">Giriş yapın</Link></p>
        </>
      )}
      <p className="mt-6 text-xs text-muted">Davet yalnızca <strong>{masked}</strong> adresiyle kabul edilebilir.</p>
      {!viewer && <ButtonLink href="/" variant="ghost" size="sm" className="mt-2">Ana sayfa</ButtonLink>}
    </>
  );
}
