import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { GuideCard } from "@/components/public/guide";
import { GUIDES, getGuide } from "@/content/rehber";

/* Ana sayfanın paketler bölümünden sonraki bölümleri. Yalnızca yayında olan özelliklere bağlanır;
   uydurma sayı, yorum veya puan kullanılmaz. */

function SectionHead({ id, eyebrow, title, text, action }: { id: string; eyebrow: string; title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.35em] text-brand uppercase">
          {eyebrow} <span className="h-px w-8 bg-brand/50" />
        </p>
        <h2 id={id} className="mt-2 font-display text-[28px] leading-tight font-semibold text-plum sm:text-[32px]">{title}</h2>
        {text && <p className="mt-2 text-muted">{text}</p>}
      </div>
      {action && <div className="self-start sm:self-auto">{action}</div>}
    </div>
  );
}

const STEPS = [
  { icon: "ClipboardList", title: "Planınızı oluşturun", text: "Tarihinizi, şehrinizi ve bütçenizi girin; size özel görev listesi ve bütçe dağılımı hazırlansın. Eşinizi aynı hesaba davet edin." },
  { icon: "Scale", title: "Firmaları karşılaştırın", text: "Doğrulanmış işletmeleri müsaitlik, bütçe ve tarza göre filtreleyin; ihtiyacınızı bir kez yazıp teklifleri yan yana görün." },
  { icon: "CalendarCheck", title: "Güvenle rezervasyon yapın", text: "Anlaştığınız firmayla rezervasyonunuzu DüğünOS üzerinden takip edin; düğün günü akışını tek bağlantıyla paylaşın." },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="nasil-calisir" className="mx-auto mt-20 max-w-[1400px] px-4 sm:px-6 lg:px-10">
      <SectionHead id="nasil-calisir" eyebrow="Nasıl çalışır" title="Üç adımda hayalinizdeki düğün" text="Çiftler için her zaman ücretsiz. Kart bilgisi istemeyiz." />
      <ol className="mt-8 grid gap-5 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <li key={s.title} className="relative rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-soft)]">
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-2xl bg-powder text-brand">
                <Icon name={s.icon} className="size-6" strokeWidth={1.6} />
              </span>
              <span className="font-display text-sm font-semibold tracking-widest text-plum/60">0{i + 1}</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-ink">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href="/kayit/cift">Ücretsiz planımı oluştur</ButtonLink>
        <ButtonLink href="/ciftler-icin" variant="outline">Çiftler için tüm özellikler</ButtonLink>
      </div>
    </section>
  );
}

const TOOLS = [
  { href: "/araclar/dugun-butcesi-planlayici", icon: "Wallet", title: "Düğün bütçesi planlayıcı", text: "Mekândan balayına tüm kalemleri planlayın, kalan bütçeyi anında görün." },
  { href: "/araclar/davetiye-metni-olusturucu", icon: "Mail", title: "Davetiye metni oluşturucu", text: "Düğün, nişan, kına ve nikâh için klasik, modern veya esprili metin." },
  { href: "/stil-testi", icon: "Palette", title: "Düğün stil testi", text: "Tarzınızı keşfedin, o tarzda çalışan firmaları görün." },
  { href: "/rehber/dugun-hazirlik-listesi", icon: "ListChecks", title: "Düğün hazırlık listesi", text: "Aylara bölünmüş, yazdırılabilir eksiksiz hazırlık listesi." },
];

