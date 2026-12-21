import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo";
import { CARD_FONT_CLASSES, CARD_FONT_FAMILY } from "@/components/wedding/card-fonts";
import { Countdown } from "@/components/wedding/countdown";
import { InvitationCardSvg } from "@/components/wedding/invitation-card";
import { PhotoGallery } from "@/components/wedding/photo-gallery";
import { siteCornerArt } from "@/lib/card-decor";
import { CARD_FONTS } from "@/lib/invitation-card";
import { formatDate, todayISO } from "@/lib/dates";
import { emptyContent, type SiteContent, type SitePhoto } from "@/lib/site-content";
import { WCARD, daysUntil, themeOf } from "@/lib/wedding-site";

export type SiteData = {
  title: string;
  message: string | null;
  story: string | null;
  venueName: string | null;
  venueAddress: string | null;
  mapUrl: string | null;
  theme: string;
  programme: { time: string; label: string }[];
  rsvpDeadline: string | null;
};

type T = ReturnType<typeof themeOf>;
/** El yazısı tipleri aynı puntoda daha küçük görünür */
const fontStyle = (t: T): CSSProperties => ({ fontFamily: CARD_FONT_FAMILY[t.font], fontWeight: CARD_FONTS[t.font].kind === "serif" ? 600 : 400 });
const isScript = (t: T) => CARD_FONTS[t.font].kind === "script";

/** Temanın köşe süslemesi (güller, okaliptüs, yıldızlar…) */
function Corner({ t, className }: { t: T; className: string }) {
  const ops = siteCornerArt(t.art, t.c.accent, t.c.bg);
  if (!ops.length) return null;
  return <span aria-hidden className={`pointer-events-none absolute ${className}`}><InvitationCardSvg bare layout={{ w: 440, h: 440, bg: t.c.bg, ops }} className="block w-full" /></span>;
}

export function SectionTitle({ theme, children, sub }: { theme: string; children: ReactNode; sub?: string }) {
  const t = themeOf(theme);
  return (
    <div className="mb-8 text-center">
      <h2 style={fontStyle(t)} className={`text-(--w-head) ${isScript(t) ? "text-5xl sm:text-6xl" : "text-3xl sm:text-4xl"}`}>{children}</h2>
      <span aria-hidden className="mx-auto mt-4 flex w-32 items-center gap-2 text-(--w-accent)"><span className="h-px flex-1 bg-current opacity-50" /><Icon name="Heart" className="size-3.5" /><span className="h-px flex-1 bg-current opacity-50" /></span>
      {sub && <p className="mx-auto mt-3 max-w-xl text-(--w-ink) opacity-80">{sub}</p>}
    </div>
  );
}

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0].toLocaleUpperCase("tr-TR")).join("");

/**
 * Düğün sitesi görünümü. showDetails=false iken tarih/saat/mekân gösterilmez
 * (çift genel sayfada gizlemeyi seçtiyse; kişiye özel bağlantıda her zaman gösterilir).
 * content: gizlilik ayarı uygulanmış içerik (visibleContent). photoBase: fotoğraf adreslerinin önü; sonuna kimlik ve photoQuery eklenir.
 */
