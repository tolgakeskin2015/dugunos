import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { CopyButton } from "@/components/wedding/copy-button";
import { env } from "@/lib/env";
import { formatDate } from "@/lib/dates";
import { programmeToText, suggestSiteSlug, summarizeRsvp } from "@/lib/wedding-site";
import { saveWeddingSite, setWeddingSitePublished, updateWeddingDateTime } from "@/server/actions/wedding-site";
import { requireCouple } from "@/server/authz";
import { getProject } from "@/server/queries/couple";
import { freeSiteSlug, getCoupleWeddingSite, listGuestsForProject } from "@/server/queries/wedding-site";
import { allGuestbook, listEventRows, listEvents } from "@/server/queries/wedding-extras";
import { getSiteContent } from "@/server/queries/site-content";
import { completion } from "@/lib/site-content";
import { ThemePicker } from "@/components/wedding/theme-picker";
import { EventsCard, GuestExperienceCard, GuestbookModeration } from "@/components/wedding/panel-extras";

export const metadata = { title: "Düğün Sitesi ve Davetiye" };

export default async function WeddingSitePage() {
  const base = await requireCouple("guests");
  const ctx = { ...base, projectId: base.projectId! };
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const [inv, { project, cityName, districtName }, guests] = await Promise.all([getCoupleWeddingSite(ctx.projectId), getProject(ctx), listGuestsForProject(ctx.projectId)]);
  const sum = summarizeRsvp(guests);
  const [events, eventRows, entries, { content }] = await Promise.all([listEvents(ctx.projectId), listEventRows(ctx.projectId), inv ? allGuestbook(inv.id) : Promise.resolve([]), getSiteContent(ctx.projectId)]);
  const ready = completion(content);
  const url = inv ? `${env.APP_URL}/dugun/${inv.slug}` : null;
  const names = ctx.coupleName.split("&").map((x) => x.trim());
  const slugIdea = inv ? inv.slug : await freeSiteSlug(suggestSiteSlug(names, project.weddingDate));

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Düğün Sitesi ve Online Davetiye</h1>
          <p className="mt-1 text-sm text-muted">Misafirlerinize kişiye özel davetiye bağlantısı gönderin; katılım yanıtları (LCV) misafir listenize kendiliğinden işlensin.</p>
        </div>
        {inv && (
          <div className="flex flex-wrap items-center gap-2">
            {inv.isPublic ? <Badge tone="success">Yayında</Badge> : <Badge tone="neutral">Taslak</Badge>}
            {inv.accessCodeHash && <Badge tone="brand"><Icon name="Lock" className="size-3" />Kodlu</Badge>}
          </div>
        )}
      </div>

      {inv && (
        <Card className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm text-muted">Sayfa adresi</p>
              <p className="flex items-center gap-1 truncate font-medium text-ink">
                {url} {url && <CopyButton value={url} />}
              </p>
              <p className="mt-1 text-xs text-muted">{inv.isPublic ? `Yayına alındı: ${formatDate(inv.publishedAt)}` : "Taslak: bağlantılar siz yayına alana kadar açılmaz."} Sayfa arama motorlarında listelenmez.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href={`/dugun/${inv.slug}/onizleme`} className={buttonClass("outline", "sm")} target="_blank"><Icon name="Eye" className="size-4" />Önizle</Link>
              {canEdit && (
                <form action={setWeddingSitePublished}>
                  <input type="hidden" name="publish" value={inv.isPublic ? "0" : "1"} />
                  <button className={buttonClass(inv.isPublic ? "soft" : "primary", "sm")}>{inv.isPublic ? "Yayından kaldır" : "Yayına al"}</button>
                </form>
              )}
            </div>
          </div>
        </Card>
      )}

      {inv && (
        <Card className="p-5">
          <div className="flex flex-wrap items-center gap-5">
            {content.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={`/panel/gorsel/${content.cover.thumb}`} alt="" className="h-28 w-44 rounded-2xl object-cover" style={{ objectPosition: `50% ${content.coverY}%` }} />
            ) : (
              <span className="grid h-28 w-44 place-items-center rounded-2xl bg-powder-50 text-brand"><Icon name="ImagePlus" className="size-9" /></span>
            )}
            <div className="min-w-60 flex-1">
              <h2 className="text-lg font-semibold text-ink">Fotoğraflar ve anılar</h2>
              <p className="mt-1 text-sm text-muted">Kapak fotoğrafı, anılarınız, galeri, aileniz ve misafir bilgileri. Siteniz %{ready.percent} hazır.</p>
              <div className="mt-3 h-1.5 max-w-md overflow-hidden rounded-full bg-powder"><div className="h-full rounded-full bg-brand" style={{ width: `${ready.percent}%` }} /></div>
            </div>
            <Link href="/panel/dugun-sitesi/icerik" className={buttonClass("primary", "md")}><Icon name="Heart" className="size-4" />{ready.percent ? "Düzenle" : "Fotoğraf ve anı ekle"}</Link>
          </div>
        </Card>
      )}

      <div className="stat-grid grid gap-4 sm:grid-cols-4">
        {[
          ["Davetli hane", sum.invitedHouseholds, "Users"],
          ["Gelecek kişi", sum.yesPeople, "CheckCircle2"],
          ["Yanıt oranı", `%${sum.responseRate}`, "MailOpen"],
          ["Davetiyeyi açan", sum.viewedHouseholds, "Eye"],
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

      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <Card>
          <CardHeader title={inv ? "Sayfa bilgileri" : "Düğün sitenizi oluşturun"} icon="Globe" />
          {canEdit ? (
            <ActionForm action={saveWeddingSite} className="grid gap-4 px-5 pb-5 sm:grid-cols-2">
              <Field label="Sayfa adresi" name="slug" hint={`${env.APP_URL.replace(/^https?:\/\//, "")}/dugun/…`}>
                <Input name="slug" required defaultValue={slugIdea} />
              </Field>
              <Field label="Başlık" name="title"><Input name="title" required defaultValue={inv?.title ?? ctx.coupleName} /></Field>
              <Field label="Davet mesajı" name="message" className="sm:col-span-2">
                <Textarea name="message" rows={3} defaultValue={inv?.message ?? "Hayatımızın en özel gününde sizi de aramızda görmekten mutluluk duyarız."} />
              </Field>
              <Field label="Hikâyemize giriş (isteğe bağlı)" name="story" className="sm:col-span-2"><Textarea name="story" rows={3} defaultValue={inv?.story ?? ""} placeholder="Nasıl tanıştınız? Kısa bir not…" /></Field>
              <Field label="Mekân adı" name="venueName"><Input name="venueName" defaultValue={inv?.venueName ?? ""} /></Field>
              <Field label="Harita bağlantısı" name="mapUrl" hint="Google, Apple veya Yandex Haritalar"><Input name="mapUrl" type="text" inputMode="url" autoComplete="url" defaultValue={inv?.mapUrl ?? ""} placeholder="https://maps.app.goo.gl/…" /></Field>
              <Field label="Mekân adresi" name="venueAddress" className="sm:col-span-2"><Input name="venueAddress" defaultValue={inv?.venueAddress ?? ""} /></Field>
              <Field label="Gün akışı" name="programme" hint={'Her satıra bir madde: "19:00 Nikâh"'} className="sm:col-span-2">
                <Textarea name="programme" rows={4} defaultValue={inv ? programmeToText(inv.programme) : "19:00 Karşılama\n20:00 Nikâh töreni\n20:30 Yemek ve eğlence"} />
              </Field>
              <Field label="Son yanıt tarihi (LCV)" name="rsvpDeadline"><Input name="rsvpDeadline" type="date" defaultValue={inv?.rsvpDeadline ?? ""} /></Field>
              <ThemePicker current={inv?.theme ?? "klasik"} title={inv?.title ?? ctx.coupleName} />
              <div className="space-y-3 rounded-xl border border-line bg-ivory p-4 sm:col-span-2">
                <p className="flex items-center gap-2 text-sm font-semibold text-ink"><Icon name="Shield" className="size-4 text-brand" />Gizlilik</p>
                <label className="flex items-start gap-2 text-sm">
                  <input type="checkbox" name="showDetailsPublicly" defaultChecked={inv?.showDetailsPublicly ?? false} className="mt-1 accent-brand" />
                  <span>Tarih, saat ve mekânı genel sayfada da göster. <span className="text-muted">Kapalıyken bu bilgileri yalnızca kişiye özel bağlantıyı açan misafirleriniz görür.</span></span>
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label={inv?.accessCodeHash ? "Erişim kodunu değiştir" : "Erişim kodu (isteğe bağlı)"} name="accessCode" hint="Genel sayfayı kodla korur">
                    <Input name="accessCode" autoComplete="off" placeholder={inv?.accessCodeHash ? "•••• (kayıtlı)" : "ör. 2027ea"} />
                  </Field>
                  {inv?.accessCodeHash && (
                    <label className="flex items-center gap-2 self-end pb-2 text-sm"><input type="checkbox" name="clearAccessCode" className="accent-brand" />Kodu kaldır</label>
                  )}
                </div>
                <p className="text-xs text-muted">Misafir listeniz, telefon ve e-posta adresleri hiçbir sayfada gösterilmez. Her misafir yalnızca kendi yanıtını görebilir ve değiştirebilir.</p>
              </div>
              <div className="flex items-center gap-3 sm:col-span-2">
                <SubmitButton>{inv ? "Kaydet" : "Düğün sitemi oluştur"}</SubmitButton>
                <FormAlert />
              </div>
            </ActionForm>
          ) : (
            <p className="px-5 pb-5 text-sm text-muted">Bu bölümü yalnızca görüntüleme yetkiniz var.</p>
          )}
        </Card>

        <div className="space-y-5">
          <Card className="p-5">
            <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="CalendarHeart" className="size-5 text-brand" />Düğün bilgileri</h2>
            {ctx.role === "partner" ? (
              <ActionForm action={updateWeddingDateTime} className="mt-3 grid grid-cols-2 gap-3">
                <Field label="Tarih" name="weddingDate"><Input name="weddingDate" type="date" defaultValue={project.weddingDate ?? ""} /></Field>
                <Field label="Saat" name="weddingTime"><Input name="weddingTime" type="time" defaultValue={project.weddingTime ?? ""} /></Field>
                <div className="col-span-2 flex items-center gap-3"><SubmitButton variant="soft" size="sm">Güncelle</SubmitButton><FormAlert /></div>
              </ActionForm>
            ) : (
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-2"><dt className="text-muted">Tarih</dt><dd className="font-medium">{formatDate(project.weddingDate)}</dd></div>
                <div className="flex justify-between gap-2"><dt className="text-muted">Saat</dt><dd className="font-medium">{project.weddingTime ?? "—"}</dd></div>
              </dl>
            )}
            <p className="mt-3 text-sm"><span className="text-muted">Şehir:</span> <span className="font-medium">{[districtName, cityName].filter(Boolean).join(", ") || "—"}</span></p>
          </Card>
          <Card className="p-5">
            <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="Brush" className="size-5 text-brand" />Davetiye tasarımı</h2>
            <p className="mt-2 text-sm text-ink/80">{inv?.card ? "Tasarladığınız davetiye kayıtlı. Değiştirmek, görsel veya PDF indirmek için düzenleyiciyi açın." : "Hazır şablonlardan davetiyenizi ücretsiz tasarlayın; misafir bağlantılarında görünsün, görsel veya PDF olarak indirin."}</p>
            <Link href="/panel/davetiye-tasarla" className={buttonClass("soft", "sm", "mt-3")}>{inv?.card ? "Davetiyeyi düzenle" : "Davetiye tasarla"}</Link>
          </Card>
          <Card className="p-5">
            <h2 className="flex items-center gap-2 font-semibold text-ink"><Icon name="Send" className="size-5 text-brand" />Nasıl gönderilir?</h2>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-ink/80">
              <li>Sayfayı kaydedip yayına alın.</li>
              <li><Link href="/panel/misafirler" className="text-brand hover:underline">Misafir listenizde</Link> her misafirin özel bağlantısını kopyalayın veya WhatsApp ile gönderin.</li>
              <li>Yanıtlar listeye kendiliğinden işlenir; size bildirim gelir.</li>
            </ol>
            {inv?.isPublic && sum.pendingHouseholds > 0 && (
              <Link href="/panel/misafirler/hatirlat" className={buttonClass("soft", "sm", "mt-3 h-auto! min-h-8 py-1.5 whitespace-normal!")}><Icon name="Send" className="size-4 shrink-0" /><span className="min-w-0">Yanıt vermeyen {sum.pendingHouseholds} misafire hatırlat</span></Link>
            )}
            <p className="mt-3 text-xs text-muted">Mesajlar sizin telefonunuzdan gönderilir; DüğünOS misafirlerinize toplu SMS veya e-posta göndermez.</p>
          </Card>
        </div>
      </div>
      <EventsCard events={events} guests={guests} rows={eventRows} canEdit={canEdit} />
      {inv && (
        <div className="grid gap-5 lg:grid-cols-2">
          <GuestExperienceCard inv={inv} canEditMoney={ctx.role === "partner"} />
          <GuestbookModeration entries={entries} canEdit={canEdit} />
        </div>
      )}
    </div>
  );
}
