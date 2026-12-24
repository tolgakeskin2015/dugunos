import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { resendVerificationEmail } from "@/server/actions/auth";

/** E-postası doğrulanmamış kullanıcılara panelin üstünde gösterilir. */
export function EmailVerifyBanner({ email }: { email: string }) {
  return (
    <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      <ActionForm action={resendVerificationEmail} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <p className="min-w-0 flex-1 break-words">
          <Icon name="Mail" className="mr-1.5 inline size-4 align-[-2px]" />
          <strong>E-posta adresinizi doğrulayın.</strong> {email} adresine DüğünOS &lt;bildirim@dugunos.com&gt; gönderen adıyla bir doğrulama bağlantısı gönderdik.
        </p>
        <SubmitButton variant="outline" size="sm" pendingText="Gönderiliyor…">
          Bağlantıyı tekrar gönder
        </SubmitButton>
        <div className="empty:hidden sm:basis-full">
          <FormAlert />
        </div>
      </ActionForm>
    </div>
  );
}
