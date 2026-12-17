import type { ReactNode } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { LogoMark } from "@/components/ui/logo";
import { formatDate, todayISO } from "@/lib/dates";
import { daysUntil, themeOf } from "@/lib/wedding-site";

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

/**
 * Düğün sitesi görünümü. showDetails=false iken tarih/saat/mekân gösterilmez
 * (çift genel sayfada gizlemeyi seçtiyse; kişiye özel bağlantıda her zaman gösterilir).
 */
export function WeddingSiteView({
  site,
  weddingDate,
  weddingTime,
  place,
  showDetails,
  greeting,
  banner,
  children,
}: {
  site: SiteData;
  weddingDate: string | null;
  weddingTime: string | null;
  place: string | null;
  showDetails: boolean;
  greeting?: string;
  banner?: ReactNode;
  children?: ReactNode;
}) {
  const t = themeOf(site.theme);
  const days = showDetails ? daysUntil(weddingDate, todayISO()) : null;
  return (
    <div className={`min-h-screen ${t.bg} text-ink`}>
      {banner}
      <header className="mx-auto max-w-3xl px-5 pt-14 pb-10 text-center">
        <p className={`text-xs font-semibold tracking-[0.3em] uppercase ${t.accent}`}>Düğünümüze davetlisiniz</p>
        <h1 className={`mt-4 ${t.font} text-4xl font-semibold text-plum sm:text-6xl`}>{site.title}</h1>
        {greeting && <p className="mt-6 text-lg">{greeting}</p>}
        {site.message && <p className="mx-auto mt-4 max-w-xl whitespace-pre-line text-ink/80">{site.message}</p>}
        {showDetails && weddingDate && (
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-full border border-line bg-white/70 px-6 py-3 text-sm">
            <span className="flex items-center gap-2"><Icon name="CalendarHeart" className={`size-4 ${t.accent}`} />{formatDate(weddingDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</span>
            {weddingTime && <span className="flex items-center gap-2"><Icon name="Clock" className={`size-4 ${t.accent}`} />{weddingTime}</span>}
          </div>
        )}
        {days !== null && days > 0 && <p className="mt-3 text-sm text-muted">Büyük güne {days} gün kaldı</p>}
        {days === 0 && <p className={`mt-3 text-sm font-semibold ${t.accent}`}>Büyük gün bugün!</p>}
      </header>

      <main className="mx-auto max-w-3xl space-y-6 px-5 pb-16">
        {showDetails && (site.venueName || site.venueAddress || place) && (
          <section className={`rounded-3xl ${t.band} p-6 sm:p-8`}>
            <h2 className={`${t.font} text-2xl font-semibold text-plum`}>Nerede?</h2>
            {site.venueName && <p className="mt-3 text-lg font-medium">{site.venueName}</p>}
            {site.venueAddress && <p className="mt-1 text-ink/75">{site.venueAddress}</p>}
            {!site.venueAddress && place && <p className="mt-1 text-ink/75">{place}</p>}
            {site.mapUrl && (
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer nofollow" className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand shadow-soft hover:bg-powder-50">
                <Icon name="MapPin" className="size-4" />Yol tarifi al
              </a>
            )}
          </section>
        )}

        {site.programme.length > 0 && (
          <section className="rounded-3xl border border-line bg-white p-6 sm:p-8">
            <h2 className={`${t.font} text-2xl font-semibold text-plum`}>Gün akışı</h2>
            <ol className="mt-4 space-y-3">
              {site.programme.map((p, i) => (
                <li key={i} className="flex gap-4">
                  <span className={`w-14 shrink-0 font-semibold ${t.accent}`}>{p.time}</span>
                  <span>{p.label}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {site.story && (
          <section className="rounded-3xl border border-line bg-white p-6 sm:p-8">
            <h2 className={`${t.font} text-2xl font-semibold text-plum`}>Hikâyemiz</h2>
            <p className="mt-3 whitespace-pre-line text-ink/80">{site.story}</p>
          </section>
        )}

        {children}
      </main>

      <footer className="border-t border-line/70 py-6 text-center text-xs text-muted">
        <Link href="/" className="inline-flex items-center gap-1.5 opacity-80 hover:opacity-100"><LogoMark className="size-4" />Bu davetiye <span className="font-semibold text-brand">DüğünOS</span> ile hazırlandı</Link>
      </footer>
    </div>
  );
}
