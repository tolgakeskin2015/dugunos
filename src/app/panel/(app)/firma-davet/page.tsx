import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { CityDistrictFields } from "@/components/home/district-select";
import { InviteShare } from "@/components/invite/invite-share";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Label, Select, SubmitButton, inputClass } from "@/components/ui/form";
import { env } from "@/lib/env";
import { INVITE_BENEFITS, inviteMessage, inviteUrl, isInviteDesign } from "@/lib/vendor-invite";
import { coupleCreateInvite, coupleDeleteInvite, coupleSendInviteEmail } from "@/server/actions/vendor-invites";
import { requireCouple } from "@/server/authz";
import { leafCategories } from "@/lib/categories";
import { isDirectorySlug } from "@/lib/directory";
import { getDirectoryFirm } from "@/server/queries/directory";
import { getCategoryTree, getCities } from "@/server/queries/public";

export const metadata = { title: "Firmamı Davet Et" };

export default async function CoupleVendorInvites({ searchParams }: { searchParams: Promise<{ kayit?: string }> }) {
  const { kayit } = await searchParams;
  const listing = isDirectorySlug(kayit) ? await getDirectoryFirm(kayit) : null;
  const ctx = await requireCouple();
  const [project] = ctx.projectId ? await db.select({ cityId: s.weddingProjects.cityId }).from(s.weddingProjects).where(eq(s.weddingProjects.id, ctx.projectId)) : [];
  const [cities, tree, list] = await Promise.all([
    getCities(),
    getCategoryTree(),
    db
      .select({ inv: s.vendorInvites, category: s.categories.name, city: s.cities.name, district: s.districts.name, bizSlug: s.businesses.slug, bizStatus: s.businesses.status })
      .from(s.vendorInvites)
      .leftJoin(s.categories, eq(s.categories.id, s.vendorInvites.categoryId))
      .leftJoin(s.cities, eq(s.cities.id, s.vendorInvites.cityId))
      .leftJoin(s.districts, eq(s.districts.id, s.vendorInvites.districtId))
      .leftJoin(s.businesses, eq(s.businesses.id, s.vendorInvites.businessId))
      .where(eq(s.vendorInvites.coupleId, ctx.coupleId))
      .orderBy(desc(s.vendorInvites.createdAt))
      .limit(100),
  ]);
  const canEdit = ctx.role === "partner" || ctx.canEdit;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Firmamı Davet Et</h1>
        <p className="mt-1 max-w-3xl text-sm text-muted">
          Anlaştığınız ya da görüştüğünüz firma DüğünOS&apos;ta değil mi? Adınızla hazırlanan görsel davetiyeyi WhatsApp&apos;tan gönderin. Firma katılınca teklif, rezervasyon, ödeme ve sözleşmeyi tek yerden birlikte takip edersiniz. Davet etmek ücretsizdir.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="p-5">
          {canEdit ? (
            <ActionForm action={coupleCreateInvite} resetOnSuccess className="space-y-4">
              <FormAlert />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Firma adı" name="businessName"><Input name="businessName" required defaultValue={listing?.name} placeholder="Örn. Işık Fotoğraf" /></Field>
                <Field label="Yetkili adı" name="contactName" hint="(isteğe bağlı)"><Input name="contactName" /></Field>
                <Field label="Telefon" name="phone" hint="(WhatsApp için)"><Input name="phone" type="tel" placeholder="05xx xxx xx xx" /></Field>
                <Field label="E-posta" name="email" hint="(isteğe bağlı)"><Input name="email" type="email" /></Field>
              </div>
              <Field label="Firmanın hizmeti" name="categoryId">
                <Select name="categoryId" defaultValue={listing?.categoryId ?? ""}>
                  <option value="">Seçin</option>
                  {tree.map((g) => (
                    <optgroup key={g.id} label={g.name}>
                      {leafCategories(g).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </optgroup>
                  ))}
                </Select>
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <CityDistrictFields cities={cities} defaultCity={listing?.cityId ?? project?.cityId ?? undefined} defaultDistrict={listing?.districtId} selectClass={inputClass} cityLabel={<Label htmlFor="cityId">İl</Label>} districtLabel={<Label htmlFor="districtId">İlçe</Label>} />
              </div>
              <input type="hidden" name="design" value="foto" />
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="sendEmail" className="size-4 accent-brand" /> E-posta adresi yazdıysam davetiyeyi e-postayla da gönder</label>
              <SubmitButton pendingText="Hazırlanıyor…">Davetiyeyi hazırla</SubmitButton>
            </ActionForm>
          ) : (
            <p className="text-sm text-muted">Firma davet etmek için düzenleme yetkisi gerekir.</p>
          )}
        </Card>
        <Card className="p-5 text-sm">
          <p className="font-semibold text-plum">Firmaya ne gider?</p>
          <p className="mt-1 text-muted">&quot;Müşteriniz {ctx.coupleName} sizi davet ediyor&quot; yazan, firmanın adı ve hizmetiyle hazırlanmış bir görsel ve kişiye özel kayıt bağlantısı.</p>
          <ul className="mt-3 space-y-1.5">
            {INVITE_BENEFITS.map((b) => <li key={b.title}><strong>{b.title}</strong> {b.text}</li>)}
          </ul>
        </Card>
      </div>

      <Card className="p-5">
        <h2 className="font-display text-xl font-semibold text-plum">Davet ettiğim firmalar</h2>
        {list.length === 0 ? (
          <EmptyState compact icon="Send" title="Henüz firma davet etmediniz" />
        ) : (
          <ul className="mt-3 divide-y divide-line">
            {list.map(({ inv, category, city, district, bizSlug, bizStatus }) => {
              const url = inviteUrl(env.APP_URL, inv.code);
              const view = { code: inv.code, source: "couple" as const, businessName: inv.businessName, contactName: inv.contactName, categoryName: category, cityName: city, districtName: district, coupleName: ctx.coupleName, design: isInviteDesign(inv.design) ? inv.design : ("foto" as const) };
              return (
                <li key={inv.id} className="flex flex-wrap items-center gap-4 py-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/d/${inv.code}/gorsel?boyut=kare`} alt="" loading="lazy" className="size-20 rounded-xl bg-powder object-cover" />
                  <div className="min-w-48 flex-1">
                    <p className="font-semibold">{inv.businessName}</p>
                    <p className="text-xs text-muted">{[category, district ?? city].filter(Boolean).join(" · ") || "—"}</p>
                    <div className="mt-1 flex flex-wrap gap-1">
                      {inv.registeredAt ? <Badge tone="success">Katıldı</Badge> : inv.openedAt ? <Badge tone="brand">Davetiyeye baktı</Badge> : <Badge tone="neutral">Henüz bakmadı</Badge>}
                      {inv.emailSentAt && <Badge tone="neutral">E-posta gitti</Badge>}
                    </div>
                    {bizSlug && bizStatus === "approved" && <Link href={`/firma/${bizSlug}`} className="mt-1 inline-block text-xs font-semibold text-brand">Firma profilini gör</Link>}
                  </div>
                  {!inv.registeredAt && canEdit && (
                    <div className="flex flex-wrap items-center gap-2">
                      <InviteShare compact code={inv.code} businessName={inv.businessName} phone={inv.phone} message={inviteMessage(view, url)} url={url} />
                      {inv.email && !inv.emailSentAt && (
                        <form action={coupleSendInviteEmail}><input type="hidden" name="code" value={inv.code} /><button className="rounded-full bg-powder px-3 py-1.5 text-xs font-semibold text-plum hover:bg-brand hover:text-white">E-posta gönder</button></form>
                      )}
                      <form action={coupleDeleteInvite}><input type="hidden" name="id" value={inv.id} /><button className="rounded-full px-3 py-1.5 text-xs font-semibold text-muted hover:bg-red-50 hover:text-red-700">Sil</button></form>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}
