import { notFound } from "next/navigation";
import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { isInviteCode } from "@/lib/vendor-invite";
import { optOutInvite } from "@/server/actions/vendor-invites";

export const metadata = { title: "Abonelikten çık", robots: { index: false, follow: false } };

/** Davet e-postasındaki "abonelikten çık" bağlantısı. Bağlantı önizlemeleri yanlışlıkla çıkış yapmasın diye onay düğmesi vardır. */
export default async function OptOutPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  if (!isInviteCode(code)) notFound();
  return (
    <section className="mx-auto max-w-xl px-4 py-16">
      <h1 className="font-display text-3xl font-semibold text-plum">Davet iletilerini durdur</h1>
      <p className="mt-3 text-muted">Onaylarsanız bu davetin gönderildiği e-posta adresine ve telefona DüğünOS bir daha davet ya da tanıtım iletisi göndermez. İşlem için hesap gerekmez.</p>
      <ActionForm action={optOutInvite} className="mt-6 space-y-4">
        <input type="hidden" name="code" value={code} />
        <FormAlert />
        <SubmitButton pendingText="İşleniyor…">Bir daha gönderme</SubmitButton>
      </ActionForm>
    </section>
  );
}
