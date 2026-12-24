import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { COUPLE_BENEFITS, INVITE_PATH, customerInviteCopy } from "@/lib/customer-invite";
import { isInviteCode } from "@/lib/vendor-invite";
import { acceptCustomerInvite } from "@/server/actions/customer-invites";
import { getViewer } from "@/server/authz";
import { loadCustomerInvite, markCustomerInviteOpened } from "@/server/customer-invites";

export const dynamic = "force-dynamic";
export const metadata = { title: "DüğünOS'a davetlisiniz", robots: { index: false, follow: false } };

export default async function CustomerInvitePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  if (!isInviteCode(code)) notFound();
  const loaded = await loadCustomerInvite(code);
  if (!loaded) notFound();
  const { invite, view, firm } = loaded;
  const viewer = await getViewer();
  // Yalnızca davetlinin bakışı "açıldı" sayılır; firmanın ve yönetimin önizlemesi sayılmaz
  if (!viewer || viewer.accountType === "couple") await markCustomerInviteOpened(invite.id).catch(() => undefined);
  const c = customerInviteCopy(view);
  const used = Boolean(invite.registeredAt);
  const isCouple = viewer?.accountType === "couple";
  return (
    <section className="bg-powder/40">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 md:grid-cols-[minmax(0,400px)_1fr] md:py-16">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${INVITE_PATH}/${code}/gorsel?boyut=dikey`} alt={`${view.firmName} tarafından gönderilen DüğünOS davetiyesi`} width={1080} height={1920} className="order-last mx-auto w-full max-w-[320px] rounded-3xl shadow-xl shadow-plum/15 md:order-first md:max-w-none" />
        <div>
          <p className="text-sm font-semibold tracking-wide text-brand">{c.kicker}</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-plum md:text-5xl">{c.title}</h1>
          <Link href={`/firma/${firm.slug}`} className="mt-3 inline-flex flex-wrap items-center gap-x-1.5 text-sm text-muted hover:text-brand">
            <Icon name="BadgeCheck" className="size-4 text-success" /><strong className="text-ink">{view.firmName}</strong>{c.meta && <span>{c.meta}</span>}
          </Link>
          {used ? (
            <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-5 text-success">
              <p className="font-semibold">Bu davet kabul edildi.</p>
              <p className="mt-1 text-sm">Düğün planınıza panelinizden devam edebilirsiniz.</p>
              <ButtonLink href={isCouple ? "/panel" : "/giris?next=/panel"} className="mt-4">{isCouple ? "Panelime git" : "Giriş yap"}</ButtonLink>
            </div>
          ) : (
            <>
              <p className="mt-6 text-lg leading-relaxed">{c.message} <strong className="text-plum">{c.highlight}</strong></p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {COUPLE_BENEFITS.map((b) => (
                  <li key={b.title} className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-powder-50 text-brand"><Icon name={b.icon} className="size-5" /></span>
                    <span className="text-sm"><strong className="block text-[15px]">{b.title}</strong><span className="text-muted">{b.text}</span></span>
                  </li>
                ))}
              </ul>
              {isCouple ? (
                <ActionForm action={acceptCustomerInvite} className="mt-8 space-y-3">
                  <input type="hidden" name="code" value={code} />
                  <FormAlert />
                  <SubmitButton size="lg" pendingText="Bağlanıyor…">Daveti hesabımla kabul et</SubmitButton>
                </ActionForm>
              ) : viewer ? (
                <p className="mt-8 rounded-2xl bg-white p-4 text-sm text-muted ring-1 ring-line">Bu davet çiftler içindir. Müşteriniz bu sayfada kayıt düğmesini görür.</p>
              ) : (
                <>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <ButtonLink href={`/kayit/cift?davet=${code}`} size="lg">{c.cta}</ButtonLink>
                    <ButtonLink href={`/giris?next=${INVITE_PATH}/${code}`} variant="outline" size="lg">Zaten hesabım var</ButtonLink>
                  </div>
                </>
              )}
              <p className="mt-4 flex max-w-xl items-start gap-2 text-sm text-muted">
                <Icon name="ShieldCheck" className="mt-0.5 size-4 shrink-0 text-success" />
                <span>Katıldığınızda {view.firmName} yalnızca adınızı ve daveti kabul ettiğinizi görür. Bütçenizi, misafir listenizi, notlarınızı ve hesabınızdaki iletişim bilgilerini görmez.</span>
              </p>
            </>
          )}
          <p className="mt-8 text-xs text-muted">
            {!view.general && <>Bu daveti istemiyorsanız <Link href={`/abonelikten-cik/${code}`} className="underline">buradan</Link> bir daha almamayı seçebilirsiniz. </>}
            <Link href="/yasal/kvkk-aydinlatma-metni" className="underline">KVKK Aydınlatma Metni</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
