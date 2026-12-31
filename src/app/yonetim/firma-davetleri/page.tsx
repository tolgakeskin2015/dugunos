import Link from "next/link";
import { and, desc, eq, isNotNull, isNull, type SQL } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { db } from "@/db";
import * as s from "@/db/schema";
import { CityDistrictFields } from "@/components/home/district-select";
import { InviteShare } from "@/components/invite/invite-share";
import { Badge } from "@/components/ui/badge";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Label, Select, SubmitButton, Textarea, inputClass } from "@/components/ui/form";
import { formatDate } from "@/lib/dates";
import { env } from "@/lib/env";
import { INVITE_DESIGNS, formatPhone, inviteMessage, inviteSource, inviteUrl, isInviteDesign } from "@/lib/vendor-invite";
import { adminCreateInvite, adminDeleteInvite, adminImportInvites, adminSendInvite, adminSendPending } from "@/server/actions/vendor-invites";
import { hasWaitingRequest } from "@/server/directory-requests";
import { requireAdmin } from "@/server/authz";
import { leafCategories } from "@/lib/categories";
import { getCategoryTree, getCities } from "@/server/queries/public";
import { DAILY_INVITE_EMAIL_LIMIT, inviteStats, invitesEmailedToday } from "@/server/vendor-invites";

export const metadata = { title: "Firma Davetleri" };
export const dynamic = "force-dynamic";

const inviter = alias(s.businesses, "inviter_business");

const FILTERS = {
  "": "Tümü",
  bekleyen: "E-posta gönderilmedi",
  acildi: "Açıldı",
  kaydoldu: "Kaydoldu",
  cift: "Çiftlerin davetleri",
  firma: "Firmaların davetleri",
} as const;

