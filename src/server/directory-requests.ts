import "server-only";
import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { REQUEST_OPEN_DAYS } from "@/lib/quotes";
import { formOf, requestSummary } from "@/lib/quote-forms";
import { normalizePhone } from "@/lib/vendor-invite";
import { syncCrm } from "@/server/crm-sync";
import { freshInviteCode } from "@/server/invite-code";
import { notify } from "@/server/notify";

/** Hâlâ geçerli talep (r = requests): açık, süresi dolmamış, tarihi geçmemiş. */
const live = sql`r.status = 'open' and (r.closes_at is null or r.closes_at > now()) and (r.event_date is null or r.event_date >= current_date)`;

/** Firmanın kaydı yayındayken bekleyen gerçek bir talep var mı? "Bir çift sizden teklif istedi" cümlesi yalnızca bununla kurulur. */
export const hasWaitingRequest = sql<boolean>`exists (select 1 from directory_requests dr join requests r on r.id = dr.request_id join directory_firms df on df.id = dr.firm_id
  where dr.firm_id = vendor_invites.directory_firm_id and df.status = 'listed' and df.business_id is null and dr.delivered_at is null and ${live})`;

export async function waitingRequestCount(firmId: string): Promise<number> {
  const [r] = await db.execute<{ n: number }>(sql`select count(*)::int as n from directory_requests dr join requests r on r.id = dr.request_id where dr.firm_id = ${firmId} and dr.delivered_at is null and ${live}`);
  return Number(r?.n ?? 0);
}

/** Firma hesabını açtı ama onay bekliyor: panelinde kaç talebin hazır olduğunu görür, içeriğini görmez. */
export async function waitingForBusiness(businessId: string): Promise<number> {
  const [r] = await db.execute<{ n: number }>(sql`select count(*)::int as n from directory_requests dr join requests r on r.id = dr.request_id join directory_firms f on f.id = dr.firm_id where f.business_id = ${businessId} and dr.delivered_at is null and ${live}`);
  return Number(r?.n ?? 0);
}

export async function coupleHasWaiting(coupleId: string, firmId: string): Promise<boolean> {
  const rows = await db.execute(sql`select 1 from directory_requests dr join requests r on r.id = dr.request_id where dr.firm_id = ${firmId} and r.couple_id = ${coupleId} and dr.delivered_at is null and ${live} limit 1`);
  return rows.length > 0;
}

/**
 * Firmanın genel e-postası varsa davet sırasına bir kez eklenir. Burada hiçbir şey gönderilmez: sıra, şirketin İYS kaydı ve
 * adresin İYS denetimi tamamlanmadan ilerlemez (src/server/auto-invite.ts). Davette çiftin adı ve bilgisi yer almaz.
 */
export async function queueDirectoryInvite(firmId: string) {
  const [f] = await db.select().from(s.directoryFirms).where(eq(s.directoryFirms.id, firmId));
  if (!f?.email) return;
  const email = f.email.toLowerCase();
  const [had] = await db.select({ id: s.vendorInvites.id }).from(s.vendorInvites).where(and(eq(s.vendorInvites.source, "admin"), eq(s.vendorInvites.email, email))).limit(1);
  if (had) return;
  await db.insert(s.vendorInvites).values({ code: await freshInviteCode(), source: "admin", directoryFirmId: f.id, businessName: f.name, email, phone: normalizePhone(f.phone), categoryId: f.categoryId, cityId: f.cityId, districtId: f.districtId });
}

/** Firma onaylandı: bekleyen talepler paneline düşer, çifte haber gider. Aynı talep ikinci kez iletilmez. */
export async function deliverDirectoryRequests(businessId: string): Promise<number> {
  const [b] = await db.select({ name: s.businesses.displayName, status: s.businesses.status }).from(s.businesses).where(eq(s.businesses.id, businessId));
  if (b?.status !== "approved") return 0;
  const rows = [
    ...(await db.execute<{ id: string; request_id: string; couple_id: string; event_date: string | null; item_id: string; category: string }>(sql`
      select dr.id, dr.request_id, r.couple_id, r.event_date::text as event_date, i.id as item_id, k.name as category
      from directory_requests dr join directory_firms f on f.id = dr.firm_id join requests r on r.id = dr.request_id
      join request_items i on i.request_id = r.id join categories k on k.id = i.category_id
      where f.business_id = ${businessId} and dr.delivered_at is null and ${live}`)),
  ];
  let sent = 0;
  for (const r of rows) {
    const done = await db.transaction(async (tx) => {
      const [mine] = await tx.update(s.directoryRequests).set({ deliveredAt: new Date() }).where(and(eq(s.directoryRequests.id, r.id), isNull(s.directoryRequests.deliveredAt))).returning({ id: s.directoryRequests.id });
      if (!mine) return false;
      await tx.insert(s.tenders).values({ requestId: r.request_id, businessId, matchedItemIds: [r.item_id], notifiedAt: new Date() }).onConflictDoNothing();
      // Firmaya, sonradan katıldı diye daha kısa süre kalmasın
      await tx.update(s.requests).set({ closesAt: sql`greatest(${s.requests.closesAt}, now() + make_interval(days => ${REQUEST_OPEN_DAYS}))` }).where(eq(s.requests.id, r.request_id));
      await syncCrm(tx, { businessIds: [businessId], coupleId: r.couple_id, stage: "lead", eventDate: r.event_date, note: "DüğünOS teklif talebi" });
      return true;
    });
    if (!done) continue;
    sent++;
    const partners = await db.select({ userId: s.coupleMembers.userId }).from(s.coupleMembers).where(and(eq(s.coupleMembers.coupleId, r.couple_id), eq(s.coupleMembers.role, "partner")));
    for (const p of partners) await notify(p.userId, { type: "vendor_invite_joined", title: `${b.name} DüğünOS'a katıldı`, body: `${r.category} talebiniz firmaya iletildi. Teklif geldiğinde bildirim alacaksınız.`, link: `/panel/teklifler/${r.request_id}` });
  }
  if (sent) {
    const team = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, businessId), inArray(s.businessMembers.role, ["owner", "manager"])));
    for (const m of team) await notify(m.userId, { type: "new_request", title: sent === 1 ? "Sizi bekleyen bir teklif talebi var" : `Sizi bekleyen ${sent} teklif talebi var`, body: "Siz katılmadan önce çiftler firmanızdan teklif istemişti. Talepler panelinizde açıldı.", link: "/isletme/teklifler" });
  }
  return sent;
}

