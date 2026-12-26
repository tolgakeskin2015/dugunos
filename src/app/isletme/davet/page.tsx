import Link from "next/link";
import { and, desc, eq, ne } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { InviteResult } from "@/components/invite/invite-result";
import { InviteShare } from "@/components/invite/invite-share";
import { Gains, InviteHeader } from "@/components/invite/invite-tabs";
import { Stat } from "@/components/panel/module-tabs";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { INVITE_PATH, customerInviteMessage, customerInviteUrl } from "@/lib/customer-invite";
import { formatDate } from "@/lib/dates";
import { env } from "@/lib/env";
import { formatPhone } from "@/lib/vendor-invite";
import { createCustomerInvite, deleteCustomerInvite, emailCustomerInvite } from "@/server/actions/customer-invites";
import { requireBusiness } from "@/server/authz";
import { customerInviteStats, generalInvite, uninvitedCustomers } from "@/server/customer-invites";

export const metadata = { title: "Müşteri Daveti" };

const GAINS = [
  { icon: "Star", title: "Doğrulanmış değerlendirme", text: "Rezervasyonu çiftin hesabına bağlayın; hizmet tamamlanınca profilinize gerçek yorum yazabilsin." },
  { icon: "HeartHandshake", title: "Sizi hatırlatan bir hediye", text: "Davetiyede firmanızın adı ve logosu öndedir. Çift, ücretsiz planlama araçlarını sizden almış olur." },
  { icon: "MessageSquare", title: "Tek yerden iletişim", text: "Rezervasyon, ödeme planı ve mesajlar aynı yerde kalır; aynı soruyu tekrar tekrar yanıtlamazsınız." },
];

