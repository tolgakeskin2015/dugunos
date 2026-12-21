import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { INVITE_BENEFITS, inviteCopy, isInviteCode } from "@/lib/vendor-invite";
import { getViewer } from "@/server/authz";
import { loadInvite, markInviteOpened } from "@/server/vendor-invites";

export const dynamic = "force-dynamic";
export const metadata = { title: "DüğünOS'a davetlisiniz", robots: { index: false, follow: false } };

export default async function VendorInvitePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  if (!isInviteCode(code)) notFound();
  const loaded = await loadInvite(code);
  if (!loaded) notFound();
  const { invite, view } = loaded;
  const viewer = await getViewer();
  // Yöneticinin ya da daveti gönderen çiftin önizlemesi "açıldı" sayılmaz
  if (!viewer || (viewer.accountType !== "admin" && viewer.id !== invite.invitedBy)) await markInviteOpened(invite.id).catch(() => undefined);
  const c = inviteCopy(view);
  const register = `/kayit/isletme?davet=${code}`;
  return (
    <section className="bg-powder/40">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 md:grid-cols-[minmax(0,420px)_1fr] md:py-16">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/d/${code}/gorsel?boyut=dikey`} alt={`${view.businessName} için DüğünOS davetiyesi`} width={1080} height={1920} className="mx-auto w-full max-w-[360px] rounded-3xl shadow-xl shadow-plum/15 md:max-w-none" />
        <div>
          <p className="text-sm font-semibold tracking-wide text-brand">{c.badge}</p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-plum md:text-5xl">{view.businessName}</h1>
          {c.meta && <p className="mt-2 text-muted">{c.meta}</p>}
          {invite.registeredAt ? (
            <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-5 text-success">
              <p className="font-semibold">Bu davetle kayıt zaten tamamlandı.</p>
              <p className="mt-1 text-sm">Panelinize giriş yaparak devam edebilirsiniz.</p>
              <ButtonLink href="/giris?next=/isletme" className="mt-4">Giriş yap</ButtonLink>
            </div>
          ) : (
            <>
              <p className="mt-6 text-lg leading-relaxed">{c.message} <strong className="text-plum">{c.highlight}</strong></p>
              <ul className="mt-6 space-y-3">
                {INVITE_BENEFITS.map((b) => (
                  <li key={b.title} className="flex items-start gap-3">
                    <Icon name="CircleCheck" className="mt-0.5 size-5 shrink-0 text-brand" />
                    <span><strong>{b.title}</strong> {b.text}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={register} size="lg">{c.cta}</ButtonLink>
                <ButtonLink href="/isletmeler-icin" variant="outline" size="lg">Neler sunuyoruz?</ButtonLink>
              </div>
              <p className="mt-4 text-sm text-muted">
                Kayıt ücretsizdir. Başvurunuz vergi levhası gibi bir faaliyet belgesiyle incelenir, onaydan sonra profiliniz yayına girer.{" "}
                Zaten hesabınız var mı? <Link href="/giris?next=/isletme" className="font-semibold text-brand hover:underline">Giriş yapın</Link>
              </p>
            </>
          )}
          <p className="mt-8 text-xs text-muted">
            Bu daveti istemiyorsanız <Link href={`/abonelikten-cik/${code}`} className="underline">buradan</Link> bir daha almamayı seçebilirsiniz. <Link href="/yasal/kvkk-aydinlatma-metni" className="underline">KVKK Aydınlatma Metni</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
