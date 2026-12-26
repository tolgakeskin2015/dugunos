import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { CityDistrictFields } from "@/components/home/district-select";
import { InviteResult } from "@/components/invite/invite-result";
import { InviteShare } from "@/components/invite/invite-share";
import { Gains, InviteHeader } from "@/components/invite/invite-tabs";
import { Stat } from "@/components/panel/module-tabs";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Label, Select, SubmitButton, inputClass } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { leafCategories } from "@/lib/categories";
import { REWARD_DAYS, isFeatured } from "@/lib/customer-invite";
import { formatDate } from "@/lib/dates";
import { env } from "@/lib/env";
import { formatPhone, inviteMessage, inviteUrl } from "@/lib/vendor-invite";
import { businessCreateInvite, businessDeleteInvite, businessSendInviteEmail } from "@/server/actions/vendor-invites";
import { requireBusiness } from "@/server/authz";
import { getCategoryTree, getCities } from "@/server/queries/public";

export const metadata = { title: "Firma Daveti" };

const GAINS = [
  { icon: "TrendingUp", title: `${REWARD_DAYS} gün öne çıkma`, text: "Davet ettiğiniz firma onaylanınca kendi ilinizin sayfalarında “Öne çıkan” bölümünde görünürsünüz. Her yeni firma süreyi uzatır." },
  { icon: "Handshake", title: "Karşılıklı öneri", text: "İki firma birbirinin profilinde “Birlikte çalıştığı işletmeler” arasında yer alır." },
  { icon: "Users", title: "Hazır ekip", text: "Çalıştığınız firmalar burada olunca aynı düğünü birlikte planlamak kolaylaşır." },
];

