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
          />
        </div>
      </section>
      {project.weddingDate && (
        <p className="text-center text-sm">
          <a href={`/dugun/${slug}/${token}/takvim.ics`} className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"><Icon name="CalendarPlus" className="size-4" />Takvimime ekle</a>
        </p>
      )}
    </WeddingSiteView>
  );
}
