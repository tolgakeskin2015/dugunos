import Link from "next/link";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { RSVP_LABEL, type RsvpStatus } from "@/lib/wedding-site";
import { isInvited } from "@/lib/wedding-events";
import { saveEventInvites } from "@/server/actions/wedding-extras";
import { requireCouple } from "@/server/authz";
import { listGuestsForProject } from "@/server/queries/wedding-site";
import { listEventRows, listEvents } from "@/server/queries/wedding-extras";

export const metadata = { title: "Etkinlik Davetleri" };

/** Misafir × etkinlik davet matrisi (ör. kınaya yalnızca yakın aile). */
export default async function EventInvitesPage() {
  const base = await requireCouple("guests");
  const projectId = base.projectId!;
  const canEdit = base.role === "partner" || base.canEdit;
  const [events, guests, rows] = await Promise.all([listEvents(projectId), listGuestsForProject(projectId), listEventRows(projectId)]);
  const idx = new Map(rows.map((r) => [`${r.guestId}:${r.eventId}`, r]));
  const cells = guests.flatMap((g) => events.map((e) => `${g.id}:${e.id}`)).join(",");

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <Link href="/panel/misafirler" className="inline-flex items-center gap-1 text-sm text-muted hover:text-brand"><Icon name="ChevronLeft" className="size-4" />Misafir listesi</Link>
        <h1 className="mt-1 font-display text-3xl font-semibold text-plum">Etkinlik Davetleri</h1>
        <p className="mt-1 text-sm text-muted">Hangi misafirin hangi etkinliğe davetli olduğunu işaretleyin. Misafirler davetiyelerinde yalnızca davetli oldukları etkinlikleri görür.</p>
      </div>
      {events.length === 0 || guests.length === 0 ? (
        <Card><EmptyState icon="CalendarHeart" title={events.length ? "Henüz misafir yok" : "Henüz etkinlik yok"} text={events.length ? "Önce misafir listenizi oluşturun." : "Düğün Sitesi sayfasından söz, nişan, kına, nikâh veya düğün etkinliklerinizi ekleyin."} action={<Link href={events.length ? "/panel/misafirler" : "/panel/dugun-sitesi"} className="text-sm font-semibold text-brand hover:underline">{events.length ? "Misafir ekle" : "Etkinlik ekle"}</Link>} /></Card>
      ) : (
        <Card className="p-0">
          <ActionForm action={saveEventInvites}>
            <input type="hidden" name="cells" value={cells} />
            {/* Telefonda her misafir bir satır, etkinlikler altında; geniş ekranda sütunlar hizalı */}
            <ul className="divide-y divide-line">
              {guests.map((g) => (
                <li key={g.id} className="px-4 py-3 md:flex md:items-center md:gap-4">
                  <div className="md:w-56 md:shrink-0">
                    <p className="font-medium text-ink">{g.fullName}</p>
                    <p className="text-xs text-muted">{[g.groupName, `${g.partySize} kişi`].filter(Boolean).join(" · ")}</p>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2 md:mt-0">
                    {events.map((e) => {
                      const r = idx.get(`${g.id}:${e.id}`);
                      return (
                        <label key={e.id} className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm has-checked:border-brand has-checked:bg-brand-50">
                          <input type="checkbox" name={`inv:${g.id}:${e.id}`} defaultChecked={isInvited(e, r)} disabled={!canEdit} className="size-4 accent-brand" />
                          <span>{e.title}{r && r.status !== "pending" && <span className="ml-1 text-xs text-muted">({RSVP_LABEL[r.status as RsvpStatus]})</span>}</span>
                        </label>
                      );
                    })}
                  </div>
                </li>
              ))}
            </ul>
            {canEdit && <div className="flex items-center gap-3 border-t border-line p-4"><SubmitButton>Davetleri kaydet</SubmitButton><FormAlert /></div>}
          </ActionForm>
        </Card>
      )}
    </div>
  );
}
