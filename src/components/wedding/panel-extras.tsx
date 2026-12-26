import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { eventWhen } from "@/components/wedding/extras";
import { formatDate } from "@/lib/dates";
import { EVENT_KINDS, eventHeadcounts, formatIban } from "@/lib/wedding-events";
import { addWeddingEvent, deleteWeddingEvent, moderateGuestbook, saveGuestExperience } from "@/server/actions/wedding-extras";
import type * as s from "@/db/schema";

type Event = typeof s.weddingEvents.$inferSelect;
type Invitation = typeof s.invitations.$inferSelect;
type Entry = typeof s.guestbookEntries.$inferSelect;

export function EventsCard({
  events,
  guests,
  rows,
  canEdit,
}: {
  events: Event[];
  guests: { id: string; partySize: number }[];
  rows: { guestId: string; eventId: string; invited: boolean; status: string; attendingCount: number | null }[];
  canEdit: boolean;
}) {
  const counts = eventHeadcounts(events, guests, rows);
  return (
    <Card>
      <CardHeader title="Etkinlikler: söz, nişan, kına, nikâh, düğün" icon="CalendarHeart" />
      <div className="space-y-4 px-5 pb-5">
        <p className="text-sm text-muted">Her etkinliği ayrı ekleyin; misafirler davetli oldukları her biri için ayrı yanıt verir. Etkinlik eklemezseniz davetiye tek bir düğün için çalışır.</p>
        {events.length > 0 && (
          <div className="overflow-x-auto">
            <table className="card-table w-full min-w-[560px] text-sm">
              <thead className="text-left text-xs text-muted">
                <tr><th className="py-2">Etkinlik</th><th>Zaman</th><th>Davetli</th><th>Gelecek kişi</th><th>Yanıt bekleyen</th><th /></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {events.map((e) => {
                  const c = counts.get(e.id)!;
                  return (
                    <tr key={e.id}>
                      <td className="py-2.5">
                        <p className="font-medium text-ink">{e.title}</p>
                        <p className="text-xs text-muted">{e.allGuests ? "Tüm misafirler" : "Seçili misafirler"}{e.venueName ? ` · ${e.venueName}` : ""}</p>
                      </td>
                      <td data-label="Zaman" className="text-muted">{eventWhen(e) ?? "—"}</td>
                      <td data-label="Davetli">{c.invitedHouseholds} hane / {c.invitedPeople} kişi</td>
                      <td data-label="Gelecek kişi" className="font-semibold text-success">{c.yesPeople}</td>
                      <td data-label="Yanıt bekleyen">{c.pendingHouseholds}</td>
                      <td className="text-right">
                        {canEdit && (
                          <form action={deleteWeddingEvent}>
                            <input type="hidden" name="id" value={e.id} />
                            <button className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700" aria-label={`${e.title} etkinliğini sil`}><Icon name="Trash2" className="size-4" /></button>
                          </form>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <Link href="/panel/misafirler/etkinlikler" className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">Kim hangi etkinliğe davetli? Düzenle <Icon name="ArrowRight" className="size-4" /></Link>
          </div>
        )}
        {canEdit && (
          <details className="rounded-xl border border-line bg-ivory p-4" open={events.length === 0}>
            <summary className="cursor-pointer text-sm font-semibold text-ink">Etkinlik ekle</summary>
            <ActionForm action={addWeddingEvent} resetOnSuccess className="mt-3 grid gap-3 sm:grid-cols-4">
              <Field label="Tür" name="kind">
                <Select name="kind" defaultValue="dugun">{Object.entries(EVENT_KINDS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select>
              </Field>
              <Field label="Başlık (isteğe bağlı)" name="title"><Input name="title" maxLength={120} placeholder="ör. Kına Gecemiz" /></Field>
              <Field label="Tarih" name="eventDate"><Input name="eventDate" type="date" /></Field>
              <Field label="Saat" name="eventTime"><Input name="eventTime" type="time" /></Field>
              <Field label="Mekân" name="venueName" className="sm:col-span-2"><Input name="venueName" maxLength={200} /></Field>
              <Field label="Harita bağlantısı" name="mapUrl" className="sm:col-span-2"><Input name="mapUrl" type="text" inputMode="url" autoComplete="url" placeholder="https://maps.app.goo.gl/…" /></Field>
              <Field label="Adres" name="venueAddress" className="sm:col-span-4"><Input name="venueAddress" maxLength={500} /></Field>
              <label className="flex items-center gap-2 text-sm sm:col-span-4">
                <input type="checkbox" name="allGuests" defaultChecked className="accent-brand" />
                Tüm misafirler davetli <span className="text-muted">(kapatırsanız davetlileri ayrıca seçersiniz; ör. yalnızca yakın aile için kına)</span>
              </label>
              <div className="flex items-center gap-3 sm:col-span-4"><SubmitButton variant="soft" size="sm">Ekle</SubmitButton><FormAlert /></div>
            </ActionForm>
          </details>
        )}
      </div>
    </Card>
  );
}

export function GuestExperienceCard({ inv, canEditMoney }: { inv: Invitation; canEditMoney: boolean }) {
  return (
    <Card>
      <CardHeader title="Misafir deneyimi" icon="Sparkles" />
      {canEditMoney ? (
        <ActionForm action={saveGuestExperience} className="space-y-4 px-5 pb-5">
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" name="showTableToGuests" defaultChecked={inv.showTableToGuests} className="mt-1 accent-brand" />
            <span>Masa numarasını misafirin kendi davetiyesinde göster <Link href="/panel/salon-tasarimi" className="text-brand hover:underline">(Masa planı)</Link></span>
          </label>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" name="guestbookEnabled" defaultChecked={inv.guestbookEnabled} className="mt-1 accent-brand" />
            <span>Dijital anı defteri <span className="text-muted">(misafirler dilek bırakır; siz onaylamadan kimse görmez)</span></span>
          </label>
          <div className="space-y-3 rounded-xl border border-line bg-ivory p-4">
            <label className="flex items-start gap-2 text-sm font-semibold">
              <input type="checkbox" name="giftEnabled" defaultChecked={inv.giftEnabled} className="mt-1 accent-brand" />
              Hediye bölümü (takı / IBAN)
            </label>
            <Field label="Hediye notu" name="giftMessage" hint="ör. Takı töreni yapmayacağız; dilerseniz aşağıdaki hesaba gönderebilirsiniz.">
              <Textarea name="giftMessage" rows={2} maxLength={600} defaultValue={inv.giftMessage ?? ""} />
            </Field>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="IBAN" name="giftIban"><Input name="giftIban" defaultValue={inv.giftIban ? formatIban(inv.giftIban) : ""} placeholder="TR00 0000 0000 0000 0000 0000 00" autoComplete="off" /></Field>
              <Field label="Hesap sahibi" name="giftAccountName"><Input name="giftAccountName" defaultValue={inv.giftAccountName ?? ""} maxLength={120} /></Field>
            </div>
            <p className="text-xs text-muted">IBAN yalnızca kişiye özel davetiye bağlantısını açan misafirlerinize gösterilir; genel sayfada yer almaz. DüğünOS ödeme almaz ve aracılık etmez.</p>
          </div>
          <div className="flex items-center gap-3"><SubmitButton variant="soft" size="sm">Kaydet</SubmitButton><FormAlert /></div>
        </ActionForm>
      ) : (
        <p className="px-5 pb-5 text-sm text-muted">Bu ayarları yalnızca eşler değiştirebilir.</p>
      )}
    </Card>
  );
}

export function GuestbookModeration({ entries, canEdit }: { entries: Entry[]; canEdit: boolean }) {
  const pending = entries.filter((e) => e.status === "pending").length;
  return (
    <Card>
      <CardHeader title={<span className="flex items-center gap-2">Anı defteri {pending > 0 && <Badge tone="warning">{pending} onay bekliyor</Badge>}</span>} icon="PenLine" />
      <div className="px-5 pb-5">
        {entries.length === 0 ? (
          <p className="text-sm text-muted">Henüz mesaj yok. Misafirleriniz kişiye özel davetiyelerinden dilek bırakabilir.</p>
        ) : (
          <ul className="divide-y divide-line">
            {entries.map((e) => (
              <li key={e.id} className="flex flex-wrap items-start justify-between gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <p className="whitespace-pre-line text-sm text-ink">{e.message}</p>
                  <p className="mt-1 text-xs text-muted">{e.authorName} · {formatDate(e.createdAt)} · {e.status === "approved" ? "Yayında" : e.status === "hidden" ? "Gizli" : "Onay bekliyor"}</p>
                </div>
                {canEdit && (
                  <div className="flex gap-1">
                    {e.status !== "approved" && <ModButton id={e.id} op="approved" label="Onayla" />}
                    {e.status !== "hidden" && <ModButton id={e.id} op="hidden" label="Gizle" />}
                    <ModButton id={e.id} op="delete" label="Sil" />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  );
}

function ModButton({ id, op, label }: { id: string; op: string; label: string }) {
  return (
    <form action={moderateGuestbook}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="op" value={op} />
      <button className={op === "approved" ? "rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand hover:bg-powder" : "rounded-full px-3 py-1 text-xs text-muted hover:bg-stone-100"}>{label}</button>
    </form>
  );
}
