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
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm">
                <thead className="bg-ivory text-left">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Misafir</th>
                    {events.map((e) => <th key={e.id} className="px-3 py-3 text-center font-semibold">{e.title}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {guests.map((g) => (
                    <tr key={g.id}>
                      <td className="px-4 py-2.5"><p className="font-medium text-ink">{g.fullName}</p><p className="text-xs text-muted">{[g.groupName, `${g.partySize} kişi`].filter(Boolean).join(" · ")}</p></td>
                      {events.map((e) => {
                        const r = idx.get(`${g.id}:${e.id}`);
                        return (
                          <td key={e.id} className="px-3 py-2.5 text-center">
                            <label className="inline-flex flex-col items-center gap-0.5">
                              <input type="checkbox" name={`inv:${g.id}:${e.id}`} defaultChecked={isInvited(e, r)} disabled={!canEdit} className="size-4 accent-brand" aria-label={`${g.fullName} – ${e.title}`} />
                              {r && r.status !== "pending" && <span className="text-[11px] text-muted">{RSVP_LABEL[r.status as RsvpStatus]}</span>}
                            </label>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {canEdit && <div className="flex items-center gap-3 border-t border-line p-4"><SubmitButton>Davetleri kaydet</SubmitButton><FormAlert /></div>}
          </ActionForm>
        </Card>
      )}
    </div>
  );
}