export default async function FirmInvitesPage() {
  const ctx = await requireBusiness();
  const canInvite = (ctx.role === "owner" || ctx.role === "manager") && ctx.business.status === "approved";
  if (!canInvite)
    return (
      <div className="mx-auto max-w-[1400px] space-y-5">
        <InviteHeader active="/isletme/davet/firma" />
        <Card><EmptyState icon="Hourglass" title={ctx.business.status === "approved" ? "Bu bölüm için yetkiniz yok" : "Davet, onaydan sonra açılır"} text={ctx.business.status === "approved" ? "Firma davetini işletme sahibi ve yöneticiler gönderebilir." : "İşletmeniz onaylanıp profiliniz yayına girince birlikte çalıştığınız firmaları davet edebilirsiniz."} /></Card>
      </div>
    );
  const [cities, tree, list, [home]] = await Promise.all([
    getCities(),
    getCategoryTree(),
    db
      .select({ inv: s.vendorInvites, category: s.categories.name, city: s.cities.name, district: s.districts.name, slug: s.businesses.slug, status: s.businesses.status })
      .from(s.vendorInvites)
      .leftJoin(s.categories, eq(s.categories.id, s.vendorInvites.categoryId))
      .leftJoin(s.cities, eq(s.cities.id, s.vendorInvites.cityId))
      .leftJoin(s.districts, eq(s.districts.id, s.vendorInvites.districtId))
      .leftJoin(s.businesses, eq(s.businesses.id, s.vendorInvites.businessId))
      .where(eq(s.vendorInvites.inviterBusinessId, ctx.businessId))
      .orderBy(desc(s.vendorInvites.createdAt))
      .limit(200),
    db.select({ name: s.cities.name }).from(s.cities).where(eq(s.cities.id, ctx.business.cityId)),
  ]);
  const until = ctx.business.featuredUntil;
  const featured = isFeatured(until);
  const joined = list.filter((x) => x.inv.registeredAt).length;
  const rewards = list.filter((x) => x.inv.rewardedAt).length;

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <InviteHeader active="/isletme/davet/firma" />
      <div className="stat-grid grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Stat label="Davet ettiğiniz firma" value={list.length} icon="Send" />
        <Stat label="Kaydolan firma" value={joined} icon="Store" tone="neutral" />
        <Stat label="Kazandığınız öne çıkma" value={`${rewards * REWARD_DAYS} gün`} icon="Gift" tone="success" hint={featured ? `${formatDate(until!)} tarihine kadar sürüyor` : undefined} />
      </div>
      {featured && (
        <p className="flex items-start gap-3 rounded-2xl bg-green-50 px-4 py-3 text-sm text-success ring-1 ring-green-200">
          <Icon name="BadgeCheck" className="mt-0.5 size-5 shrink-0" />
          <span><strong>{home?.name} sayfalarında öne çıkıyorsunuz.</strong> Süreniz {formatDate(until!)} tarihinde bitiyor; onaylanan her yeni firma {REWARD_DAYS} gün daha ekler.</span>
        </p>
      )}

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-5">
          <Card>
            <CardHeader title="Birlikte çalıştığınız firmayı davet edin" icon="Handshake" />
            <ActionForm action={businessCreateInvite} resetOnSuccess className="space-y-4 px-5 pb-5">
              <FormAlert />
              <InviteResult kind="vendor" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Firma adı" name="businessName"><Input name="businessName" required placeholder="Örn. Işık Fotoğraf" /></Field>
                <Field label="Yetkili adı" name="contactName" hint="(isteğe bağlı)"><Input name="contactName" /></Field>
                <Field label="Telefon" name="phone" hint="(WhatsApp için)"><Input name="phone" type="tel" placeholder="05xx xxx xx xx" /></Field>
                <Field label="E-posta" name="email" hint="(telefon yoksa gerekli)"><Input name="email" type="email" /></Field>
              </div>
              <Field label="Firmanın hizmeti" name="categoryId">
                <Select name="categoryId" defaultValue="">
                  <option value="">Seçin</option>
                  {tree.map((g) => (
                    <optgroup key={g.id} label={g.name}>
                      {leafCategories(g).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </optgroup>
                  ))}
                </Select>
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <CityDistrictFields cities={cities} defaultCity={ctx.business.cityId} selectClass={inputClass} cityLabel={<Label htmlFor="cityId">İl</Label>} districtLabel={<Label htmlFor="districtId">İlçe</Label>} />
              </div>
              <label className="flex items-start gap-2 text-sm"><input type="checkbox" name="sendEmail" className="mt-0.5 size-4 accent-brand" /> Davetiyeyi e-postayla da gönder</label>
              <SubmitButton pendingText="Hazırlanıyor…">Davetiyeyi hazırla</SubmitButton>
            </ActionForm>
          </Card>

          <Card>
            <CardHeader title={`Davet ettiğiniz firmalar (${list.length})`} icon="Store" action={{ label: "İş ortaklarım", href: "/isletme/is-ortaklari" }} />
            {list.length === 0 ? (
              <EmptyState compact icon="Send" title="Henüz firma davet etmediniz" text="En sık birlikte çalıştığınız fotoğrafçı, salon ya da organizasyon firmasıyla başlayın." />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {list.map(({ inv, category, city, district, slug, status }) => {
                  const url = inviteUrl(env.APP_URL, inv.code);
                  const text = inviteMessage({ code: inv.code, source: "business", businessName: inv.businessName, contactName: inv.contactName, inviterName: ctx.business.displayName, design: "foto" }, url);
                  return (
                    <li key={inv.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
                      <div className="min-w-52 flex-1">
                        <p className="font-semibold">{status === "approved" ? <Link href={`/firma/${slug}`} className="hover:text-brand">{inv.businessName}</Link> : inv.businessName}</p>
                        <p className="text-xs text-muted">{[category, district ?? city, inv.phone && formatPhone(inv.phone), inv.email].filter(Boolean).join(" · ")}</p>
                        <div className="mt-1.5 flex flex-wrap gap-1">
                          {inv.rewardedAt ? (
                            <Badge tone="success">Onaylandı, +{REWARD_DAYS} gün kazandınız</Badge>
                          ) : status === "approved" ? (
                            <Badge tone="success">Katıldı</Badge>
                          ) : inv.registeredAt ? (
                            <Badge tone="warning">Kaydoldu, onay bekliyor</Badge>
                          ) : inv.openedAt ? (
                            <Badge tone="brand">Davetiyeye baktı</Badge>
                          ) : (
                            <Badge tone="neutral">Henüz bakmadı</Badge>
                          )}
                          {inv.whatsappAt && <Badge tone="neutral">WhatsApp</Badge>}
                          {inv.emailSentAt && <Badge tone="neutral">E-posta gitti</Badge>}
                        </div>
                      </div>
                      {!inv.registeredAt && (
                        <div className="flex flex-wrap items-center gap-2">
                          <InviteShare compact code={inv.code} businessName={inv.businessName} phone={inv.phone} message={text} url={url} />
                          {inv.email && !inv.emailSentAt && (
                            <ActionForm action={businessSendInviteEmail} className="max-w-56 space-y-1">
                              <input type="hidden" name="code" value={inv.code} />
                              <SubmitButton size="sm" variant="soft" pendingText="Gönderiliyor…">E-posta gönder</SubmitButton>
                              <FormAlert />
                            </ActionForm>
                          )}
                          <form action={businessDeleteInvite}><input type="hidden" name="id" value={inv.id} /><ConfirmButton question="Davet silinsin mi? Gönderdiğiniz bağlantı çalışmaz." className="rounded-full px-3 py-1.5 text-xs font-semibold text-muted hover:bg-red-50 hover:text-red-700">Sil</ConfirmButton></form>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </Card>
        </div>
        <div className="space-y-5">
          <Gains title="Size ne kazandırır?" items={GAINS} />
          <Card>
            <CardHeader title="Nasıl işler?" icon="Info" />
            <ol className="list-decimal space-y-2 px-5 pb-5 pl-10 text-sm text-ink/85">
              <li>Davetiyeyi WhatsApp&apos;tan ya da e-postayla gönderirsiniz.</li>
              <li>Firma bağlantıdan ücretsiz kaydolur ve belgesini yükler.</li>
              <li>Ekibimiz firmayı onaylayınca {REWARD_DAYS} gününüz kendiliğinden başlar; süreniz varsa üstüne eklenir.</li>
              <li>İş ortaklığı önerisi firmaya gider; kabul edince profillerinizde birbirinizi gösterirsiniz.</li>
            </ol>
            <p className="border-t border-line px-5 py-4 text-xs leading-5 text-muted">Kendi ikinci firmanız ya da aynı vergi numarası, telefon veya e-postayla açılan hesaplar ödül kazandırmaz. Ödül, olağan arama sıralamasını değiştirmez; ayrı bir bölümde gösterilir ve satılmaz. Firma kartınızda da &quot;Öne çıkan&quot; etiketi görünür; ayrı bölüm, listede en az dört firma olan sayfalarda açılır.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
