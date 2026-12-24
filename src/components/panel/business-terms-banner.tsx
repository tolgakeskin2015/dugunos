import Link from "next/link";
import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { acceptBusinessTerms } from "@/server/actions/business-terms";

/** İşletme sözleşmesi yayımlanmadan önce kaydolan işletmenin sahibine, onaylayana kadar gösterilir. */
export function BusinessTermsBanner() {
  return (
    <div className="mb-5 rounded-2xl border border-line bg-white px-4 py-3 text-sm text-ink">
      <ActionForm action={acceptBusinessTerms} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <p className="min-w-0 flex-1">
          <Icon name="ScrollText" className="mr-1.5 inline size-4 align-[-2px] text-brand" />
          <strong>İşletme sözleşmemiz yayımlandı.</strong> Üyelik ücretsiz kalıyor.{" "}
          <Link href="/yasal/isletme-sozlesmesi" target="_blank" className="font-medium text-brand underline">İşletme Üyelik ve Aracılık Sözleşmesi</Link>
          &apos;ni okuyup onaylayın.
        </p>
        <SubmitButton variant="outline" size="sm" pendingText="Kaydediliyor…">Okudum, kabul ediyorum</SubmitButton>
        <div className="empty:hidden sm:basis-full"><FormAlert /></div>
      </ActionForm>
    </div>
  );
}
