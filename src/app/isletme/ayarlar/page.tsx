import { Card, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { FileInput } from "@/components/ui/file-input";
import { directUploadsEnabled } from "@/server/storage";
import { AccountSections } from "@/components/account/account-sections";
import { updateBusinessProfile } from "@/server/actions/business";
import { requireBusiness } from "@/server/authz";
import { saveProgramView } from "@/server/actions/program";
import { professionOf } from "@/server/queries/profession";
import { OPTIONAL_MODULES, PROFESSION_OPTIONS, chosenProfession, secondaryModules } from "@/lib/profession";
import { BUSINESS_NAV } from "@/components/panel/nav-config";
import { saveBusinessStyle } from "@/server/actions/business-style";
import { isBridalBusiness } from "@/server/queries/business-style";
import { GELINLIK_ATTRIBUTES, STYLE_TAGS } from "@/lib/styles";
import { and, asc, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { getCategoryTree, getCities } from "@/server/queries/public";
import { addGalleryPhotos, removeGalleryPhoto, saveBusinessVideos, saveServiceAreas, setCoverPhoto } from "@/server/actions/business-gallery";
import { MAX_VIDEOS, readVideos, videoWatchUrl } from "@/lib/video";
import { Icon } from "@/components/ui/icon";
import { MAX_EXTRA_CATEGORIES } from "@/lib/catalog";
import { saveBusinessCategories } from "@/server/actions/business-edit";
import { mediaImg } from "@/lib/media-variants";
import { saveBusinessLinks } from "@/server/actions/business-links";
import { LinkFields } from "@/components/business/link-fields";
import { readFirmLinks } from "@/lib/firm-links";

export const metadata = { title: "Firma Ayarları" };
const STATUS = { pending: ["İnceleniyor", "warning"], approved: ["Onaylı", "success"], rejected: ["Reddedildi", "neutral"], suspended: ["Askıda", "neutral"] } as const;

export default async function SettingsPage() {
  const ctx = await requireBusiness();
  const b = ctx.business;
  const canEdit = ctx.role === "owner" || ctx.role === "manager";
  const [bridal, gallery, areas, cities, categoryTree, extraCategories] = await Promise.all([
    isBridalBusiness(b.id),
    db.select({ id: s.mediaAssets.id }).from(s.mediaAssets).where(and(eq(s.mediaAssets.businessId, b.id), eq(s.mediaAssets.purpose, "gallery"), eq(s.mediaAssets.accessLevel, "public"), isNull(s.mediaAssets.deletedAt))).orderBy(asc(s.mediaAssets.createdAt)),
    db.select({ cityId: s.serviceAreas.cityId }).from(s.serviceAreas).where(and(eq(s.serviceAreas.businessId, b.id), isNull(s.serviceAreas.districtId))),
    getCities(),
    getCategoryTree(),
    db.select({ id: s.businessCategories.categoryId }).from(s.businessCategories).where(eq(s.businessCategories.businessId, b.id)),
  ]);
  const extraIds = new Set(extraCategories.map((c) => c.id));
  const prof = await professionOf(b);
  const secondary = secondaryModules(b.settings, prof);
  const areaIds = new Set(areas.map((a) => a.cityId));
  const videos = readVideos(b.settings);
  const chip = "flex cursor-pointer items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm ring-1 ring-line has-[:checked]:bg-powder-50 has-[:checked]:text-brand has-[:checked]:ring-brand";
  const [label, tone] = STATUS[b.status as keyof typeof STATUS] ?? ["—", "neutral"];
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Firma Ayarları</h1>
      <Card>
        <CardHeader title="Firma bilgileri" icon="Building2" />
        <div className="flex flex-wrap gap-4 px-5 pb-2 text-sm text-muted">
          <span>Durum: <Badge tone={tone}>{label}</Badge></span>
          <span>Profil adresi: <a className="text-brand hover:underline" href={`/firma/${b.slug}`}>/firma/{b.slug}</a>{b.status !== "approved" && " (şimdilik yalnızca ekibiniz görür)"}</span>
        </div>
        <ActionForm action={updateBusinessProfile} className="grid gap-3 px-5 pb-5 sm:grid-cols-2">
          <div className="sm:col-span-2"><FormAlert /></div>
          <Field label="Firma adı" name="displayName" className="sm:col-span-2"><Input name="displayName" defaultValue={b.displayName} disabled={!canEdit} required /></Field>
          <Field label="Tanıtım" name="description" className="sm:col-span-2"><Textarea name="description" rows={5} defaultValue={b.description ?? ""} disabled={!canEdit} /></Field>
          <Field label="Telefon" name="phone"><Input name="phone" defaultValue={b.phone ?? ""} disabled={!canEdit} /></Field>
          <Field label="E-posta" name="email"><Input name="email" type="email" defaultValue={b.email ?? ""} disabled={!canEdit} /></Field>
          <Field label="Başlayan fiyat (₺)" name="priceFrom" hint="Aramada fiyat filtresi ve kartlarda gösterilir. Gerçek, güncel fiyat yazın."><Input name="priceFrom" inputMode="numeric" defaultValue={b.priceFrom ? String(b.priceFrom / 100) : ""} disabled={!canEdit} /></Field>
          <Field label="Fiyat birimi" name="priceUnit">
            <Select name="priceUnit" defaultValue={b.priceUnit ?? "paket"} disabled={!canEdit}><option value="kisi">Kişi başı</option><option value="paket">Paket</option><option value="saat">Saatlik</option><option value="gun">Günlük</option><option value="adet">Adet</option></Select>
          </Field>
          <Field label="En yüksek misafir kapasitesi" name="capacity" hint="Mekânlar için. Salon/alan kaynaklarınız varsa en büyük kapasite otomatik kullanılır."><Input name="capacity" type="number" min={1} max={20000} defaultValue={b.capacity ?? ""} disabled={!canEdit} /></Field>
          <Field label="Adres" name="address" className="sm:col-span-2"><Textarea name="address" rows={2} defaultValue={b.address ?? ""} disabled={!canEdit} /></Field>
          <Field label="Logo" name="logo" hint="JPG, PNG veya WEBP · en fazla 10 MB" className="sm:col-span-2"><FileInput direct={directUploadsEnabled()} optimize name="logo" accept="image/jpeg,image/png,image/webp" disabled={!canEdit} /></Field>
          {canEdit && <SubmitButton className="sm:col-span-2 sm:justify-self-start">Kaydet</SubmitButton>}
        </ActionForm>
        <p className="border-t border-line px-5 py-3 text-xs text-muted">Vergi numarası ve yasal unvan değişiklikleri güvenlik nedeniyle destek talebiyle yapılır.</p>
      </Card>
      <Card id="baglantilar" className="scroll-mt-24">
        <CardHeader title="Sosyal medya ve bağlantılar" icon="Share2" />
        <ActionForm action={saveBusinessLinks} keepValues scope="baglanti" className="space-y-4 px-5 pb-5">
          <p className="text-sm text-muted">Çiftler profilinizin İletişim bölümünden hesaplarınıza ve sitenize geçebilir. Kullanıcı adınızı yazmanız yeterli. Kaç kişinin tıkladığını Raporlar sayfasında görürsünüz.</p>
          <LinkFields saved={Object.fromEntries(readFirmLinks(b).map((l) => [l.kind, l.url]))} disabled={!canEdit} />
          <FormAlert />
          {canEdit && <SubmitButton pendingText="Kontrol ediliyor…">Bağlantıları kaydet</SubmitButton>}
          <p className="text-xs text-muted">WhatsApp, kısaltılmış bağlantı ve başka ilan siteleri kabul edilmez.</p>
        </ActionForm>
      </Card>
      <Card id="gorunum">
        <CardHeader title="Program görünümü" icon="LayoutGrid" />
        <ActionForm action={saveProgramView} keepValues className="space-y-4 px-5 pb-5">
          <p className="text-sm text-muted">Menü adları, örnekler, takvim düzeni ve sözleşme metni mesleğinize göre gelir. Görünümü değiştirmek kayıtlarınızı değiştirmez.</p>
          <Field label="Mesleğiniz" name="profession">
            <Select key={chosenProfession(b.settings) ?? ""} name="profession" defaultValue={chosenProfession(b.settings) ?? ""} disabled={!canEdit}>
              <option value="">Kategorime göre{chosenProfession(b.settings) ? "" : ` (${prof.label})`}</option>
              {PROFESSION_OPTIONS.map((p) => <option key={p.key} value={p.key}>{p.label}</option>)}
            </Select>
          </Field>
          <fieldset key={secondary.join()} disabled={!canEdit}>
            <legend className="text-sm font-medium text-ink">Menüde öne çıkan bölümler</legend>
            <p className="mb-2 text-xs text-muted">İşaretini kaldırdığınız bölüm silinmez, menünün en altındaki &quot;Diğer bölümler&quot; altına iner.</p>
            <div className="flex flex-wrap gap-2">
              {BUSINESS_NAV.filter((n) => OPTIONAL_MODULES.includes(n.href)).map((n) => (
                <label key={n.href} className={chip}><input type="checkbox" name="modules" value={n.href} defaultChecked={!secondary.includes(n.href)} className="size-4 accent-[var(--color-brand)]" />{prof.nav[n.href] ?? n.label}</label>
              ))}
            </div>
          </fieldset>
          <FormAlert />
          {canEdit && <SubmitButton>Görünümü kaydet</SubmitButton>}
        </ActionForm>
      </Card>
      <Card id="galeri">
        <CardHeader title="Fotoğraf galerisi ve kapak" icon="Image" />
        <div className="space-y-4 px-5 pb-5">
          <p className="text-sm text-muted">Profilinizde görünen gerçek iş fotoğraflarınız (en fazla 30). Yıldızlı fotoğraf profil kapağı olur; seçmezseniz ilk fotoğraf kullanılır. Büyük fotoğraflar yüklenirken otomatik olarak web boyutuna küçültülür.</p>
          {gallery.length > 0 ? (
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {gallery.map((g) => {
                const isCover = b.coverAssetId ? b.coverAssetId === g.id : g.id === gallery[0].id;
                return (
                  <li key={g.id} className="overflow-hidden rounded-xl ring-1 ring-line">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img {...mediaImg(g.id, "(min-width: 640px) 220px, 50vw")} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                    <div className="flex items-center justify-between gap-1 px-2 py-1.5 text-xs">
                      {isCover ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-brand"><Icon name="Star" className="size-3.5" />Kapak</span>
                      ) : canEdit ? (
                        <form action={setCoverPhoto}><input type="hidden" name="id" value={g.id} /><button className="inline-flex items-center gap-1 text-muted hover:text-brand"><Icon name="Star" className="size-3.5" />Kapak yap</button></form>
                      ) : <span />}
                      {canEdit && <form action={removeGalleryPhoto}><input type="hidden" name="id" value={g.id} /><button className="text-muted hover:text-red-700" aria-label="Fotoğrafı kaldır"><Icon name="Trash2" className="size-3.5" /></button></form>}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="rounded-xl bg-ivory px-4 py-3 text-sm text-muted ring-1 ring-line">Henüz galeri fotoğrafı yok. Fotoğraflı profiller çiftlerin karar vermesini kolaylaştırır.</p>
          )}
          {canEdit && gallery.length < 30 && (
            <ActionForm action={addGalleryPhotos} resetOnSuccess className="flex flex-wrap items-end gap-3">
              <Field label="Fotoğraf ekle" name="photos" hint="JPG, PNG veya WEBP · birden fazla seçebilirsiniz" className="min-w-0 flex-1"><FileInput direct={directUploadsEnabled()} optimize multiple name="photos" accept="image/jpeg,image/png,image/webp" required /></Field>
              <SubmitButton variant="soft">Yükle</SubmitButton>
              <div className="basis-full"><FormAlert /></div>
            </ActionForm>
          )}
        </div>
      </Card>
      <Card id="videolar">
        <CardHeader title="Video galerisi" icon="Video" />
        <ActionForm action={saveBusinessVideos} className="space-y-3 px-5 pb-5">
          <p className="text-sm text-muted">YouTube veya Vimeo&apos;daki tanıtım, düğün klibi ya da mekân turu videolarınızın bağlantısını her satıra bir tane yazın (en fazla {MAX_VIDEOS}). İsterseniz bağlantının sonuna <code>| başlık</code> ekleyin.</p>
          <Field label="Video bağlantıları" name="videos">
            <Textarea name="videos" rows={4} disabled={!canEdit} placeholder={"https://www.youtube.com/watch?v=… | Salon turu\nhttps://vimeo.com/…"} defaultValue={videos.map((v) => `${videoWatchUrl(v)}${v.title ? ` | ${v.title}` : ""}`).join("\n")} />
          </Field>
          {canEdit && <div className="flex items-center gap-3"><SubmitButton variant="soft" size="sm">Kaydet</SubmitButton><FormAlert /></div>}
        </ActionForm>
      </Card>
      <Card id="hizmetler">
        <CardHeader title="Hizmet dalları" icon="Tags" />
        <ActionForm action={saveBusinessCategories} keepValues className="space-y-3 px-5 pb-5">
          <p className="text-sm text-muted">
            Ana hizmetiniz: <strong className="text-ink">{categoryTree.flatMap((g) => g.children).find((c) => c.id === b.primaryCategoryId)?.name ?? "—"}</strong>. Başka hizmetler de veriyorsanız işaretleyin (en fazla {MAX_EXTRA_CATEGORIES}). O kategorilerin arama ve il sayfalarında da listelenir, onlara özel paket ve model ekleyebilirsiniz. Ana hizmeti değiştirmek için destek hattına yazın.
          </p>
          <fieldset disabled={!canEdit} className="max-h-80 space-y-3 overflow-y-auto rounded-xl p-3 ring-1 ring-line">
            <legend className="sr-only">Hizmet dalları</legend>
            {categoryTree.filter((g) => g.children.length > 0).map((g) => (
              <div key={g.id}>
                <p className="mb-1 text-xs font-semibold text-muted">{g.name}</p>
                <div className="grid gap-1 sm:grid-cols-2">
                  {g.children.map((c) => (
                    <label key={c.id} className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm hover:bg-powder-50">
                      <input type="checkbox" name="categoryIds" value={c.id} defaultChecked={extraIds.has(c.id) || c.id === b.primaryCategoryId} disabled={c.id === b.primaryCategoryId} className="accent-brand" />
                      {c.name}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </fieldset>
          <FormAlert />
          {canEdit && <SubmitButton variant="soft" size="sm">Kaydet</SubmitButton>}
        </ActionForm>
      </Card>
      <Card id="bolgeler">
        <CardHeader title="Hizmet bölgeleri" icon="Map" />
        <ActionForm action={saveServiceAreas} className="space-y-3 px-5 pb-5">
          <p className="text-sm text-muted">Hizmet verdiğiniz illeri seçin. Bu iller için yapılan aramalarda ve il sayfalarında listelenirsiniz. Firmanızın bulunduğu il her zaman dahildir.</p>
          <fieldset disabled={!canEdit} className="grid max-h-72 grid-cols-2 gap-1.5 overflow-y-auto rounded-xl p-1 ring-1 ring-line sm:grid-cols-4">
            <legend className="sr-only">İller</legend>
            {cities.map((c) => (
              <label key={c.id} className="flex items-center gap-2 rounded-lg px-2 py-1 text-sm hover:bg-powder-50">
                <input type="checkbox" name="cityIds" value={c.id} defaultChecked={areaIds.has(c.id) || c.id === b.cityId} disabled={c.id === b.cityId} className="accent-brand" />
                {c.name}
              </label>
            ))}
          </fieldset>
          {canEdit && <div className="flex items-center gap-3"><SubmitButton variant="soft" size="sm">Kaydet</SubmitButton><FormAlert /></div>}
        </ActionForm>
      </Card>
      <Card id="tarz">
        <CardHeader title="Tarz ve özellikler" icon="Palette" />
        <ActionForm action={saveBusinessStyle} className="space-y-4 px-5 pb-5">
          <p className="text-sm text-muted">
            Sizi en iyi anlatan en fazla 5 tarzı seçin. Çiftler aramada tarza göre filtreler; stil testi de bu bilgilerle öneri yapar. Önerilerde ücretli öne çıkarma yoktur, bu yüzden yalnızca gerçekten sunduğunuz tarzları seçin.
          </p>
          <fieldset disabled={!canEdit} className="flex flex-wrap gap-2">
            <legend className="sr-only">Tarzlar</legend>
            {Object.entries(STYLE_TAGS).map(([k, v]) => (
              <label key={k} className={chip}><input type="checkbox" name="styleTags" value={k} defaultChecked={b.styleTags.includes(k)} className="accent-brand" />{v}</label>
            ))}
          </fieldset>
          {bridal &&
            (Object.keys(GELINLIK_ATTRIBUTES) as (keyof typeof GELINLIK_ATTRIBUTES)[]).map((g) => (
              <fieldset key={g} disabled={!canEdit}>
                <legend className="mb-2 text-sm font-medium text-ink">{GELINLIK_ATTRIBUTES[g].label} <span className="font-normal text-muted">(koleksiyonunuzda olanlar)</span></legend>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(GELINLIK_ATTRIBUTES[g].options).map(([k, v]) => (
                    <label key={k} className={chip}><input type="checkbox" name={`attr_${g}`} value={k} defaultChecked={(b.attributes[g] ?? []).includes(k)} className="accent-brand" />{v}</label>
                  ))}
                </div>
              </fieldset>
            ))}
          {canEdit && <div className="flex items-center gap-3"><SubmitButton variant="soft" size="sm">Kaydet</SubmitButton><FormAlert /></div>}
        </ActionForm>
      </Card>
      <AccountSections viewer={ctx.viewer} />
    </div>
  );
}