function DesignPicker() {
  return (
    <div>
      <Label>Davetiye tasarımı</Label>
      <div className="mt-1 grid grid-cols-3 gap-3">
        {Object.entries(INVITE_DESIGNS).map(([k, d], i) => (
          <label key={k} className="cursor-pointer rounded-2xl border border-line p-2 text-center text-xs has-[:checked]:border-brand has-[:checked]:ring-2 has-[:checked]:ring-brand/20">
            <input type="radio" name="design" value={k} defaultChecked={i === 0} className="sr-only" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/og/ornek-${k}.jpg`} width={480} height={480} alt={d.label} loading="lazy" className="aspect-square w-full rounded-xl bg-powder object-cover" />
            <span className="mt-1.5 block font-semibold">{d.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export default async function VendorInvitesAdmin({ searchParams }: { searchParams: Promise<{ durum?: string }> }) {
  await requireAdmin("admin.businesses.manage");
  const { durum = "" } = await searchParams;
  const where: SQL[] = [];
  if (durum === "bekleyen") where.push(isNull(s.vendorInvites.emailSentAt), isNull(s.vendorInvites.registeredAt));
  if (durum === "acildi") where.push(isNotNull(s.vendorInvites.openedAt));
  if (durum === "kaydoldu") where.push(isNotNull(s.vendorInvites.registeredAt));
  if (durum === "cift") where.push(eq(s.vendorInvites.source, "couple"));
  if (durum === "firma") where.push(eq(s.vendorInvites.source, "business"));

  const [stats, today, cities, tree, list] = await Promise.all([
    inviteStats(),
    invitesEmailedToday(),
    getCities(),
    getCategoryTree(),
    db
      .select({ inv: s.vendorInvites, category: s.categories.name, city: s.cities.name, district: s.districts.name, couple: s.couples.displayName, bizSlug: s.businesses.slug, inviter: inviter.displayName, requested: hasWaitingRequest })
      .from(s.vendorInvites)
      .leftJoin(s.categories, eq(s.categories.id, s.vendorInvites.categoryId))
      .leftJoin(s.cities, eq(s.cities.id, s.vendorInvites.cityId))
      .leftJoin(s.districts, eq(s.districts.id, s.vendorInvites.districtId))
      .leftJoin(s.couples, eq(s.couples.id, s.vendorInvites.coupleId))
      .leftJoin(s.businesses, eq(s.businesses.id, s.vendorInvites.businessId))
      .leftJoin(inviter, eq(inviter.id, s.vendorInvites.inviterBusinessId))
      .where(where.length ? and(...where) : undefined)
      .orderBy(desc(s.vendorInvites.createdAt))
      .limit(300),
  ]);
  const base = env.APP_URL;
  const rate = (n: number) => (stats.total ? ` · %${Math.round((n / stats.total) * 100)}` : "");

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Firma Davetleri</h1>
        <p className="mt-1 max-w-3xl text-sm text-muted">
          Henüz DüğünOS&apos;ta olmayan firmalara, adları ve kategorileri otomatik yazılmış görsel davetiye gönderin. Her firmaya kişiye özel bir bağlantı ve QR kod verilir; bağlantıyla gelen firmanın kayıt formu önceden dolar.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {[
          ["Toplam davet", stats.total, ""],
          ["E-posta gönderildi", stats.emailed, rate(stats.emailed)],
          ["WhatsApp'tan paylaşıldı", stats.whatsapp, rate(stats.whatsapp)],
          ["Açıldı", stats.opened, rate(stats.opened)],
          ["Kaydoldu", stats.registered, rate(stats.registered)],
        ].map(([l, n, r]) => (
          <Card key={l as string} className="p-4">
            <p className="text-xs text-muted">{l}</p>
            <p className="mt-1 font-display text-2xl font-semibold text-plum">{n}<span className="text-sm font-normal text-muted">{r}</span></p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-display text-xl font-semibold text-plum">Tek firma davet et</h2>
          <ActionForm action={adminCreateInvite} resetOnSuccess className="mt-4 space-y-4">
            <FormAlert />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Firma adı" name="businessName"><Input name="businessName" required placeholder="Örn. Zeynep Düğün Salonu" /></Field>
              <Field label="Yetkili adı" name="contactName" hint="(isteğe bağlı)"><Input name="contactName" /></Field>
              <Field label="E-posta" name="email" hint="(e-posta ile göndermek için)"><Input name="email" type="email" /></Field>
              <Field label="Telefon" name="phone" hint="(WhatsApp için)"><Input name="phone" type="tel" placeholder="05xx xxx xx xx" /></Field>
            </div>
            <Field label="Kategori" name="categoryId">
              <Select name="categoryId" defaultValue="">
                <option value="">Kategori seçin</option>
                {tree.map((g) => (
                  <optgroup key={g.id} label={g.name}>
                    {leafCategories(g).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </optgroup>
                ))}
              </Select>
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <CityDistrictFields cities={cities} selectClass={inputClass} cityLabel={<Label htmlFor="cityId">İl</Label>} districtLabel={<Label htmlFor="districtId">İlçe</Label>} />
            </div>
            <DesignPicker />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="sendEmail" className="size-4 accent-brand" /> E-posta adresi varsa davetiyeyi hemen e-postayla gönder (adresi İYS&apos;de denetlediyseniz)</label>
            <SubmitButton pendingText="Oluşturuluyor…">Davetiyeyi oluştur</SubmitButton>
          </ActionForm>
        </Card>

        <Card className="p-5">
          <h2 className="font-display text-xl font-semibold text-plum">Toplu davet (liste ya da CSV)</h2>
          <p className="mt-1 text-sm text-muted">
            Excel&apos;den kopyalayıp yapıştırın ya da CSV dosyası seçin. Sütun sırası: <strong>firma, yetkili, e-posta, telefon, kategori, il, ilçe</strong>. İlk satırda bu başlıklar varsa sıra serbesttir. Kayıtlı ya da daha önce davet edilmiş firmalar atlanır.
          </p>
          <ActionForm action={adminImportInvites} resetOnSuccess className="mt-4 space-y-4">
            <FormAlert />
            <Field label="Firma listesi" name="rows">
              <Textarea name="rows" rows={6} placeholder={"firma;yetkili;e-posta;telefon;kategori;il;ilçe\nZeynep Düğün Salonu;Zeynep Yılmaz;info@ornek.com;0532 000 00 00;Düğün salonu;İstanbul;Kadıköy"} className="font-mono text-xs" />
            </Field>
            <Field label="ya da CSV dosyası" name="file"><input type="file" name="file" accept=".csv,.txt,text/csv,text/plain" className="text-sm" /></Field>
            <DesignPicker />
            <p className="text-sm text-muted">Liste e-postaları hemen gitmez: önce adresler İYS&apos;de denetlenir, sonra sırayla gönderilir. <Link href="/yonetim/otomatik/tanitim" className="font-semibold text-brand hover:underline">Tanıtım ve Davet ekranı</Link></p>
            <SubmitButton pendingText="Ekleniyor…">Listeyi ekle</SubmitButton>
          </ActionForm>
        </Card>
      </div>

      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {Object.entries(FILTERS).map(([k, l]) => (
              <Link key={k} href={k ? `?durum=${k}` : "?"} className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${durum === k ? "bg-plum text-white" : "border border-line bg-white hover:border-brand"}`}>{l}</Link>
            ))}
          </div>
          <ActionForm action={adminSendPending} className="flex flex-wrap items-center gap-3">
            <FormAlert />
            <span className="text-xs text-muted">Bugün gönderilen: {today}/{DAILY_INVITE_EMAIL_LIMIT}</span>
            <SubmitButton size="sm" pendingText="Gönderiliyor…">İYS onaylı bekleyenleri gönder</SubmitButton>
          </ActionForm>
        </div>
        {list.length === 0 ? (
          <EmptyState icon="MailOpen" title="Henüz davet yok" text="Yukarıdan tek bir firma ya da bir liste ekleyin." />
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="card-table w-full min-w-[1100px] text-sm">
              <thead>
                <tr className="border-b border-line text-left text-muted">
                  <th className="py-2 font-medium">Firma</th><th className="font-medium">Kategori / Bölge</th><th className="font-medium">Durum</th><th className="font-medium">Paylaş</th><th />
                </tr>
              </thead>
              <tbody>
                {list.map(({ inv, category, city, district, couple, bizSlug, inviter: inviterName, requested }) => {
                  const url = inviteUrl(base, inv.code);
                  const view = { code: inv.code, source: inviteSource(inv.source), businessName: inv.businessName, contactName: inv.contactName, categoryName: category, cityName: city, districtName: district, coupleName: couple, inviterName, requested, design: isInviteDesign(inv.design) ? inv.design : ("foto" as const) };
                  return (
                    <tr key={inv.id} className="border-b border-line/60 align-top">
                      <td className="py-3 pr-3">
                        <Link href={`/d/${inv.code}`} target="_blank" className="font-semibold hover:text-brand">{inv.businessName}</Link>
                        <span className="block text-xs text-muted">{[inv.contactName, inv.email, inv.phone && formatPhone(inv.phone)].filter(Boolean).join(" · ") || "İletişim bilgisi yok"}</span>
                        {inv.source === "couple" && <span className="mt-1 block text-xs text-brand">Çift davet etti: {couple}</span>}
                        {inv.source === "business" && <span className="mt-1 block text-xs text-brand">Firma davet etti: {inviterName}{inv.rewardedAt ? " (30 gün öne çıkma verildi)" : ""}</span>}
                        <span className="block text-xs text-muted">{formatDate(inv.createdAt, { day: "numeric", month: "short", year: "numeric" })}</span>
                      </td>
                      <td data-label="Kategori / Bölge" className="pr-3 pt-3">{category ?? "—"}<span className="block text-xs text-muted">{[district, city].filter(Boolean).join(", ") || "—"}</span></td>
                      <td data-label="Durum" className="pr-3 pt-3">
                        <div className="flex flex-wrap gap-1">
                          {inv.registeredAt ? <Badge tone="success">Kaydoldu</Badge> : inv.openedAt ? <Badge tone="brand">Açıldı ({inv.openCount})</Badge> : <Badge tone="neutral">Açılmadı</Badge>}
                          {inv.emailSentAt && <Badge tone="neutral">E-posta</Badge>}
                          {inv.iysStatus && <Badge tone={inv.iysStatus === "ret" ? "danger" : "success"}>{inv.iysStatus === "ret" ? "İYS ret" : "İYS onaylı"}</Badge>}
                          {inv.whatsappAt && <Badge tone="neutral">WhatsApp</Badge>}
                        </div>
                        {inv.emailError && <span className="mt-1 block max-w-64 text-xs text-red-700">{inv.emailError}</span>}
                        {bizSlug && <Link href={`/firma/${bizSlug}`} className="mt-1 block text-xs font-semibold text-brand">Firma profili</Link>}
                      </td>
                      <td data-label="Paylaş" className="pt-2.5">
                        {!inv.registeredAt && <InviteShare compact code={inv.code} businessName={inv.businessName} phone={inv.phone} message={inviteMessage(view, url)} url={url} />}
                      </td>
                      <td className="pt-2.5 text-right">
                        <div className="flex justify-end gap-2">
                          {inv.email && !inv.registeredAt && (
                            <ActionForm action={adminSendInvite} className="max-w-56 space-y-1">
                              <input type="hidden" name="code" value={inv.code} />
                              <SubmitButton size="sm" variant="soft" pendingText="Gönderiliyor…">{inv.emailSentAt ? "Tekrar e-posta" : "E-posta gönder"}</SubmitButton>
                              <FormAlert />
                            </ActionForm>
                          )}
                          <form action={adminDeleteInvite}>
                            <input type="hidden" name="id" value={inv.id} />
                            <ConfirmButton question="Davet silinsin mi?" className="rounded-full px-3 py-1.5 text-xs font-semibold text-muted hover:bg-red-50 hover:text-red-700">Sil</ConfirmButton>
                          </form>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
