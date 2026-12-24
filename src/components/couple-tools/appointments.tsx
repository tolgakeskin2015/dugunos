import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { SIDES, suggestDate, type Side } from "@/lib/couple-tools";
import { daysUntil } from "@/lib/wedding-site";
import { formatDate } from "@/lib/dates";
import { deleteAppointment, saveAppointment, toggleAppointmentDone } from "@/server/actions/couple-tools";

type Row = { id: string; kind: string; title: string; date: string; time: string | null; place: string | null; who: string; note: string | null; done: boolean };
type Kinds = Record<string, { title: string; weeks: number | null; who?: string }>;

function ApptFields({ area, a, kind, title, date, who }: { area: string; a?: Row; kind?: string; title?: string; date?: string; who?: string }) {
  return (
    <>
      <input type="hidden" name="area" value={area} />
      {a && <input type="hidden" name="id" value={a.id} />}
      <input type="hidden" name="kind" value={a?.kind ?? kind ?? "diger"} />
      <Field label="Başlık" name="title" className="sm:col-span-2"><Input name="title" required defaultValue={a?.title ?? title ?? ""} /></Field>
      <Field label="Tarih" name="date"><Input name="date" type="date" required defaultValue={a?.date ?? date ?? ""} /></Field>
      <Field label="Saat (isteğe bağlı)" name="time"><Input name="time" type="time" defaultValue={a?.time ?? ""} /></Field>
      <Field label="Yer" name="place"><Input name="place" defaultValue={a?.place ?? ""} placeholder="Mağaza, belediye, adres…" /></Field>
      <Field label="Kimin için" name="who"><Select name="who" defaultValue={a?.who ?? who ?? "ortak"}>{(Object.keys(SIDES) as Side[]).map((k) => <option key={k} value={k}>{k === "ortak" ? "İkimiz" : k === "gelin" ? "Gelin" : "Damat"}</option>)}</Select></Field>
      <Field label="Not" name="note" className="sm:col-span-2"><Input name="note" defaultValue={a?.note ?? ""} placeholder="Yanınıza alacaklarınız, telefon…" /></Field>
    </>
  );
}

