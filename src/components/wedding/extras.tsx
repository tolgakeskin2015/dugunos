import { Icon } from "@/components/ui/icon";
import { CopyButton } from "@/components/wedding/copy-button";
import { formatDate } from "@/lib/dates";
import { formatIban } from "@/lib/wedding-events";
import { themeOf } from "@/lib/wedding-site";

type Ev = { id: string; title: string; eventDate: string | null; eventTime: string | null; venueName: string | null; venueAddress: string | null; mapUrl: string | null };

export const eventWhen = (e: Pick<Ev, "eventDate" | "eventTime">) =>
  [e.eventDate ? formatDate(e.eventDate, { weekday: "long", day: "numeric", month: "long" }) : null, e.eventTime].filter(Boolean).join(" · ") || null;

/** Söz, nişan, kına, nikâh, düğün… her etkinliğin tarihi ve yeri */
export function EventsSection({ events, theme }: { events: Ev[]; theme: string }) {
  if (!events.length) return null;
  const t = themeOf(theme);
  return (
    <section className={`rounded-3xl ${t.band} p-6 sm:p-8`}>
      <h2 className={`${t.font} text-2xl font-semibold text-plum`}>{events.length > 1 ? "Etkinliklerimiz" : "Etkinlik"}</h2>
      <ol className="mt-4 grid gap-3 sm:grid-cols-2">
        {events.map((e) => (
          <li key={e.id} className="rounded-2xl bg-white/80 p-4">
            <p className="font-semibold text-ink">{e.title}</p>
            {eventWhen(e) && <p className={`mt-1 flex items-center gap-1.5 text-sm ${t.accent}`}><Icon name="CalendarHeart" className="size-4" />{eventWhen(e)}</p>}
            {e.venueName && <p className="mt-2 text-sm font-medium">{e.venueName}</p>}
            {e.venueAddress && <p className="text-sm text-ink/70">{e.venueAddress}</p>}
            {e.mapUrl && (
              <a href={e.mapUrl} target="_blank" rel="noopener noreferrer nofollow" className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
                <Icon name="MapPin" className="size-4" />Yol tarifi
              </a>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function GuestbookList({ entries, theme }: { entries: { id: string; authorName: string; message: string; createdAt: Date }[]; theme: string }) {
  if (!entries.length) return null;
  const t = themeOf(theme);
  return (
    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
      {entries.map((e) => (
        <li key={e.id} className="rounded-2xl border border-line bg-white p-4">
          <p className="whitespace-pre-line text-ink/85">“{e.message}”</p>
          <p className={`mt-2 text-sm font-semibold ${t.accent}`}>{e.authorName}</p>
        </li>
      ))}
    </ul>
  );
}

/** Hediye bölümü: yalnızca kişiye özel bağlantıda gösterilir; ödeme DüğünOS üzerinden alınmaz. */
export function GiftSection({ message, iban, accountName, theme }: { message: string | null; iban: string | null; accountName: string | null; theme: string }) {
  if (!message && !iban) return null;
  const t = themeOf(theme);
  return (
    <section className="rounded-3xl border border-line bg-white p-6 sm:p-8">
      <h2 className={`flex items-center gap-2 ${t.font} text-2xl font-semibold text-plum`}><Icon name="Gift" className={`size-6 ${t.accent}`} />Hediye</h2>
      {message && <p className="mt-3 whitespace-pre-line text-ink/80">{message}</p>}
      {iban && (
        <div className="mt-4 rounded-2xl bg-ivory p-4">
          {accountName && <p className="text-sm text-muted">Hesap sahibi: <span className="font-semibold text-ink">{accountName}</span></p>}
          <p className="mt-1 flex flex-wrap items-center gap-1 font-mono text-base tracking-wide text-ink">
            {formatIban(iban)} <CopyButton value={iban} label="IBAN'ı kopyala" />
          </p>
        </div>
      )}
      <p className="mt-3 text-xs text-muted">Gönderim doğrudan çiftin banka hesabına yapılır; DüğünOS ödeme almaz ve aracılık etmez.</p>
    </section>
  );
}
