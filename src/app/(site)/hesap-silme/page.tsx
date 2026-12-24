import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = { title: "Hesap ve veri silme", description: "DüğünOS hesabınızı ve kişisel verilerinizi nasıl sileceğiniz, neyin ne zaman silindiği.", alternates: { canonical: "/hesap-silme" } };

/** Google Play, uygulamayı silmiş kişinin de hesabını kapatabilmesi için herkese açık bu sayfayı ister. */
export default function DeleteAccountPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 text-ink sm:px-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Hesabınızı ve verilerinizi silme</h1>
        <p className="mt-2 text-muted">DüğünOS sitesi ve telefon uygulaması aynı hesabı kullanır. Hesabı birinde kapattığınızda ikisinde de kapanır.</p>
      </div>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Uygulamadan veya siteden</h2>
        <ol className="list-decimal space-y-1 pl-5">
          <li><Link href="/giris" className="font-medium text-brand underline">Giriş yapın</Link>.</li>
          <li>Panelinizde <strong>Ayarlar</strong> sayfasını açın.</li>
          <li><strong>Hesabı kapat ve verilerimi sil</strong> bölümünde şifrenizi yazıp <strong>Hesabımı Kapat</strong> düğmesine basın.</li>
        </ol>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Giriş yapamıyorsanız</h2>
        <p>Hesabınızda kayıtlı e-posta adresinden <a href={`mailto:${COMPANY.email}?subject=${encodeURIComponent("Hesap silme talebi")}`} className="font-medium text-brand underline">{COMPANY.email}</a> adresine “Hesap silme talebi” konusuyla yazın.</p>
      </section>
      <section className="space-y-2">
        <h2 className="text-xl font-semibold">Neler silinir</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Hesabınız hemen kapanır, bütün cihazlardaki oturumlarınız sonlanır ve telefon bildirimleri durur.</li>
          <li>Kişisel bilgileriniz, planınız, misafir listeniz ve dosyalarınız en geç 30 gün içinde silinir. Ortak planı kullanan eşinizin hesabı açıksa ortak plan silinmez.</li>
          <li>Teklif, rezervasyon, sözleşme, ödeme ve şikâyet kayıtları yasal süre olan 10 yıl boyunca saklanır.</li>
        </ul>
        <p>Ayrıntılar <Link href="/yasal/kvkk-aydinlatma-metni" className="font-medium text-brand underline">KVKK Aydınlatma Metni</Link>&apos;ndedir.</p>
      </section>
    </div>
  );
}