/** Nikâh ve prova sayfalarında ortak randevu listesi: önerilen randevular, liste, ekleme, takvime aktarma. */
export function AppointmentsBoard({ area, rows, kinds, weddingDate, today, canEdit, icsHref, suggestionNote }: { area: "nikah" | "prova"; rows: Row[]; kinds: Kinds; weddingDate: string | null; today: string; canEdit: boolean; icsHref: string; suggestionNote: string }) {
  const have = new Set(rows.map((r) => r.kind));
  const suggestions = Object.entries(kinds).filter(([k]) => k !== "diger" && !have.has(k));
  const upcoming = rows.filter((r) => !r.done);
  const done = rows.filter((r) => r.done);
  const whoLabel = (w: string) => (w === "gelin" ? "Gelin" : w === "damat" ? "Damat" : null);

  const list = (items: Row[]) => (
    <ul className="divide-y divide-line">
      {items.map((a) => {
        const d = daysUntil(a.date, today);
        return (
          <li key={a.id} className="flex flex-wrap items-start gap-3 px-5 py-3">
            {canEdit ? (
              <form action={toggleAppointmentDone}>
                <input type="hidden" name="area" value={area} />
                <input type="hidden" name="id" value={a.id} />
                <button aria-label={a.done ? "Tamamlanmadı olarak işaretle" : "Tamamlandı olarak işaretle"} className={`mt-0.5 grid size-6 place-items-center rounded-full border-2 ${a.done ? "border-success bg-success text-white" : "border-line hover:border-brand"}`}>
                  {a.done && <Icon name="Check" className="size-3.5" strokeWidth={3} />}
                </button>
              </form>
            ) : (
              <span className={`mt-0.5 size-6 rounded-full border-2 ${a.done ? "border-success bg-success" : "border-line"}`} />
            )}
            <div className="w-24 shrink-0 text-sm">
              <p className="font-semibold text-ink">{formatDate(a.date, { day: "numeric", month: "short" })}</p>
              <p className="text-xs text-muted">{formatDate(a.date, { weekday: "short" })}{a.time ? ` · ${a.time}` : ""}</p>
            </div>
            <div className="min-w-0 flex-1">
              <p className={`font-medium ${a.done ? "text-muted line-through" : "text-ink"}`}>{a.title}</p>
              {(a.place || a.note) && <p className="text-xs text-muted">{[a.place, a.note].filter(Boolean).join(" · ")}</p>}
            </div>
            {whoLabel(a.who) && <Badge tone={a.who === "gelin" ? "brand" : "neutral"}>{whoLabel(a.who)}</Badge>}
            {!a.done && d !== null && (d < 0 ? <Badge tone="neutral">Tarihi geçti</Badge> : d <= 7 ? <Badge tone="brand">{d === 0 ? "Bugün" : `${d} gün kaldı`}</Badge> : null)}
            {canEdit && (
              <div className="flex items-center gap-1">
                <details className="relative">
                  <summary className="cursor-pointer list-none rounded-full p-1.5 text-muted hover:bg-powder-50 hover:text-brand" aria-label="Düzenle"><Icon name="Pencil" className="size-4" /></summary>
                  <div className="absolute right-0 z-10 mt-1 w-80 rounded-xl border border-line bg-white p-4 shadow-soft">
                    <ActionForm action={saveAppointment} className="grid gap-2 sm:grid-cols-2">
                      <ApptFields area={area} a={a} />
                      <div className="flex items-center gap-2 sm:col-span-2"><SubmitButton size="sm">Kaydet</SubmitButton><FormAlert /></div>
                    </ActionForm>
                  </div>
                </details>
                <form action={deleteAppointment}>
                  <input type="hidden" name="area" value={area} />
                  <input type="hidden" name="id" value={a.id} />
                  <button aria-label={`${a.title} sil`} className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700"><Icon name="Trash2" className="size-4" /></button>
                </form>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
      <div className="space-y-5">
        <Card>
          <CardHeader title="Randevularım" icon="CalendarClock" />
          {rows.length === 0 ? <EmptyState compact icon="CalendarPlus" title="Henüz randevu yok" text="Önerilen randevulardan ekleyin ya da kendi randevunuzu yazın." /> : list(upcoming)}
          {rows.length > 0 && upcoming.length === 0 && <p className="px-5 pb-4 text-sm text-muted">Bekleyen randevunuz yok.</p>}
          {rows.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-5 py-3 text-sm">
              <a href={icsHref} className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline"><Icon name="CalendarPlus" className="size-4" />Telefon takvimime ekle (hatırlatmalı)</a>
              <span className="text-xs text-muted">Her randevu için 1 gün önce (saat varsa 2 saat önce de) hatırlatma kurulur.</span>
            </div>
          )}
        </Card>
        {done.length > 0 && (
          <Card>
            <CardHeader title={`Tamamlananlar (${done.length})`} icon="CheckCircle2" />
            {list(done)}
          </Card>
        )}
      </div>
      <div className="space-y-5">
        {canEdit && suggestions.length > 0 && (
          <Card className="p-5">
            <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="Lightbulb" className="size-5 text-brand" />Önerilen randevular</h2>
            <p className="mt-1 text-xs text-muted">{suggestionNote}</p>
            <ul className="mt-3 space-y-2">
              {suggestions.map(([k, v]) => {
                const date = suggestDate(weddingDate, v.weeks, today);
                return (
                  <li key={k}>
                    <ActionForm action={saveAppointment} className="flex items-center justify-between gap-2 rounded-xl border border-line px-3 py-2">
                      <input type="hidden" name="area" value={area} />
                      <input type="hidden" name="kind" value={k} />
                      <input type="hidden" name="title" value={v.title} />
                      <input type="hidden" name="date" value={date} />
                      <input type="hidden" name="who" value={v.who ?? "ortak"} />
                      <span className="text-sm">
                        <span className="block font-medium text-ink">{v.title}</span>
                        <span className="text-xs text-muted">{weddingDate && v.weeks !== null ? `${v.weeks ? `Düğünden ~${v.weeks} hafta önce · ` : ""}${formatDate(date)}` : "Tarihi sonra düzenleyin"}</span>
                      </span>
                      <SubmitButton variant="soft" size="sm" pendingText="…">Ekle</SubmitButton>
                    </ActionForm>
                  </li>
                );
              })}
            </ul>
          </Card>
        )}
        {canEdit && (
          <Card className="p-5">
            <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="Plus" className="size-5 text-brand" />Randevu ekle</h2>
            <ActionForm action={saveAppointment} resetOnSuccess className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <ApptFields area={area} date={today} />
              <div className="flex items-center gap-3"><SubmitButton>Ekle</SubmitButton><FormAlert /></div>
            </ActionForm>
          </Card>
        )}
      </div>
    </div>
  );
}
