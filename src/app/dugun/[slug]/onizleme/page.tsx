import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { WeddingSiteView } from "@/components/wedding/site-view";
import { RsvpForm } from "@/components/wedding/rsvp-form";
import { requireCouple } from "@/server/authz";
import { listEvents } from "@/server/queries/wedding-extras";
import { CardBanner } from "@/components/wedding/card-banner";
import { getSiteContent } from "@/server/queries/site-content";
import { visibleContent } from "@/lib/site-content";
import { WCARD, themeOf } from "@/lib/wedding-site";
import { EventsSection, GiftSection, eventWhen } from "@/components/wedding/extras";

export const metadata = { title: "Davetiye önizleme", robots: { index: false, follow: false } };

/** Çiftin kendi sayfasını (taslak dahil) misafirin göreceği haliyle görmesi. Yanıt formu devre dışıdır. */
export default async function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ctx = await requireCouple("guests");
  const [row] = await db
    .select({ invitation: s.invitations, weddingDate: s.weddingProjects.weddingDate, weddingTime: s.weddingProjects.weddingTime, cityName: s.cities.name, districtName: s.districts.name })
    .from(s.invitations)
    .innerJoin(s.weddingProjects, eq(s.weddingProjects.id, s.invitations.projectId))
    .leftJoin(s.cities, eq(s.cities.id, s.weddingProjects.cityId))
    .leftJoin(s.districts, eq(s.districts.id, s.weddingProjects.districtId))
    .where(eq(s.invitations.slug, slug));
  if (!row || row.invitation.projectId !== ctx.projectId) notFound();
  const [events, { content }] = await Promise.all([listEvents(row.invitation.projectId), getSiteContent(row.invitation.projectId)]);
  const inv = row.invitation;
  return (
    <WeddingSiteView
      site={row.invitation}
      weddingDate={row.weddingDate}
      weddingTime={row.weddingTime}
      place={[row.districtName, row.cityName].filter(Boolean).join(", ") || null}
      showDetails
      greeting="Sevgili Misafir Adı,"
      banner={
        <>
          <div className="bg-plum px-4 py-2 text-center text-sm text-white">Önizleme: misafirleriniz sayfayı kişiye özel bağlantıyla bu şekilde görür. {row.invitation.isPublic ? "" : "Sayfa henüz yayında değil."}</div>
          <CardBanner invitation={inv} guestName="Misafir Adı" photoSrc={(id) => `/panel/gorsel/${id}`} />
        </>
      }
      content={visibleContent(content, "misafir")}
      photoBase="/panel/gorsel/"
      cta={{ href: "#lcv", label: "Yanıt ver" }}
    >
      <EventsSection events={events} theme={inv.theme} />
      <section id="lcv" className={`pointer-events-none scroll-mt-16 ${WCARD} p-6 text-(--w-ink) opacity-70 sm:p-8`} style={themeOf(inv.theme).paper} inert>
        <h2 className="font-serif text-2xl font-semibold text-(--w-head)">Katılım yanıtı</h2>
        <div className="mt-5"><RsvpForm slug={slug} token="onizleme" partySize={2} closed={false} current={{ status: "pending", attending: null, meal: null, message: null }} events={events.map((e) => ({ id: e.id, title: e.title, when: eventWhen(e), status: null }))} /></div>
      </section>
      {inv.giftEnabled && <GiftSection message={inv.giftMessage} iban={inv.giftIban} accountName={inv.giftAccountName} theme={inv.theme} />}
    </WeddingSiteView>
  );
}
