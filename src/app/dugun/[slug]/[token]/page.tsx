import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Icon } from "@/components/ui/icon";
import { RsvpForm } from "@/components/wedding/rsvp-form";
import { CardDownloadButton } from "@/components/wedding/card-download-button";
import { InvitationCardSvg } from "@/components/wedding/invitation-card";
import { cardLayout, parseCardDesign } from "@/lib/invitation-card";
import { WeddingSiteView } from "@/components/wedding/site-view";
import { formatDate, todayISO } from "@/lib/dates";
import { RSVP_LABEL, rsvpClosed, type RsvpStatus } from "@/lib/wedding-site";
import { loadGuestInvite, markInviteViewed } from "@/server/queries/wedding-site";
import { approvedGuestbook, eventsForGuest, tableNameForGuest } from "@/server/queries/wedding-extras";
import { EventsSection, GiftSection, GuestbookList, eventWhen } from "@/components/wedding/extras";
import { GuestbookForm } from "@/components/wedding/guestbook-form";

type Props = { params: Promise<{ slug: string; token: string }> };

/** Bağlantı önizleme botları (WhatsApp, Telegram vb.) "açıldı" sayılmaz. */
const BOT_UA = /whatsapp|facebookexternalhit|telegrambot|twitterbot|slackbot|discordbot|linkedinbot|skypeuripreview|bot|crawler|spider|preview/i;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, token } = await params;
  const row = await loadGuestInvite(slug, token);
  // Misafirin adı başlıkta yer almaz (bağlantı önizlemelerinde görünmesin)
  return { title: row ? row.invitation.title : "Davetiye", robots: { index: false, follow: false }, referrer: "no-referrer" };
}

export default async function GuestInvitePage({ params }: Props) {
  const { slug, token } = await params;
  const row = await loadGuestInvite(slug, token);
  if (!row) notFound();
  const { guest, invitation } = row;
  const [project] = await db
    .select({ weddingDate: s.weddingProjects.weddingDate, weddingTime: s.weddingProjects.weddingTime, cityName: s.cities.name, districtName: s.districts.name })
    .from(s.weddingProjects)
    .leftJoin(s.cities, eq(s.cities.id, s.weddingProjects.cityId))
    .leftJoin(s.districts, eq(s.districts.id, s.weddingProjects.districtId))
    .where(eq(s.weddingProjects.id, guest.projectId));
  const ua = (await headers()).get("user-agent") ?? "";
  if (!guest.inviteViewedAt && !BOT_UA.test(ua)) await markInviteViewed(guest.id);
  const closed = rsvpClosed(invitation.rsvpDeadline, todayISO());
  const [events, entries, tableName] = await Promise.all([
    eventsForGuest(guest.projectId, guest.id),
    invitation.guestbookEnabled ? approvedGuestbook(invitation.id) : Promise.resolve([]),
    invitation.showTableToGuests ? tableNameForGuest(guest.id) : Promise.resolve(null),
  ]);
  const card = parseCardDesign(invitation.card);
  // Kişiye özel bağlantıda karekod gösterilmez (misafir zaten sayfada)
  const cardView = card?.attach ? cardLayout({ ...card, qr: false }, { guestName: guest.fullName }) : null;

  return (
    <WeddingSiteView
      site={invitation}
      weddingDate={project.weddingDate}
      weddingTime={project.weddingTime}
      place={[project.districtName, project.cityName].filter(Boolean).join(", ") || null}
      showDetails
      greeting={`Sevgili ${guest.fullName},`}
      banner={
        cardView && card ? (
          <div className="mx-auto max-w-md px-5 pt-8 text-center">
            <InvitationCardSvg layout={cardView} className="w-full rounded-2xl shadow-soft" title={`${invitation.title} davetiyesi`} />
            <p className="mt-3"><CardDownloadButton layout={cardView} names={{ name1: card.name1, name2: card.name2 }} /></p>
          </div>
        ) : undefined
      }
    >
      <EventsSection events={events.map((e) => e.event)} theme={invitation.theme} />
      {tableName && guest.rsvpStatus !== "no" && (
        <section className="rounded-3xl border border-brand/20 bg-brand-50 p-5 text-center">
          <p className="text-sm text-muted">Masanız</p>
          <p className="font-serif text-3xl font-semibold text-plum">{tableName}</p>
        </section>
      )}
      <section id="lcv" className="rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-2xl font-semibold text-plum">Katılım yanıtı</h2>
          {guest.rsvpStatus !== "pending" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-success">
              <Icon name="CheckCircle2" className="size-3.5" />Son yanıtınız: {RSVP_LABEL[guest.rsvpStatus as RsvpStatus]}
            </span>
          )}
        </div>
        {invitation.rsvpDeadline && !closed && <p className="mt-1 text-sm text-muted">Lütfen {formatDate(invitation.rsvpDeadline)} tarihine kadar yanıtlayın.</p>}
        <div className="mt-5">
          <RsvpForm
            slug={slug}
            token={token}
            partySize={guest.partySize}
            closed={closed}
            current={{ status: guest.rsvpStatus, attending: guest.attendingCount, meal: guest.mealPreference, message: guest.rsvpMessage }}
            events={events.map(({ event, rsvp }) => ({ id: event.id, title: event.title, when: eventWhen(event), status: rsvp?.status ?? null }))}
          />
        </div>
      </section>
      {invitation.photoUploadEnabled && (
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-white p-6 shadow-soft">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-plum">Fotoğraf paylaş</h2>
            <p className="text-sm text-muted">Düğünde çektiğiniz fotoğrafları çiftle paylaşın, misafir galerisine göz atın.</p>
          </div>
          <a href={`/dugun/${slug}/fotograf?t=${token}`} className="inline-flex h-10 items-center gap-2 rounded-full brand-gradient px-5 text-sm font-semibold text-white"><Icon name="Camera" className="size-4" />Fotoğraf yükle</a>
        </section>
      )}
      {invitation.giftEnabled && <GiftSection message={invitation.giftMessage} iban={invitation.giftIban} accountName={invitation.giftAccountName} theme={invitation.theme} />}
      {invitation.guestbookEnabled && (
        <section className="rounded-3xl border border-line bg-white p-6 shadow-soft sm:p-8">
          <h2 className="font-serif text-2xl font-semibold text-plum">Anı defteri</h2>
          <p className="mt-1 text-sm text-muted">Çifte bir dilek bırakın. Mesajınız çift onayladıktan sonra anı defterinde görünür.</p>
          <GuestbookForm slug={slug} token={token} defaultName={guest.fullName} />
          <GuestbookList entries={entries} theme={invitation.theme} />
        </section>
      )}
      {project.weddingDate && (
        <p className="text-center text-sm">
          <a href={`/dugun/${slug}/${token}/takvim.ics`} className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"><Icon name="CalendarPlus" className="size-4" />Takvimime ekle</a>
        </p>
      )}
    </WeddingSiteView>
  );
}