export function FreeTools() {
  return (
    <section aria-labelledby="ucretsiz-araclar" className="mx-auto mt-20 max-w-[1400px] px-4 sm:px-6 lg:px-10">
      <div className="rounded-3xl bg-powder-50 p-6 ring-1 ring-powder sm:p-10">
        <SectionHead
          id="ucretsiz-araclar"
          eyebrow="Ücretsiz araçlar"
          title="Üye olmadan hemen kullanın"
          text="Bilgileriniz tarayıcınızda kalır; dilediğinizde ücretsiz hesabınıza taşıyabilirsiniz."
          action={<ButtonLink href="/araclar" variant="outline" className="shrink-0">Tüm araçlar <Icon name="ArrowRight" className="size-4" /></ButtonLink>}
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {TOOLS.map((t) => (
            <Link key={t.href} href={t.href} className="group flex flex-col rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-soft)] transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)]">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-50 text-brand">
                <Icon name={t.icon} className="size-5" />
              </span>
              <span className="mt-4 font-semibold text-ink group-hover:text-brand">{t.title}</span>
              <span className="mt-1 text-sm text-muted">{t.text}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-brand">
                Hemen kullan <Icon name="ArrowRight" className="size-4 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURED_GUIDES = ["dugun-hazirlik-listesi", "dugun-butcesi-nasil-hazirlanir", "nikah-icin-gerekli-belgeler"];

export function GuidesTeaser() {
  const items = FEATURED_GUIDES.map((s) => getGuide(s)).filter((g): g is NonNullable<typeof g> => Boolean(g));
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="rehber-baslik" className="mx-auto mt-20 max-w-[1400px] px-4 sm:px-6 lg:px-10">
      <SectionHead
        id="rehber-baslik"
        eyebrow="Düğün rehberi"
        title="Hazırlığın her adımı için yol gösteren yazılar"
        text={`Kız istemeden nikâh belgelerine, gelinlikten balayına ${GUIDES.length.toLocaleString("tr-TR")} rehber yazısı.`}
        action={<ButtonLink href="/rehber" variant="outline" className="shrink-0">Rehbere git <Icon name="ArrowRight" className="size-4" /></ButtonLink>}
      />
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((g) => (
          <GuideCard key={g.slug} g={g} />
        ))}
      </div>
    </section>
  );
}

const POPULAR = ["istanbul", "ankara", "izmir", "bursa", "antalya", "konya", "adana", "gaziantep", "kocaeli", "mersin", "sanliurfa", "diyarbakir"];

export function PopularCities({ cities }: { cities: { name: string; slug: string }[] }) {
  const bySlug = new Map(cities.map((c) => [c.slug, c]));
  const list = POPULAR.map((s) => bySlug.get(s)).filter((c): c is { name: string; slug: string } => Boolean(c));
  if (list.length === 0) return null;
  return (
    <section aria-labelledby="sehirler" className="mx-auto mt-20 max-w-[1400px] px-4 sm:px-6 lg:px-10">
      <SectionHead id="sehirler" eyebrow="Şehrinizde" title="Şehrinize göre düğün hizmetleri" text="Her ilde evlenme istatistikleri, nikâh bilgileri ve hizmet kategorileri." />
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {list.map((c) => (
          <li key={c.slug}>
            <Link href={`/${c.slug}`} className="group flex items-center gap-2.5 rounded-xl border border-line bg-white px-4 py-3 text-sm font-semibold text-ink shadow-[var(--shadow-soft)] hover:border-brand/40 hover:text-brand">
              <Icon name="MapPin" className="size-4 shrink-0 text-brand" />
              <span className="truncate">{c.name}</span>
              <Icon name="ChevronRight" className="ml-auto size-4 shrink-0 text-muted group-hover:text-brand" />
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted">
        Şehrinizi göremiyor musunuz? <Link href="/kategoriler" className="font-semibold text-brand hover:underline">Kategorilerden</Link> veya{" "}
        <Link href="/ara" className="font-semibold text-brand hover:underline">firma aramadan</Link> 81 ilin tamamına ulaşabilirsiniz.
      </p>
    </section>
  );
}

export function BusinessBand() {
  return (
    <section aria-labelledby="isletme-bandi" className="mx-auto mt-20 mb-20 max-w-[1400px] px-4 sm:px-6 lg:px-10">
      <div className="relative grid overflow-hidden rounded-3xl bg-plum text-white lg:grid-cols-[1.1fr_1fr]">
        <div className="relative z-10 p-8 sm:p-12">
          <p className="text-xs font-semibold tracking-[0.35em] text-brand-soft uppercase">İşletmeler için</p>
          <h2 id="isletme-bandi" className="mt-3 font-display text-[28px] leading-tight font-semibold sm:text-[34px]">
            Düğün işletmenizi tek panelden yönetin
          </h2>
          <p className="mt-3 max-w-xl text-white/80">
            Rezervasyon, takvim, tahsilat ve müşteri takibi tek ekranda. Kayıt ücretsiz; belgeleriniz doğrulandıktan sonra çiftlerin sizi bulduğu pazaryerinde yayımlanırsınız.
          </p>
          <ul className="mt-6 grid gap-2 text-sm text-white/90 sm:grid-cols-2">
            {["Çakışmayan rezervasyon takvimi", "Kapora ve taksit takibi", "Teklif ve müşteri yönetimi", "Doğrulanmış yorumlar"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Icon name="CheckCircle2" className="size-4 text-brand-soft" /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/kayit/isletme" size="lg">Ücretsiz işletme kaydı</ButtonLink>
            <ButtonLink href="/isletmeler-icin" size="lg" variant="white" className="text-plum">Nasıl çalışır?</ButtonLink>
          </div>
        </div>
        <div className="relative hidden min-h-[320px] lg:block">
          <Image src="/images/panel-salon.webp" alt="" fill sizes="(min-width: 1024px) 45vw, 0px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-plum via-plum/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}