export default async function CustomerInvitesPage({ searchParams }: { searchParams: Promise<{ musteri?: string }> }) {
  const ctx = await requireBusiness();
  if (ctx.business.status !== "approved" || ctx.role === "accountant")
    return (
      <div className="mx-auto max-w-[1400px] space-y-5">
        <InviteHeader active="/isletme/davet" />
        <Card><EmptyState icon="Hourglass" title={ctx.role === "accountant" ? "Bu bölüm için yetkiniz yok" : "Davet, onaydan sonra açılır"} text={ctx.role === "accountant" ? "Davetleri işletme sahibi, yönetici ve personel gönderebilir." : "Davetiyede profilinizin bağlantısı yer alır. İşletmeniz onaylanıp profiliniz yayına girince buradan davet gönderebilirsiniz."} /></Card>
      </div>
    );

  const { musteri } = await searchParams;
  const [stats, open, list, waiting, [picked]] = await Promise.all([
    customerInviteStats(ctx.businessId),
    generalInvite(ctx.businessId, ctx.viewer.id),
    db.select().from(s.customerInvites).where(and(eq(s.customerInvites.businessId, ctx.businessId), ne(s.customerInvites.kind, "general"))).orderBy(desc(s.customerInvites.createdAt)).limit(200),
    uninvitedCustomers(ctx.businessId),
    musteri && /^[0-9a-f-]{36}$/.test(musteri) ? db.select().from(s.customers).where(and(eq(s.customers.id, musteri), eq(s.customers.businessId, ctx.businessId))) : Promise.resolve([]),
  ]);
  const firmName = ctx.business.displayName;
  const openUrl = customerInviteUrl(env.APP_URL, open.code);
  const messageFor = (inv: (typeof list)[number]) => customerInviteMessage({ code: inv.code, general: false, firmName, fullName: inv.fullName, partnerName: inv.partnerName }, customerInviteUrl(env.APP_URL, inv.code));

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <InviteHeader active="/isletme/davet" />
      <div className="stat-grid grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Stat label="Hazırlanan davet" value={stats.sent} icon="Send" />
        <Stat label="Davetiyeye bakan" value={stats.opened} icon="MailOpen" tone="neutral" />
        <Stat label="Katılan çift" value={stats.joined} icon="HeartHandshake" tone="success" hint="Genel bağlantıdan gelenler dahil" />
      </div>

      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-5">
          <Card id="yeni">
            <CardHeader title="Müşterinize davetiye hazırlayın" icon="Heart" />
            {/* key: listeden başka müşteri seçilince alanlar yeniden dolsun */}
            <ActionForm key={picked?.id ?? "yeni"} action={createCustomerInvite} resetOnSuccess className="space-y-4 px-5 pb-5">
              <FormAlert />
              <InviteResult kind="customer" />
              {picked && <input type="hidden" name="customerId" value={picked.id} />}
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Müşterinizin adı" name="fullName"><Input name="fullName" required defaultValue={picked?.fullName ?? ""} placeholder="Örn. Elif Yılmaz" /></Field>
                <Field label="Eşinin adı" name="partnerName" hint="(davetiyede birlikte yazılır)"><Input name="partnerName" defaultValue={picked?.partnerName ?? ""} placeholder="Örn. Ahmet" /></Field>
                <Field label="Telefon" name="phone" hint="(WhatsApp için)"><Input name="phone" type="tel" defaultValue={picked?.phone ?? ""} placeholder="05xx xxx xx xx" /></Field>
                <Field label="E-posta" name="email" hint="(isteğe bağlı)"><Input name="email" type="email" defaultValue={picked?.email ?? ""} /></Field>
              </div>
              <div className="space-y-2.5 text-sm">
                {!picked && <label className="flex items-start gap-2"><input type="checkbox" name="addCustomer" defaultChecked className="mt-0.5 size-4 accent-brand" /> Müşteri listeme de ekle</label>}
                <label className="flex items-start gap-2"><input type="checkbox" name="sendEmail" className="mt-0.5 size-4 accent-brand" /> Davetiyeyi e-postayla da gönder</label>
                <Field label="" name="confirm" className="[&>label]:hidden">
                  <span className="flex items-start gap-2"><input type="checkbox" id="confirm" name="confirm" aria-label="Müşterim olduğunu onaylıyorum" className="mt-0.5 size-4 accent-brand" /> <span>Bu kişi müşterim ve benden e-posta almayı kabul etti <span className="text-muted">(e-posta için gerekli)</span></span></span>
                </Field>
              </div>
              <SubmitButton pendingText="Hazırlanıyor…">Davetiyeyi hazırla</SubmitButton>
            </ActionForm>
          </Card>

          {waiting.length > 0 && (
            <Card>
              <CardHeader title="Listenizden davet edin" icon="UserPlus" action={{ label: "Tüm müşteriler", href: "/isletme/musteriler" }} />
              <ul className="flex flex-wrap gap-2 px-5 pb-5">
                {waiting.map((c) => (
                  <li key={c.id}>
                    <Link href={`/isletme/davet?musteri=${c.id}#yeni`} aria-current={picked?.id === c.id || undefined} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium hover:border-brand hover:text-brand aria-[current]:border-brand aria-[current]:bg-powder-50 aria-[current]:text-brand">{c.fullName}{c.partnerName ? ` & ${c.partnerName}` : ""}</Link>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <Card>
            <CardHeader title={`Davet ettiğiniz çiftler (${list.length})`} icon="Users" />
            {list.length === 0 ? (
              <EmptyState compact icon="Send" title="Henüz davet göndermediniz" text="İlk davetiyeyi yukarıdaki formdan bir dakikada hazırlayabilirsiniz." />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {list.map((inv) => (
                  <li key={inv.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
                    <div className="min-w-52 flex-1">
                      <p className="font-semibold">
                        {inv.customerId ? <Link href={`/isletme/musteriler/${inv.customerId}`} className="hover:text-brand">{inv.fullName}</Link> : inv.fullName}
                        {inv.partnerName && <span className="font-normal text-muted"> & {inv.partnerName}</span>}
                      </p>
                      <p className="text-xs text-muted">{[inv.phone && formatPhone(inv.phone), inv.email, formatDate(inv.createdAt, { day: "numeric", month: "short" })].filter(Boolean).join(" · ")}</p>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {inv.registeredAt ? <Badge tone="success">Katıldı</Badge> : inv.openedAt ? <Badge tone="brand">Davetiyeye baktı</Badge> : <Badge tone="neutral">Henüz bakmadı</Badge>}
                        {inv.kind === "link" && <Badge tone="neutral">Genel bağlantı</Badge>}
                        {inv.whatsappAt && <Badge tone="neutral">WhatsApp</Badge>}
                        {inv.emailSentAt && <Badge tone="neutral">E-posta gitti</Badge>}
                      </div>
                      {inv.emailError && !inv.emailSentAt && <p className="mt-1 text-xs text-red-700">{inv.emailError}</p>}
                    </div>
                    {inv.registeredAt ? (
                      <Link href="/isletme/takvim" className="text-sm font-semibold text-brand hover:underline">Rezervasyonunu hesabına bağla</Link>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <InviteShare compact kind="customer" code={inv.code} businessName={inv.fullName} phone={inv.phone} message={messageFor(inv)} url={customerInviteUrl(env.APP_URL, inv.code)} />
                        {inv.email && !inv.emailSentAt && (
                          <ActionForm action={emailCustomerInvite} className="max-w-56 space-y-1">
                            <input type="hidden" name="code" value={inv.code} />
                            <SubmitButton size="sm" variant="soft" pendingText="Gönderiliyor…">E-posta gönder</SubmitButton>
                            <FormAlert />
                          </ActionForm>
                        )}
                        <form action={deleteCustomerInvite}><input type="hidden" name="id" value={inv.id} /><ConfirmButton question="Davet silinsin mi? Gönderdiğiniz bağlantı çalışmaz." className="rounded-full px-3 py-1.5 text-xs font-semibold text-muted hover:bg-red-50 hover:text-red-700">Sil</ConfirmButton></form>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>

        <div className="space-y-5">
          <Gains title="Size ne kazandırır?" items={GAINS} />
          <Card>
            <CardHeader title="Herkese açık davetiyeniz" icon="Share2" />
            <div className="space-y-4 px-5 pb-5">
              <p className="text-sm text-muted">İsim yazmadan paylaşın: WhatsApp durumunuza, Instagram hikâyenize koyun ya da QR kodunu çıktı alıp masanıza bırakın.</p>
              <Link href={`${INVITE_PATH}/${open.code}`} target="_blank" className="block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${INVITE_PATH}/${open.code}/gorsel?boyut=kare`} alt={`${firmName} genel davetiyesi`} width={1080} height={1080} loading="lazy" className="aspect-square w-full rounded-2xl bg-powder ring-1 ring-line" />
              </Link>
              <InviteShare compact kind="customer" code={open.code} businessName={firmName} message={customerInviteMessage({ code: open.code, general: true, firmName }, openUrl)} url={openUrl} />
            </div>
          </Card>
          <p className="px-1 text-xs leading-5 text-muted">Katılan çiftin yalnızca adını ve daveti kabul ettiğini görürsünüz. Bütçesi, misafir listesi ve iletişim bilgileri size açılmaz.</p>
        </div>
      </div>
    </div>
  );
}
