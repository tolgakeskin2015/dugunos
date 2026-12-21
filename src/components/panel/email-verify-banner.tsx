import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { resendVerificationEmail } from "@/server/actions/auth";

/** E-postası doğrulanmamış kullanıcılara panelin üstünde gösterilir. */
export function EmailVerifyBanner({ email }: { email: string }) {
  return (
    <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      <ActionForm action={resendVerificationEmail} className="flex flex-wrap items-center gap-3">
        <Icon name="Mail" className="size-5 shrink-0" />
        <p className="min-w-0 flex-1">
          <strong>E-posta adresinizi doğrulayın.</strong> {email} adresine DüğünOS &lt;bildirim@dugunos.com&gt; gönderen adıyla bir doğrulama bağlantısı gönderdik.
        </p>
        <SubmitButton variant="outline" size="sm" pendingText="Gönderiliyor…">
          Bağlantıyı tekrar gönder
        </SubmitButton>
        <div className="basis-full empty:hidden">
          <FormAlert />
        </div>
      </ActionForm>
    </div>
  );
}
