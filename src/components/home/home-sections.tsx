import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { GuideCard } from "@/components/public/guide";
import { GUIDES, getGuide } from "@/content/rehber";
import { DEFAULT_BUDGET_SPLIT } from "@/lib/budget";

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
              <span className="font-display text-sm font-semibold tracking-widest text-plum/80">0{i + 1}</span>
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-ink">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink href="/dugun-planla">Düğününü planla</ButtonLink>
        <ButtonLink href="/ciftler-icin" variant="outline">Çiftler için tüm özellikler</ButtonLink>
      </div>
    </section>
  );
}

const TOOLS = [
  { href: "/dugun-planla", icon: "Sparkles", title: "Düğününü planla", text: "5 soruda ay ay yapılacaklar, bütçe dağılımı ve şehrinizdeki firmalar." },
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
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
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
        <Link href="/ara" className="font-semibold text-brand hover:underline">firma aramadan</Link> 81 ilin tamamına ulaşabilirsiniz. İllerin düğün sayılarını ve en yoğun aylarını{" "}
        <Link href="/dugun-istatistikleri" className="font-semibold text-brand hover:underline">düğün istatistiklerinde</Link> görebilirsiniz.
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

const PLAN_PREVIEW = [
  { when: "10 ay kala", title: "Düğün salonu seç ve rezerve et", icon: "Landmark" },
  { when: "8 ay kala", title: "Fotoğrafçı ve video ekibini seç", icon: "Camera" },
  { when: "2 ay kala", title: "Davetiyeleri tasarla ve gönder", icon: "Mail" },
];
const PREVIEW_COLORS = ["#FF005E", "#5A005B", "#FF5FA3", "#B3007A", "#8A3B8C", "#FF8CBE", "#3D0A3E", "#E0457F", "#C77DC9", "#FFB3D3"];

/** Ana sayfadaki "Düğününü Planla" tanıtım bandı. Önizlemedeki adımlar ve oranlar sihirbazın gerçek kurallarıdır, tutar göstermez. */
export function PlanBand() {
  return (
    <section aria-labelledby="dugun-planla-band" className="mx-auto mt-12 max-w-[1400px] px-4 sm:px-6 lg:px-10">
      <div className="relative overflow-hidden rounded-[32px] bg-plum text-white">
        <span aria-hidden className="absolute -top-24 -left-20 size-80 rounded-full bg-brand/35 blur-3xl" />
        <span aria-hidden className="absolute -right-16 -bottom-28 size-96 rounded-full bg-[#FF5FA3]/25 blur-3xl" />
        <div className="relative grid grid-cols-1 gap-10 p-7 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:p-14">
          <div>
            <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-[#FF5FA3] uppercase">
              <span className="h-px w-8 bg-[#FF5FA3]/60" /> Ücretsiz düğün planlayıcı
            </p>
            <h2 id="dugun-planla-band" className="mt-3 font-display text-3xl leading-tight font-semibold sm:text-4xl lg:text-[44px]">
              Düğününü Planla,
              <span className="block text-[#FF5FA3]">30 saniyede hazır</span>
            </h2>
            <p className="mt-4 max-w-lg text-white/80">
              Tarihinizi, şehrinizi, misafir sayınızı ve bütçenizi girin. Ay ay yapılacaklarınızı, bütçenizin kalem kalem dağılımını ve şehrinizdeki doğrulanmış firmaları hemen görün. Üyelik gerekmez.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm">
              {["5 kısa soru", "Ay ay yol haritası", "Bütçe dağılımı", "Şehrinize özel"].map((t) => (
                <li key={t} className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5">
                  <Icon name="Check" className="size-3.5 text-[#FF5FA3]" /> {t}
                </li>
              ))}
            </ul>
            <Link href="/dugun-planla" className="mt-8 inline-flex h-14 items-center gap-2.5 rounded-full bg-brand px-8 text-base font-semibold text-white shadow-[0_14px_30px_-12px_rgb(220_0_82/0.9)] hover:bg-brand-600">
              <Icon name="Sparkles" className="size-5" /> Düğününü Planla <Icon name="ArrowRight" className="size-5" />
            </Link>
          </div>

          <div aria-hidden className="relative">
            <div className="rotate-[-1.5deg] rounded-3xl bg-white p-5 pb-6 text-ink sm:pb-16 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] sm:p-6">
              <div className="flex items-center justify-between">
                <p className="font-display text-lg font-semibold text-plum">Düğün yol haritanız</p>
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand">Önizleme</span>
              </div>
              <ul className="mt-4 space-y-2.5">
                {PLAN_PREVIEW.map((p, i) => (
                  <li key={p.title} className="flex items-center gap-3 rounded-2xl border border-line p-3">
                    <span className={i === 0 ? "brand-gradient grid size-9 place-items-center rounded-xl text-white" : "grid size-9 place-items-center rounded-xl bg-powder-50 text-brand"}>
                      <Icon name={p.icon} className="size-4.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">{p.title}</span>
                      <span className="block text-xs text-muted">{p.when}</span>
                    </span>
                    <span className="size-5 rounded-full border-2 border-brand/40" />
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm font-semibold">Bütçe dağılımı</p>
              <div className="mt-2 flex h-3 overflow-hidden rounded-full">
                {DEFAULT_BUDGET_SPLIT.map((x, i) => (
                  <span key={x.key} style={{ width: `${x.pct}%`, background: PREVIEW_COLORS[i % PREVIEW_COLORS.length] }} />
                ))}
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted">
                {DEFAULT_BUDGET_SPLIT.slice(0, 6).map((x, i) => (
                  <li key={x.key} className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full" style={{ background: PREVIEW_COLORS[i] }} />
                    <span className="flex-1 truncate">{x.name}</span>
                    <span className="tabular-nums">%{x.pct}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="absolute -bottom-6 left-6 hidden rotate-[2deg] items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink shadow-[0_20px_40px_-20px_rgb(0_0_0/0.5)] sm:flex">
              <span className="grid size-9 place-items-center rounded-xl bg-green-50 text-success">
                <Icon name="MapPin" className="size-4.5" />
              </span>
              <span className="text-sm">
                <span className="block font-semibold">Şehrinizdeki firmalar</span>
                <span className="block text-xs text-muted">Yalnızca doğrulanmış işletmeler</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