/** Çiftin talebindeki üye olmayan firmalar. */
export async function requestDirectoryFirms(requestId: string) {
  return db
    .select({ id: s.directoryRequests.id, deliveredAt: s.directoryRequests.deliveredAt, name: s.directoryFirms.name, slug: s.directoryFirms.slug, phone: s.directoryFirms.phone, email: s.directoryFirms.email, website: s.directoryFirms.website, status: s.directoryFirms.status, businessId: s.directoryFirms.businessId, city: s.cities.name, district: s.districts.name })
    .from(s.directoryRequests)
    .innerJoin(s.directoryFirms, eq(s.directoryFirms.id, s.directoryRequests.firmId))
    .innerJoin(s.cities, eq(s.cities.id, s.directoryFirms.cityId))
    .innerJoin(s.districts, eq(s.districts.id, s.directoryFirms.districtId))
    .where(eq(s.directoryRequests.requestId, requestId));
}

export type WaitingFirm = {
  id: string; slug: string; name: string; phone: string | null; email: string | null; category: string; city: string; district: string; claimed: boolean;
  contactedAt: string | null; contactNote: string | null; mailedAt: string | null; iys: string | null; optedOut: boolean; since: string; requests: string[];
};

/** Yönetim: kendisinden teklif bekleyen üye olmayan firmalar. Aranmamış ve en çok istenen önce gelir; çiftin adı yer almaz. */
export async function listWaitingFirms(limit = 200): Promise<WaitingFirm[]> {
  const rows = await db.execute<Omit<WaitingFirm, "requests"> & { asks: { event_date: string | null; date_flex: string; guest_count: number | null; details: Record<string, unknown>; slug: string; module_key: string }[] }>(sql`
    select f.id, f.slug, f.name, f.phone, f.email, fk.name as category, c.name as city, d.name as district, (f.business_id is not null) as claimed,
      max(dr.contacted_at) as "contactedAt", max(dr.contact_note) as "contactNote",
      (select max(v.email_sent_at) from vendor_invites v where v.source = 'admin' and v.email = lower(f.email)) as "mailedAt",
      (select max(v.iys_status) from vendor_invites v where v.source = 'admin' and v.email = lower(f.email)) as iys,
      exists (select 1 from marketing_optouts m where m.email = lower(f.email)) as "optedOut",
      min(dr.created_at) as since,
      json_agg(json_build_object('event_date', r.event_date, 'date_flex', r.date_flex, 'guest_count', r.guest_count, 'details', i.details, 'slug', k.slug, 'module_key', k.module_key) order by dr.created_at desc) as asks
    from directory_requests dr join directory_firms f on f.id = dr.firm_id join requests r on r.id = dr.request_id
    join request_items i on i.request_id = r.id join categories k on k.id = i.category_id
    join categories fk on fk.id = f.category_id join cities c on c.id = f.city_id join districts d on d.id = f.district_id
    where dr.delivered_at is null and f.status = 'listed' and ${live}
    group by f.id, fk.name, c.name, d.name
    order by (max(dr.contacted_at) is not null), count(*) desc, min(dr.created_at) limit ${limit}`);
  return [...rows].map(({ asks, ...f }) => ({
    ...f,
    requests: asks.map((a) => {
      const cat = { slug: a.slug, moduleKey: a.module_key };
      return requestSummary(formOf(a.details, cat), { eventDate: a.event_date, dateFlex: a.date_flex, guestCount: a.guest_count }, a.details);
    }),
  }));
}
