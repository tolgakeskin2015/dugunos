import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WeddingSiteView } from "@/components/wedding/site-view";
import { AccessCodeForm } from "@/components/wedding/access-code-form";
import { getPublicWeddingSite, hasSiteAccess } from "@/server/queries/wedding-site";
import { approvedGuestbook, publicEvents } from "@/server/queries/wedding-extras";
import { EventsSection, GuestbookList } from "@/components/wedding/extras";
import { getSiteContent } from "@/server/queries/site-content";
import { visibleContent } from "@/lib/site-content";
import { SectionTitle } from "@/components/wedding/site-view";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const row = await getPublicWeddingSite(slug);
  return { title: row ? row.invitation.title : "Davetiye", robots: { index: false, follow: false }, referrer: "no-referrer" };
}

export default async function WeddingSitePublic({ params }: Props) {
  const { slug } = await params;
  const row = await getPublicWeddingSite(slug);
  if (!row) notFound();
  const { invitation } = row;
  if (!(await hasSiteAccess(invitation))) {
    return (
      <div className="grid min-h-screen place-items-center bg-ivory px-5">
        <div className="w-full max-w-sm rounded-3xl border border-line bg-white p-8 text-center shadow-soft">
          <h1 className="font-serif text-2xl font-semibold text-plum">{invitation.title}</h1>
          <p className="mt-2 text-sm text-muted">Bu sayfa çift tarafından korunuyor. Davetiyede paylaşılan erişim kodunu girin.</p>
          <AccessCodeForm slug={slug} />
        </div>
      </div>
    );
  }
  const [events, entries, { content }] = await Promise.all([
    invitation.showDetailsPublicly ? publicEvents(invitation.projectId) : Promise.resolve([]),
    invitation.guestbookEnabled ? approvedGuestbook(invitation.id) : Promise.resolve([]),
    getSiteContent(invitation.projectId),
  ]);
  return (
    <WeddingSiteView
      site={invitation}
      weddingDate={row.weddingDate}
      weddingTime={row.weddingTime}
      place={[row.districtName, row.cityName].filter(Boolean).join(", ") || null}
      showDetails={invitation.showDetailsPublicly}
      content={visibleContent(content, "genel")}
      photoBase={`/dugun/${slug}/gorsel/`}
    >
      <EventsSection events={events} theme={invitation.theme} />
      {entries.length > 0 && (
        <section>
          <SectionTitle theme={invitation.theme}>Anı defteri</SectionTitle>
          <GuestbookList entries={entries} theme={invitation.theme} />
        </section>
      )}
      <section className="rounded-3xl border border-dashed border-(--w-line) bg-(--w-card) p-6 text-center text-sm">
        Katılım yanıtınızı (LCV) size gönderilen kişisel davetiye bağlantısından verebilirsiniz.
      </section>
    </WeddingSiteView>
  );
}
