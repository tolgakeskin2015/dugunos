import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { buttonClass } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { ContactPicker } from "@/components/native/contact-picker";
import { CopyButton } from "@/components/wedding/copy-button";
import { env } from "@/lib/env";
import { formatDate } from "@/lib/dates";
import { RSVP_LABEL, inviteMessage, summarizeRsvp, whatsappShareUrl } from "@/lib/wedding-site";
import { addGuest, addGuestsBulk, deleteGuest, setGuestRsvp, updateGuest } from "@/server/actions/couple";
import { regenerateGuestLink } from "@/server/actions/wedding-site";
import { requireCouple } from "@/server/authz";
import { getProject } from "@/server/queries/couple";
import { getCoupleWeddingSite, listGuestsForProject } from "@/server/queries/wedding-site";

export const metadata = { title: "Misafir Listesi" };
const SIDE: Record<string, string> = { gelin: "Gelin", damat: "Damat", ortak: "Ortak" };

export default async function GuestsPage() {
  const base = await requireCouple("guests");
  const ctx = { ...base, projectId: base.projectId! };
  const [list, { project }, site] = await Promise.all([listGuestsForProject(ctx.projectId), getProject(ctx), getCoupleWeddingSite(ctx.projectId)]);
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const sum = summarizeRsvp(list);
  const live = !!site?.isPublic;
  const meals = list.filter((g) => g.mealPreference && g.rsvpStatus !== "no");

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-3xl font-semibold text-plum">Misafir Listesi</h1>
        <div className="flex flex-wrap gap-2">
          {list.length > 0 && <a href="/panel/misafirler/liste.csv" className={buttonClass("outline", "sm")}><Icon name="FileUp" className="size-4" />Excel / CSV indir</a>}
          <Link href="/panel/misafirler/etkinlikler" className={buttonClass("outline", "sm")}><Icon name="CalendarHeart" className="size-4" />Etkinlik davetleri</Link>
          <Link href="/panel/salon-tasarimi" className={buttonClass("outline", "sm")}><Icon name="LayoutGrid" className="size-4" />Masa planı</Link>
          <Link href="/panel/dugun-sitesi" className={buttonClass("soft", "sm")}><Icon name="MailOpen" className="size-4" />Online davetiye</Link>
        </div>
      </div>
      <div className="stat-grid grid gap-4 sm:grid-cols-4">
        {[
          ["Davetli kişi", sum.invitedPeople, "Users"],
          ["Gelecek kişi", sum.yesPeople, "CheckCircle2"],
          ["Yanıt bekleyen hane", sum.pendingHouseholds, "Hourglass"],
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
      {sum.maybePeople > 0 && <p className="text-sm text-muted">Ayrıca {sum.maybePeople} kişi &quot;belki&quot; dedi.</p>}

      {!live && list.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand/20 bg-brand-50 px-5 py-4 text-sm">
          <p className="text-ink/80"><Icon name="Info" className="mr-1.5 inline size-4 text-brand" />Misafirlerinize kişiye özel davetiye bağlantısı göndermek için önce düğün sitenizi oluşturup yayına alın.</p>
          <Link href="/panel/dugun-sitesi" className={buttonClass("primary", "sm")}>Düğün sitesini hazırla</Link>
        </div>
      )}

      {canEdit && (
        <Card className="p-5">
          <ActionForm action={addGuest} resetOnSuccess className="grid gap-3 sm:grid-cols-8 sm:items-end">
            <Field label="Ad soyad" name="fullName" className="sm:col-span-2"><Input name="fullName" required /></Field>
            <Field label="Taraf" name="side">
              <Select name="side" defaultValue="ortak"><option value="gelin">Gelin</option><option value="damat">Damat</option><option value="ortak">Ortak</option></Select>
            </Field>
            <Field label="Grup" name="groupName"><Input name="groupName" placeholder="Aile, iş…" /></Field>
            <Field label="Kişi" name="partySize"><Input name="partySize" type="number" min={1} max={20} defaultValue={1} /></Field>
            <Field label="Telefon" name="phone" className="sm:col-span-2"><Input name="phone" type="tel" inputMode="tel" placeholder="05xx…" /></Field>
            <SubmitButton>Ekle</SubmitButton>
            <div className="sm:col-span-8"><FormAlert /></div>
          </ActionForm>
          <details className="mt-3 rounded-xl border border-line px-4 py-3">
            <summary className="cursor-pointer text-sm font-semibold text-brand">Listeyi toplu ekle (Excel&apos;den veya notlarınızdan yapıştırın)</summary>
            <ActionForm action={addGuestsBulk} resetOnSuccess className="mt-3 grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2"><ContactPicker target="lines" /></div>
              <Field label="Misafirler" name="lines" className="sm:col-span-2">
                <Textarea name="lines" rows={6} placeholder={"Ayşe Yılmaz, 4, 0532 111 22 33\nMehmet Kaya, 2\nZehra Demir"} />
              </Field>
              <p className="text-xs text-muted sm:col-span-2">Her satıra bir misafir yazın: ad soyad, kişi sayısı, telefon. Kişi sayısı ve telefon isteğe bağlıdır. Listede zaten olan isimler atlanır.</p>
              <Field label="Taraf" name="bulkSide">
                <Select name="bulkSide" defaultValue="ortak"><option value="gelin">Gelin</option><option value="damat">Damat</option><option value="ortak">Ortak</option></Select>
              </Field>
              <Field label="Grup" name="bulkGroup" hint="(isteğe bağlı)"><Input name="bulkGroup" placeholder="Aile, iş…" /></Field>
              <div className="flex flex-wrap items-center gap-3 sm:col-span-2"><SubmitButton pendingText="Ekleniyor…">Hepsini ekle</SubmitButton><FormAlert /></div>
            </ActionForm>
          </details>
          <p className="mt-3 text-xs text-muted">Telefon isteğe bağlıdır ve yalnızca davetiyeyi WhatsApp ile kendi telefonunuzdan göndermeniz için kullanılır. Misafir bilgileri reklam veya başka amaçlarla paylaşılmaz.</p>
        </Card>
      )}

      <Card>
        <CardHeader title={`Misafirler (${list.length})`} icon="Users" />
        {list.length === 0 ? (
          <EmptyState icon="UserPlus" title="Misafir listeniz boş" text="Misafirlerinizi ekleyin; her birine kişiye özel online davetiye gönderin ve katılım yanıtlarını buradan takip edin." />
        ) : (
          <div className="overflow-x-auto px-5 pb-4">
            <table className="block w-full text-sm md:table md:min-w-[860px]">
              <thead className="hidden md:table-header-group"><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Ad soyad</th><th className="font-medium">Taraf / grup</th><th className="font-medium">Kişi</th><th className="font-medium">Katılım</th><th className="font-medium">Davetiye</th><th /></tr></thead>
              <tbody className="block md:table-row-group">
                {list.map((g) => {
                  const link = site ? `${env.APP_URL}/dugun/${site.slug}/${g.inviteToken}` : null;
                  return (
                    <tr key={g.id} className="relative grid grid-cols-[1fr_auto] gap-x-3 border-b border-line/60 py-3 align-top md:table-row md:py-0">
                      <td className="col-span-2 pr-10 md:py-2.5 md:pr-3">
                        <p className="font-medium">{g.fullName}</p>
                        {g.rsvpMessage && <p className="mt-0.5 max-w-xs text-xs text-ink/70">“{g.rsvpMessage}”</p>}
                        {g.phone && <p className="mt-0.5 text-xs text-muted">{g.phone}</p>}
                        {g.mealPreference && <p className="mt-0.5 text-xs text-muted">Yemek: {g.mealPreference}</p>}
                        {canEdit && (
                          <details>
                            <summary className="mt-1 inline-block cursor-pointer text-xs font-semibold text-brand">Düzenle</summary>
                            <ActionForm action={updateGuest} keepValues className="mt-2 grid w-full max-w-sm grid-cols-2 gap-2 rounded-xl bg-ivory p-3">
                              <input type="hidden" name="id" value={g.id} />
                              <Field label="Ad soyad" name="fullName" htmlFor={`ad-${g.id}`} className="col-span-2"><Input id={`ad-${g.id}`} name="fullName" defaultValue={g.fullName} required /></Field>
                              <Field label="Taraf" name="side" htmlFor={`taraf-${g.id}`}><Select id={`taraf-${g.id}`} name="side" defaultValue={g.side ?? "ortak"}><option value="gelin">Gelin</option><option value="damat">Damat</option><option value="ortak">Ortak</option></Select></Field>
                              <Field label="Kişi" name="partySize" htmlFor={`kisi-${g.id}`}><Input id={`kisi-${g.id}`} name="partySize" type="number" min={1} max={20} defaultValue={g.partySize} /></Field>
                              <Field label="Grup" name="groupName" htmlFor={`grup-${g.id}`}><Input id={`grup-${g.id}`} name="groupName" defaultValue={g.groupName ?? ""} /></Field>
                              <Field label="Telefon" name="phone" htmlFor={`tel-${g.id}`}><Input id={`tel-${g.id}`} name="phone" type="tel" defaultValue={g.phone ?? ""} /></Field>
                              <div className="col-span-2 flex items-center gap-3"><SubmitButton size="sm">Kaydet</SubmitButton><FormAlert /></div>
                            </ActionForm>
                          </details>
                        )}
                      </td>
                      <td className="text-muted md:py-2.5 md:text-ink">{SIDE[g.side ?? ""] ?? "—"}{g.groupName ? <span className="text-muted"> · {g.groupName}</span> : null}</td>
                      <td className="md:py-2.5">{g.rsvpStatus === "yes" || g.rsvpStatus === "maybe" ? `${g.attendingCount ?? g.partySize} / ${g.partySize}` : g.partySize}<span className="text-muted md:hidden"> kişi</span></td>
                      <td className="col-span-2 pt-2 md:py-2.5">
                        {canEdit ? (
                          <form action={setGuestRsvp} className="flex flex-wrap gap-1">
                            <input type="hidden" name="id" value={g.id} />
                            {(Object.keys(RSVP_LABEL) as (keyof typeof RSVP_LABEL)[]).map((k) => (
                              <button key={k} name="rsvp" value={k} className={`rounded-full px-2.5 py-1 text-xs font-semibold ${g.rsvpStatus === k ? "brand-gradient text-white" : "bg-stone-100 text-stone-600 hover:bg-powder-50"}`}>
                                {RSVP_LABEL[k]}
                              </button>
                            ))}
                          </form>
                        ) : (
                          RSVP_LABEL[g.rsvpStatus as keyof typeof RSVP_LABEL]
                        )}
                        {g.rsvpAt && <p className="mt-1 text-xs text-muted">{g.rsvpSource === "guest" ? "Misafir yanıtladı" : "Siz işaretlediniz"} · {formatDate(g.rsvpAt, { day: "numeric", month: "short" })}</p>}
                      </td>
                      <td className="col-span-2 pt-1 md:py-2.5">
                        {link && live ? (
                          <div className="flex items-center gap-0.5">
                            <CopyButton value={link} label={`${g.fullName} için davetiye bağlantısını kopyala`} />
                            <a href={whatsappShareUrl(inviteMessage({ guestName: g.fullName.split(" ")[0], coupleTitle: site!.title, link }), g.phone)} target="_blank" rel="noopener noreferrer" aria-label={`${g.fullName} kişisine WhatsApp ile gönder`} title="WhatsApp ile gönder" className="grid size-8 place-items-center rounded-full text-success hover:bg-green-50"><Icon name="Send" className="size-4" /></a>
                            {canEdit && (
                              <form action={regenerateGuestLink}><input type="hidden" name="id" value={g.id} /><button aria-label="Bağlantıyı yenile" title="Bağlantıyı yenile (eski bağlantı çalışmaz)" className="grid size-8 place-items-center rounded-full text-muted hover:bg-powder-50 hover:text-brand"><Icon name="RefreshCw" className="size-4" /></button></form>
                            )}
                            {g.inviteViewedAt && <span className="ml-1 text-xs text-muted" title={`İlk açılış: ${formatDate(g.inviteViewedAt)}`}>Açıldı</span>}
                          </div>
                        ) : (
                          <span className="text-xs text-muted">Site yayında değil</span>
                        )}
                      </td>
                      <td className="absolute top-2 right-0 md:static md:py-2.5 md:text-right">
                        {canEdit && (
                          <form action={deleteGuest}><input type="hidden" name="id" value={g.id} /><button aria-label="Misafiri sil" className="grid size-8 place-items-center rounded-full text-muted hover:bg-red-50 hover:text-red-700"><Icon name="Trash2" className="size-4" /></button></form>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {meals.length > 0 && (
        <Card>
          <CardHeader title="Yemek tercihleri ve alerjiler" icon="Info" />
          <ul className="grid gap-2 px-5 pb-5 text-sm sm:grid-cols-2">
            {meals.map((g) => <li key={g.id} className="rounded-xl bg-ivory px-3 py-2"><span className="font-medium">{g.fullName}:</span> {g.mealPreference}</li>)}
          </ul>
          <p className="px-5 pb-4 text-xs text-muted">Bu listeyi yalnızca ikram firmanızla, ihtiyaç kadar paylaşın.</p>
        </Card>
      )}
    </div>
  );
}