export function WeddingSiteView({
  site,
  weddingDate,
  weddingTime,
  place,
  showDetails,
  greeting,
  banner,
  content = emptyContent(),
  photoBase = "",
  photoQuery = "",
  cta,
  children,
}: {
  site: SiteData;
  weddingDate: string | null;
  weddingTime: string | null;
  place: string | null;
  showDetails: boolean;
  greeting?: string;
  banner?: ReactNode;
  content?: SiteContent;
  photoBase?: string;
  photoQuery?: string;
  cta?: { href: string; label: string };
  children?: ReactNode;
}) {
  const t = themeOf(site.theme);
  const src = (id: string) => `${photoBase}${id}${photoQuery}`;
  const days = showDetails ? daysUntil(weddingDate, todayISO()) : null;
  const cover = content.cover;
  const hasPlace = showDetails && !!(site.venueName || site.venueAddress || place);
  const hasStory = !!site.story || content.memories.length > 0;
  const nav = [
    hasStory && { href: "#hikaye", label: "Hikâyemiz" },
    content.gallery.length > 0 && { href: "#galeri", label: "Galeri" },
    (hasPlace || site.programme.length > 0) && { href: "#dugun-gunu", label: "Düğün günü" },
    content.party.length > 0 && { href: "#ekibimiz", label: "Ailemiz" },
    content.info.length > 0 && { href: "#bilgiler", label: "Bilgiler" },
    content.quiz.length > 0 && { href: "#oyun", label: "Oyun" },
  ].filter((x): x is { href: string; label: string } => !!x);

  const heroText = (
    <>
      <p className={`text-xs font-semibold tracking-[0.3em] uppercase ${cover ? "text-white/90" : t.accent}`}>Düğünümüze davetlisiniz</p>
      <h1 style={fontStyle(t)} className={`mt-4 text-balance ${cover ? "text-white" : "text-(--w-head)"} ${isScript(t) ? "text-6xl sm:text-8xl" : "text-5xl sm:text-7xl"}`}>{site.title}</h1>
      {showDetails && weddingDate && (
        <p className={`mt-5 text-lg sm:text-xl ${cover ? "text-white" : "text-(--w-ink)"}`}>
          {formatDate(weddingDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          {weddingTime && <span> · {weddingTime}</span>}
        </p>
      )}
      {days !== null && days > 0 && <div className="mt-7"><Countdown target={`${weddingDate}T${weddingTime ?? "12:00"}:00+03:00`} now={Date.parse(`${todayISO()}T12:00:00+03:00`)} className={cover ? "text-white" : "text-(--w-head)"} /></div>}
      {days === 0 && <p className={`mt-6 text-lg font-semibold ${cover ? "text-white" : t.accent}`}>Büyük gün bugün!</p>}
    </>
  );

  return (
    <div className={`min-h-screen ${t.bg} text-(--w-ink)`} style={{ ...t.vars, colorScheme: t.dark ? "dark" : "light" } as CSSProperties}>
      <span aria-hidden className={`sr-only ${CARD_FONT_CLASSES}`} />
      {banner}
      {cover ? (
        <header className="relative flex min-h-[86svh] items-end justify-center overflow-hidden text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src(cover.id)} alt={site.title} width={cover.w} height={cover.h} fetchPriority="high" className="absolute inset-0 size-full object-cover" style={{ objectPosition: `50% ${content.coverY}%` }} />
          <span aria-hidden className="absolute inset-0 bg-linear-to-t from-black/75 via-black/30 to-black/10" />
          <div className="relative w-full max-w-4xl px-5 pt-40 pb-16 sm:pb-20">{heroText}</div>
        </header>
      ) : (
        <header className="relative flex min-h-[70svh] items-center justify-center overflow-hidden px-5 py-28 text-center">
          <Corner t={t} className="top-0 left-0 w-44 sm:w-80" />
          <Corner t={t} className="right-0 bottom-0 w-44 rotate-180 sm:w-80" />
          <div className="relative w-full max-w-4xl">{heroText}</div>
        </header>
      )}

      {(nav.length > 1 || cta) && (
        <nav aria-label="Sayfa bölümleri" className="sticky top-0 z-20 border-y border-(--w-line) bg-(--w-bg)/95 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center gap-1 overflow-x-auto px-3 py-2 sm:justify-center">
            {nav.map((n) => <a key={n.href} href={n.href} className="rounded-full px-3.5 py-2 text-sm font-medium whitespace-nowrap text-(--w-ink) hover:bg-(--w-band)">{n.label}</a>)}
            {cta && <a href={cta.href} style={{ background: t.c.accent, color: t.dark ? t.c.bg : "#FFFFFF" }} className="order-first mr-1 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap sm:order-none sm:mr-0 sm:ml-2">{cta.label}</a>}
          </div>
        </nav>
      )}

      {(greeting || site.message) && (
        <section className="mx-auto max-w-2xl px-5 pt-16 text-center">
          {greeting && <p style={fontStyle(t)} className={`text-(--w-head) ${isScript(t) ? "text-4xl" : "text-2xl"}`}>{greeting}</p>}
          {site.message && <p className="mt-5 text-lg leading-relaxed whitespace-pre-line">{site.message}</p>}
        </section>
      )}

      {hasStory && (
        <section id="hikaye" className="mx-auto max-w-5xl scroll-mt-16 px-5 pt-20">
          <SectionTitle theme={site.theme}>Hikâyemiz</SectionTitle>
          {site.story && <p className="mx-auto max-w-2xl text-center text-lg leading-relaxed whitespace-pre-line">{site.story}</p>}
          {content.memories.length > 0 && (
            <ol className="relative mt-12 space-y-12 before:absolute before:inset-y-2 before:left-3 before:w-px before:bg-(--w-accent) before:opacity-30 md:space-y-20 md:before:left-1/2">
              {content.memories.map((m, i) => (
                <li key={m.key} className="relative pl-10 md:grid md:grid-cols-2 md:items-center md:gap-20 md:pl-0">
                  <span aria-hidden className="absolute top-1.5 left-0 grid size-6 place-items-center rounded-full border border-(--w-accent) bg-(--w-bg) text-(--w-accent) md:top-1/2 md:left-1/2 md:size-9 md:-translate-1/2"><Icon name="Heart" className="size-3 md:size-4" /></span>
                  <MemoryPhoto photo={m.photo} alt={m.title} src={src} flip={i % 2 === 1} />
                  <div className={`${m.photo ? "mt-5 md:mt-0" : ""} ${i % 2 ? "md:col-start-1 md:row-start-1 md:text-right" : "md:col-start-2"}`}>
                    {m.date && <p className={`text-sm font-semibold tracking-wide ${t.accent}`}>{m.date}</p>}
                    {m.title && <h3 style={fontStyle(t)} className={`mt-1 text-(--w-head) ${isScript(t) ? "text-4xl" : "text-2xl"}`}>{m.title}</h3>}
                    {m.text && <p className="mt-3 leading-relaxed whitespace-pre-line">{m.text}</p>}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </section>
      )}

      {content.gallery.length > 0 && (
        <section id="galeri" className="mx-auto max-w-6xl scroll-mt-16 px-3 pt-24 sm:px-5">
          <SectionTitle theme={site.theme}>Fotoğraflarımız</SectionTitle>
          <PhotoGallery items={content.gallery.map((g) => ({ src: src(g.photo.id), thumb: src(g.photo.thumb), w: g.photo.w, h: g.photo.h, caption: g.caption }))} />
        </section>
      )}

      {(hasPlace || site.programme.length > 0) && (
        <section id="dugun-gunu" className={`mt-24 scroll-mt-12 ${t.band} px-5 py-20`}>
          <SectionTitle theme={site.theme}>Düğün günü</SectionTitle>
          <div className={`mx-auto grid max-w-5xl gap-6 ${hasPlace && site.programme.length > 0 ? "md:grid-cols-2" : "max-w-2xl"}`}>
            {hasPlace && (
              <div className={`${WCARD} flex flex-col items-center justify-center p-8 text-center`}>
                <Icon name="MapPin" className={`size-8 ${t.accent}`} />
                <h3 className="mt-4 text-sm font-semibold tracking-widest uppercase opacity-75">Nerede?</h3>
                {site.venueName && <p style={fontStyle(t)} className={`mt-2 text-(--w-head) ${isScript(t) ? "text-4xl" : "text-2xl"}`}>{site.venueName}</p>}
                {(site.venueAddress || place) && <p className="mt-2 max-w-sm opacity-85">{site.venueAddress || place}</p>}
                {site.mapUrl && (
                  <a href={site.mapUrl} target="_blank" rel="noopener noreferrer nofollow" className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-(--w-accent) px-5 text-sm font-semibold text-(--w-accent) hover:bg-(--w-band)">
                    <Icon name="Route" className="size-4" />Yol tarifi al
                  </a>
                )}
              </div>
            )}
            {site.programme.length > 0 && (
              <div className={`${WCARD} p-8`}>
                <h3 className="text-center text-sm font-semibold tracking-widest uppercase opacity-75">Gün akışı</h3>
                <ol className="mt-6 space-y-5">
                  {site.programme.map((p, i) => (
                    <li key={i} className="flex items-baseline gap-4 border-b border-dashed border-(--w-line) pb-4 last:border-0 last:pb-0">
                      <span className={`w-16 shrink-0 text-lg font-semibold tabular-nums ${t.accent}`}>{p.time}</span>
                      <span className="text-lg">{p.label}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>
      )}

      {content.party.length > 0 && (
        <section id="ekibimiz" className="mx-auto max-w-5xl scroll-mt-16 px-5 pt-20">
          <SectionTitle theme={site.theme} sub="Bu yolculukta hep yanımızda olanlar">Ailemiz ve ekibimiz</SectionTitle>
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-10">
            {content.party.map((p) => (
              <li key={p.key} className="w-36 text-center sm:w-44">
                {p.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={src(p.photo.thumb)} alt={p.name} loading="lazy" className="mx-auto size-32 rounded-full border-4 border-(--w-card) object-cover shadow-card sm:size-36" />
                ) : (
                  <span aria-hidden style={fontStyle(t)} className="mx-auto grid size-32 place-items-center rounded-full bg-(--w-band) text-4xl text-(--w-accent) sm:size-36">{initials(p.name)}</span>
                )}
                <p className="mt-4 font-semibold text-(--w-head)">{p.name}</p>
                {p.role && <p className={`text-sm ${t.accent}`}>{p.role}</p>}
                {p.note && <p className="mt-2 text-sm opacity-85">{p.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {content.info.length > 0 && (
        <section id="bilgiler" className="mx-auto max-w-3xl scroll-mt-16 px-5 pt-20">
          <SectionTitle theme={site.theme}>Bilmeniz gerekenler</SectionTitle>
          <div className={`${WCARD} divide-y divide-(--w-line) overflow-hidden`}>
            {content.info.map((x, i) => (
              <details key={x.key} open={i === 0} className="group px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-(--w-head)">{x.title}<Icon name="ChevronDown" className="size-5 shrink-0 text-(--w-accent) transition group-open:rotate-180" /></summary>
                <p className="pb-6 leading-relaxed whitespace-pre-line">{x.text}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {content.quiz.length > 0 && (
        <section id="oyun" className="mx-auto max-w-5xl scroll-mt-16 px-5 pt-20">
          <SectionTitle theme={site.theme} sub="Önce tahmin edin, sonra karta dokunup cevabı görün.">Bizi ne kadar tanıyorsunuz?</SectionTitle>
          <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.quiz.map((x) => (
              <details key={x.key} className={`group ${WCARD} p-6 text-center`}>
                <summary className="cursor-pointer list-none">
                  <span className="block font-semibold text-(--w-head)">{x.q}</span>
                  <span className={`mt-3 inline-flex items-center gap-1.5 text-sm font-semibold ${t.accent} group-open:hidden`}><Icon name="Eye" className="size-4" />Cevabı gör</span>
                </summary>
                <p style={fontStyle(t)} className={`mt-3 text-(--w-accent) ${isScript(t) ? "text-3xl" : "text-xl"}`}>{x.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {children && <div className="mx-auto max-w-3xl space-y-6 px-5 pt-20">{children}</div>}

      <footer className="relative mt-24 overflow-hidden border-t border-(--w-line) px-5 py-14 text-center">
        <p style={fontStyle(t)} className={`text-(--w-head) ${isScript(t) ? "text-4xl" : "text-2xl"}`}>{site.title}</p>
        {showDetails && weddingDate && <p className="mt-2 text-sm opacity-80">{formatDate(weddingDate)}</p>}
        <Link href="/" className="mt-8 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs text-muted"><LogoMark className="size-4" />Bu davetiye <span className="font-semibold text-brand">DüğünOS</span> ile hazırlandı</Link>
      </footer>
    </div>
  );
}

function MemoryPhoto({ photo, alt, src, flip }: { photo: SitePhoto | null; alt: string; src: (id: string) => string; flip: boolean }) {
  if (!photo) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src(photo.w > 700 ? photo.id : photo.thumb)} alt={alt} width={photo.w} height={photo.h} loading="lazy" decoding="async" className={`max-h-[520px] w-full rounded-3xl object-cover shadow-card ${flip ? "md:col-start-2" : "md:col-start-1 md:row-start-1"}`} />
  );
}
