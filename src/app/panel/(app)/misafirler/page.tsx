import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { guests } from "@/db/schema";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { addGuest, deleteGuest, setGuestRsvp } from "@/server/actions/couple";
import { requireCouple } from "@/server/authz";
import { getProject } from "@/server/queries/couple";

export const metadata = { title: "Misafir Listesi" };
const RSVP = { pending: "Yanıt bekleniyor", yes: "Katılacak", no: "Katılmayacak", maybe: "Belki" } as const;

export default async function GuestsPage() {
  const base = await requireCouple("guests");
  const ctx = { ...base, projectId: base.projectId! };
  const [list, { project }] = await Promise.all([db.select().from(guests).where(eq(guests.projectId, ctx.projectId)).orderBy(asc(guests.fullName)), getProject(ctx)]);
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const total = list.reduce((s, g) => s + g.partySize, 0);
  const yes = list.filter((g) => g.rsvpStatus === "yes").reduce((s, g) => s + g.partySize, 0);
  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <h1 className="font-serif text-3xl font-semibold text-plum">Misafir Listesi</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Toplam kişi", total, "Users"],
          ["Katılacak", yes, "CheckCircle2"],
          ["Hedef misafir", project.guestCount ?? "—", "Target"],
        ].map(([l, v, i]) => (
          <Card key={l as string} className="flex items-center gap-4 p-5">
            <Icon name={i as string} className="size-8 text-brand" />
            <div>
              <p className="text-sm text-muted">{l}</p>
              <p className="text-2xl font-bold text-ink">{v}</p>
            </div>
          </Card>
        ))}
      </div>
      {canEdit && (
        <Card className="p-5">
          <ActionForm action={addGuest} resetOnSuccess className="grid gap-3 sm:grid-cols-6 sm:items-end">
            <Field label="Ad soyad" name="fullName" className="sm:col-span-2"><Input name="fullName" required /></Field>
            <Field label="Taraf" name="side">
              <Select name="side" defaultValue="ortak"><option value="gelin">Gelin</option><option value="damat">Damat</option><option value="ortak">Ortak</option></Select>
            </Field>
            <Field label="Grup" name="groupName"><Input name="groupName" placeholder="Aile, iş…" /></Field>
            <Field label="Kişi" name="partySize"><Input name="partySize" type="number" min={1} defaultValue={1} /></Field>
            <SubmitButton>Ekle</SubmitButton>
            <div className="sm:col-span-6"><FormAlert /></div>
          </ActionForm>
          <p className="mt-3 text-xs text-muted">Misafir bilgileri yalnızca düğün planınız için kullanılır; reklam veya başka amaçlarla paylaşılmaz.</p>
        </Card>
      )}
      <Card>
        <CardHeader title={`Misafirler (${list.length})`} icon="Users" />
        {list.length === 0 ? (
          <EmptyState icon="UserPlus" title="Misafir listeniz boş" text="Misafirlerinizi ekleyin; katılım durumlarını buradan takip edin. Dijital davetiye ve LCV Faz 3'te eklenecek." />
        ) : (
          <div className="overflow-x-auto px-5 pb-4">
            <table className="w-full min-w-[640px] text-sm">
              <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Ad soyad</th><th className="font-medium">Taraf</th><th className="font-medium">Grup</th><th className="font-medium">Kişi</th><th className="font-medium">Katılım</th><th /></tr></thead>
              <tbody>
                {list.map((g) => (
                  <tr key={g.id} className="border-b border-line/60">
                    <td className="py-2.5 font-medium">{g.fullName}</td>
                    <td className="capitalize">{g.side ?? "—"}</td>
                    <td>{g.groupName ?? "—"}</td>
                    <td>{g.partySize}</td>
                    <td>
                      {canEdit ? (
                        <form action={setGuestRsvp} className="flex gap-1">
                          <input type="hidden" name="id" value={g.id} />
                          {(Object.keys(RSVP) as (keyof typeof RSVP)[]).map((k) => (
                            <button key={k} name="rsvp" value={k} className={`rounded-full px-2.5 py-1 text-xs font-semibold ${g.rsvpStatus === k ? "brand-gradient text-white" : "bg-stone-100 text-stone-600 hover:bg-powder-50"}`}>
                              {RSVP[k]}
                            </button>
                          ))}
                        </form>
                      ) : (
                        RSVP[g.rsvpStatus as keyof typeof RSVP]
                      )}
                    </td>
                    <td className="text-right">
                      {canEdit && (
                        <form action={deleteGuest}><input type="hidden" name="id" value={g.id} /><button aria-label="Misafiri sil" className="grid size-8 place-items-center rounded-full text-muted hover:bg-red-50 hover:text-red-700"><Icon name="Trash2" className="size-4" /></button></form>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
