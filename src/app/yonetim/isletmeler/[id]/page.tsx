import Link from "next/link";
import { notFound } from "next/navigation";
import { and, count, desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { auditLabel } from "@/lib/audit-labels";
import { formatDate, formatTime, todayISO } from "@/lib/dates";
import { FIRM_LINKS, firmLinkText, readFirmLinks } from "@/lib/firm-links";
import { linkClicks } from "@/server/link-clicks";
import { addDays } from "@/server/otomatik/traffic";
import { BUSINESS_ROLE_LABELS } from "@/lib/permissions";
import { reviewBusiness } from "@/server/actions/admin";
import { requireAdmin } from "@/server/authz";
import { BusinessStatusForm } from "../status-form";

export const metadata = { title: "Firma Ayrıntısı" };
const STATUS = { pending: ["Onay bekliyor", "warning"], approved: ["Onaylı", "success"], rejected: ["Reddedildi", "neutral"], suspended: ["Askıda", "danger"] } as const;
const DOC: Record<string, string> = { faaliyet_belgesi: "Faaliyet belgesi", vergi_levhasi: "Vergi levhası", turizm_belgesi: "Turizm belgesi", diger: "Diğer" };

export default async function BusinessDetail({ params }: { params: Promise<{ id: string }> }) {
  const { perms } = await requireAdmin("admin.businesses.manage");
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [row] = await db
    .select({ b: s.businesses, city: s.cities.name, district: s.districts.name, category: s.categories.name })
    .from(s.businesses)
    .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
    .innerJoin(s.districts, eq(s.districts.id, s.businesses.districtId))
    .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
    .where(eq(s.businesses.id, id));
  if (!row) notFound();
  const { b, city, district, category } = row;
  const [docs, members, tickets, history, [counts], clicks] = await Promise.all([
    db.select().from(s.documents).where(eq(s.documents.businessId, id)).orderBy(desc(s.documents.createdAt)),
    db.select({ role: s.businessMembers.role, first: s.userProfiles.firstName, last: s.userProfiles.lastName, email: s.users.email, lastLoginAt: s.users.lastLoginAt, verified: s.users.emailVerifiedAt, status: s.users.status }).from(s.businessMembers).innerJoin(s.users, eq(s.users.id, s.businessMembers.userId)).innerJoin(s.userProfiles, eq(s.userProfiles.userId, s.users.id)).where(eq(s.businessMembers.businessId, id)),
    db.select().from(s.supportTickets).where(eq(s.supportTickets.businessId, id)).orderBy(desc(s.supportTickets.createdAt)).limit(10),
    db.select().from(s.auditLogs).where(and(eq(s.auditLogs.entityType, "business"), eq(s.auditLogs.entityId, id), inArray(s.auditLogs.action, ["business.register", "business.resubmit", "business.approve", "business.reject", "business.suspend", "business.reactivate", "business.appeal", "business.report"]))).orderBy(desc(s.auditLogs.createdAt)).limit(30),
    db.select({
      services: db.$count(s.services, eq(s.services.businessId, id)),
      packages: db.$count(s.packages, eq(s.packages.ownerBusinessId, id)),
      bids: db.$count(s.bids, eq(s.bids.businessId, id)),
      reservations: db.$count(s.reservations, eq(s.reservations.businessId, id)),
      reviews: db.$count(s.reviews, eq(s.reviews.businessId, id)),
      n: count(),
    }).from(s.businesses).where(eq(s.businesses.id, id)),
    linkClicks(addDays(todayISO(), -29), id),
  ]);
  const links = readFirmLinks(b);
  const [label, tone] = STATUS[b.status];
  const facts: [string, string | null][] = [
    ["Yetkili", b.contactName], ["Telefon", b.phone], ["E-posta", b.email], ["Vergi dairesi / no", `${b.taxOffice} · ${b.taxNumber}`],
    ["Kayıt", formatDate(b.createdAt)], ["Onay", b.verifiedAt ? formatDate(b.verifiedAt) : null], ["Adres", b.address],
  ];
  return (
    <div className="mx-auto max-w-[1200px] space-y-5">
      <Link href="/yonetim/isletmeler" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"><Icon name="ChevronLeft" className="size-4" /> İşletme Yönetimi</Link>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="font-display text-3xl font-semibold text-plum">{b.displayName}</h1>
        <Badge tone={tone}>{label}</Badge>
        {b.isDemo && <DemoBadge />}
        {b.status === "approved" && <Link href={`/firma/${b.slug}`} className="ml-auto text-sm font-semibold text-brand hover:underline">Sitedeki profili aç</Link>}
      </div>
      <p className="text-sm text-muted">{b.legalName} · {category} · {district}/{city}</p>
      {b.rejectionReason && (b.status === "suspended" || b.status === "rejected") && <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">Firmaya iletilen gerekçe: {b.rejectionReason}</p>}
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-5">
          <Card>
            <CardHeader title="Firma bilgileri" icon="Building2" />
            <dl className="grid gap-x-6 gap-y-3 px-5 pb-5 text-sm sm:grid-cols-2">
              {facts.filter(([, v]) => v).map(([k, v]) => <div key={k} className="min-w-0"><dt className="text-muted">{k}</dt><dd className="break-words">{v}</dd></div>)}
            </dl>
            <dl className="grid grid-cols-3 gap-3 border-t border-line px-5 py-4 text-center text-sm sm:grid-cols-5">
              {([["Hizmet", counts.services], ["Paket", counts.packages], ["Teklif", counts.bids], ["Rezervasyon", counts.reservations], ["Yorum", counts.reviews]] as const).map(([k, v]) => <div key={k}><dd className="text-xl font-bold text-ink">{v}</dd><dt className="text-xs text-muted">{k}</dt></div>)}
            </dl>
          </Card>
          {links.length > 0 && (
            <Card>
              <CardHeader title="Profildeki bağlantılar" icon="Share2" />
              <ul className="divide-y divide-line px-5 pb-4 text-sm">
                {links.map((l) => <li key={l.kind} className="flex items-center gap-3 py-2"><span className="w-32 shrink-0 text-muted">{FIRM_LINKS[l.kind].label}</span><a href={l.url} target="_blank" rel="nofollow noopener noreferrer" className="min-w-0 flex-1 truncate font-medium text-brand hover:underline">{firmLinkText(l.kind, l.url)}</a><span className="shrink-0 text-xs text-muted">{clicks.byKind[l.kind]} tıklama</span></li>)}
              </ul>
              <p className="border-t border-line px-5 py-3 text-xs text-muted">Tıklamalar son 30 güne aittir.</p>
            </Card>
          )}
          <Card>
            <CardHeader title="Belgeler" icon="FileText" />
            <div className="px-5 pb-5 text-sm">
              {docs.length === 0 ? <p className="text-muted">Belge yüklenmemiş.</p> : (
                <ul className="divide-y divide-line">
                  {docs.map((d) => <li key={d.id} className="flex flex-wrap items-center gap-2 py-2"><a className="font-medium text-brand hover:underline" href={`/api/v1/media/${d.assetId}`} target="_blank" rel="noopener">{DOC[d.docType] ?? d.docType}</a><span className="min-w-0 truncate text-muted">{d.title}</span><span className="ml-auto text-xs text-muted">{formatDate(d.createdAt)}</span></li>)}
                </ul>
              )}
              <p className="mt-2 text-xs text-muted">Belge görüntülemeleri hassas erişim olarak kayda alınır.</p>
            </div>
          </Card>
          <Card>
            <CardHeader title="Karar geçmişi" icon="Activity" />
            {history.length === 0 ? <p className="px-5 pb-5 text-sm text-muted">Kayıt yok.</p> : (
              <ul className="divide-y divide-line px-5 pb-4 text-sm">
                {history.map((h) => <li key={h.id} className="py-2"><span className="font-medium">{auditLabel(h.action)}</span> <span className="text-xs text-muted">{formatDate(h.createdAt)} {formatTime(h.createdAt)}</span>{typeof h.metadata.reason === "string" && h.action !== "business.report" && <p className="text-muted">{h.metadata.reason}</p>}</li>)}
              </ul>
            )}
          </Card>
        </div>
        <div className="space-y-5">
          <Card>
            <CardHeader title="Yayın durumu" icon="ShieldCheck" />
            <div className="space-y-3 px-5 pb-5 text-sm">
              {(b.status === "approved" || b.status === "suspended") && <BusinessStatusForm id={b.id} status={b.status} />}
              {b.status === "pending" && <Link href="/yonetim/isletme-onaylari" className="font-semibold text-brand hover:underline">Başvuruyu incele</Link>}
              {b.status === "rejected" && (perms.has("admin.businesses.review") ? (
                <ActionForm action={reviewBusiness} className="space-y-3">
                  <input type="hidden" name="id" value={b.id} /><input type="hidden" name="decision" value="approve" />
                  <p className="text-muted">Firma eksik belgesini yüklediğinde başvuru kendiliğinden yeniden onay sırasına girer. İtirazını kabul ediyorsanız buradan onaylayabilirsiniz.</p>
                  <FormAlert /><SubmitButton size="sm">Onayla</SubmitButton>
                </ActionForm>
              ) : <p className="text-muted">Başvuru reddedildi.</p>)}
            </div>
          </Card>
          <Card>
            <CardHeader title="Hesaplar" icon="Users" />
            <ul className="divide-y divide-line px-5 pb-4 text-sm">
              {members.map((m) => (
                <li key={m.email} className="py-2.5">
                  <p className="font-medium">{m.first} {m.last} <span className="font-normal text-muted">· {BUSINESS_ROLE_LABELS[m.role]}</span></p>
                  <p className="text-xs break-all text-muted">{m.email}</p>
                  <p className="text-xs text-muted">{m.status === "deleted" ? "Hesabını kapattı" : m.status === "suspended" ? "Hesap askıda" : `${m.verified ? "E-posta doğrulandı" : "E-posta doğrulanmadı"} · ${m.lastLoginAt ? `son giriş ${formatDate(m.lastLoginAt)}` : "hiç giriş yapmadı"}`}</p>
                </li>
              ))}
            </ul>
          </Card>
          {tickets.length > 0 && (
            <Card>
              <CardHeader title="Şikâyet ve talepler" icon="Inbox" />
              <ul className="divide-y divide-line px-5 pb-4 text-sm">
                {tickets.map((t) => <li key={t.id} className="py-2"><Link href={`/yonetim/destek?talep=${t.id}`} className="font-medium hover:text-brand">{t.subject}</Link><span className="block text-xs text-muted">{formatDate(t.createdAt)}</span></li>)}
              </ul>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
