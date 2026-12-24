import Link from "next/link";
import { Breadcrumbs } from "@/components/public/listing";
import { OpenSupportButton } from "@/components/support/launcher";
import { buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { companyLines } from "@/lib/company";
import { MAILBOX } from "@/lib/mail-center";

export const metadata = {
  title: "İletişim",
  description: "DüğünOS ekibine destek sohbetinden veya e-postayla ulaşın. Çift ve işletme hesapları, teklif, rezervasyon ve kişisel veri başvuruları için iletişim bilgileri.",
  alternates: { canonical: "/iletisim" },
};

const TOPICS = [
  { icon: "Heart", title: "Gelin ve damatlar", text: "Hesap, plan, davetiye, teklif veya rezervasyonla ilgili sorularınız.", href: "/ciftler-icin", label: "Çiftler için neler var?" },
  { icon: "Store", title: "İşletmeler", text: "Başvuru, belge kontrolü, profil ve panel kullanımıyla ilgili sorularınız.", href: "/isletmeler-icin", label: "İşletmeler için neler var?" },
  { icon: "ShieldCheck", title: "Kişisel veriler", text: "KVKK kapsamındaki başvurularınızı aynı e-posta adresine yazabilirsiniz.", href: "/yasal/kvkk-aydinlatma-metni", label: "Aydınlatma metni" },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "İletişim" }]} />
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-semibold text-plum">Bize ulaşın</h1>
        <p className="mt-3 text-muted">Sorunuzu destek sohbetinden yazın; hazır yanıtlar hemen gelir, yetmezse ekibimize aktarılır. Dilerseniz doğrudan e-posta da gönderebilirsiniz.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <Icon name="MessageSquare" className="size-7 text-brand" />
          <h2 className="mt-3 text-lg font-semibold text-ink">Destek sohbeti</h2>
          <p className="mt-1 text-sm text-muted">Her sayfanın sağ altındaki düğmeden de açılır.</p>
          <OpenSupportButton className={buttonClass("primary", "md", "mt-4")}>Sohbeti aç</OpenSupportButton>
        </Card>
        <Card className="p-6">
          <Icon name="Mail" className="size-7 text-brand" />
          <h2 className="mt-3 text-lg font-semibold text-ink">E-posta</h2>
          <p className="mt-1 text-sm text-muted">Varsa rezervasyon numaranızı veya firma adınızı da yazın.</p>
          <a href={`mailto:${MAILBOX}`} className={buttonClass("outline", "md", "mt-4")}>{MAILBOX}</a>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {TOPICS.map((t) => (
          <Card key={t.title} className="p-5">
            <Icon name={t.icon} className="size-6 text-brand" />
            <h2 className="mt-2 font-semibold text-ink">{t.title}</h2>
            <p className="mt-1 text-sm text-muted">{t.text}</p>
            <Link href={t.href} className="mt-3 inline-block text-sm font-semibold text-brand hover:underline">{t.label}</Link>
          </Card>
        ))}
      </div>
      <Card className="p-6 text-sm text-muted">
        <h2 className="font-semibold text-ink">Şirket bilgileri</h2>
        <dl className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-[auto_1fr]">
          {companyLines().map((x) => (
            <div key={x.label} className="contents">
              <dt className="font-medium text-ink">{x.label}</dt>
              <dd className="mb-2 break-words sm:mb-0">{x.value}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  );
}
