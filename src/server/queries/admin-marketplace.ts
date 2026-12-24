import "server-only";
import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { db } from "@/db";
import { formOf, peopleText } from "@/lib/quote-forms";
import * as s from "@/db/schema";

/**
 * Yönetim → Pazaryeri denetimi. Sayılar yalnızca gerçek kayıtlardan hesaplanır; demo kayıtları hariç tutulur.
 * Çiftlerin kişisel bilgileri (ad, telefon, e-posta, notlar) bu ekranlarda gösterilmez.
 */
const TZ = "Europe/Istanbul";

export type PlatformMonth = { month: string; couples: number; businesses: number; requests: number; bids: number; accepted: number; reservations: number; reviews: number };

export async function platformMonthly(months = 12): Promise<PlatformMonth[]> {
  const rows = await db.execute<Record<string, unknown>>(sql`
    with m as (
      select to_char(d, 'YYYY-MM') as month
      from generate_series(date_trunc('month', now() at time zone ${TZ}) - make_interval(months => ${months - 1}), date_trunc('month', now() at time zone ${TZ}), interval '1 month') d
    )
    select m.month,
      (select count(*) from couples c where not c.is_demo and to_char(c.created_at at time zone ${TZ}, 'YYYY-MM') = m.month)::int as couples,
      (select count(*) from businesses b where not b.is_demo and to_char(b.created_at at time zone ${TZ}, 'YYYY-MM') = m.month)::int as businesses,
      (select count(*) from requests r where r.published_at is not null and to_char(r.published_at at time zone ${TZ}, 'YYYY-MM') = m.month)::int as requests,
      (select count(*) from bids x where x.submitted_at is not null and to_char(x.submitted_at at time zone ${TZ}, 'YYYY-MM') = m.month)::int as bids,
      (select count(*) from bids x where x.status = 'accepted' and to_char(x.updated_at at time zone ${TZ}, 'YYYY-MM') = m.month)::int as accepted,
      (select count(*) from reservations v where v.status <> 'cancelled' and to_char(v.created_at at time zone ${TZ}, 'YYYY-MM') = m.month)::int as reservations,
      (select count(*) from reviews w where to_char(w.created_at at time zone ${TZ}, 'YYYY-MM') = m.month)::int as reviews
    from m order by m.month`);
  return [...rows].map((r) => ({
    month: String(r.month),
    couples: Number(r.couples),
    businesses: Number(r.businesses),
    requests: Number(r.requests),
    bids: Number(r.bids),
    accepted: Number(r.accepted),
    reservations: Number(r.reservations),
    reviews: Number(r.reviews),
  }));
}

export async function marketplaceTotals() {
  const [r] = await db.execute<Record<string, unknown>>(sql`
    select
      (select count(*) from requests where status = 'open')::int as open_requests,
      (select count(*) from requests where published_at > now() - interval '30 days')::int as requests30,
      (select count(*) from bids where submitted_at > now() - interval '30 days')::int as bids30,
      (select count(*) from requests r where r.status = 'open' and r.published_at < now() - interval '48 hours'
         and not exists (select 1 from bids b where b.request_id = r.id and b.submitted_at is not null))::int as unanswered,
      (select count(*) from packages where owner_business_id is not null and status = 'active')::int as packages,
      (select count(*) from services where status = 'active')::int as services,
      (select count(*) from business_partnerships where status = 'active')::int as partnerships,
      (select count(*) from business_partnerships where status = 'pending')::int as partnerships_pending,
      (select count(*) from messages where created_at > now() - interval '30 days')::int as messages30,
      (select count(*) from messages where masked and created_at > now() - interval '30 days')::int as masked30`);
  return {
    openRequests: Number(r?.open_requests ?? 0),
    requests30: Number(r?.requests30 ?? 0),
    bids30: Number(r?.bids30 ?? 0),
    unanswered: Number(r?.unanswered ?? 0),
    packages: Number(r?.packages ?? 0),
    services: Number(r?.services ?? 0),
    partnerships: Number(r?.partnerships ?? 0),
    partnershipsPending: Number(r?.partnerships_pending ?? 0),
    messages30: Number(r?.messages30 ?? 0),
    masked30: Number(r?.masked30 ?? 0),
  };
}

/** Son talepler: kim olduğunu değil, ne istendiğini gösterir (il, tarih, kalem ve teklif sayısı). */
export async function recentRequests(filter: "open" | "unanswered" | "all", limit = 50) {
  const conds = [sql`r.status <> 'draft'`];
  if (filter !== "all") conds.push(sql`r.status = 'open'`);
  if (filter === "unanswered")
    conds.push(sql`r.published_at < now() - interval '48 hours' and not exists (select 1 from bids b where b.request_id = r.id and b.submitted_at is not null)`);
  const rows = await db.execute<Record<string, unknown>>(sql`
    select r.id, r.kind, r.status, r.event_date, r.guest_count, r.published_at, r.closes_at, ci.name as city,
      (select string_agg(c.name, ', ' order by c.name) from request_items i join categories c on c.id = i.category_id where i.request_id = r.id) as categories,
      (select jsonb_build_object('slug', c.slug, 'moduleKey', c.module_key, 'details', i.details) from request_items i join categories c on c.id = i.category_id where i.request_id = r.id limit 1) as item,
      (select count(*) from tenders t where t.request_id = r.id)::int as invited,
      (select count(*) from bids b where b.request_id = r.id and b.submitted_at is not null)::int as bids,
      (select count(*) from bids b where b.request_id = r.id and b.status = 'accepted')::int as accepted
    from requests r join cities ci on ci.id = r.city_id
    where ${sql.join(conds, sql` and `)}
    order by coalesce(r.published_at, r.created_at) desc
    limit ${limit}`);
  const people = (r: Record<string, unknown>) => {
    const item = r.item as { slug: string; moduleKey: string | null; details: unknown } | null;
    return item && r.guest_count != null ? peopleText(formOf(item.details, item), Number(r.guest_count), item.details) : null;
  };
  return [...rows].map((r) => ({
    id: String(r.id),
    kind: String(r.kind),
    status: String(r.status),
    eventDate: r.event_date ? String(r.event_date) : null,
    people: people(r),
    publishedAt: r.published_at ? new Date(String(r.published_at)) : null,
    city: String(r.city),
    categories: r.categories ? String(r.categories) : "—",
    invited: Number(r.invited),
    bids: Number(r.bids),
    accepted: Number(r.accepted),
  }));
}

export async function listedPackages(limit = 60) {
  return db
    .select({ id: s.packages.id, name: s.packages.name, tier: s.packages.tier, kind: s.packages.kind, details: s.packages.details, status: s.packages.status, updatedAt: s.packages.updatedAt, business: s.businesses.displayName, slug: s.businesses.slug, items: sql<number>`(select count(*) from package_items i where i.package_id = ${s.packages.id})::int`, total: sql<number>`(select coalesce(sum(i.amount), 0) from package_items i where i.package_id = ${s.packages.id})::bigint` })
    .from(s.packages)
    .innerJoin(s.businesses, eq(s.businesses.id, s.packages.ownerBusinessId))
    .where(inArray(s.packages.status, ["active", "paused"]))
    .orderBy(desc(s.packages.updatedAt))
    .limit(limit);
}

export async function listedServices(limit = 60) {
  return db
    .select({ id: s.services.id, name: s.services.name, pricingModel: s.services.pricingModel, basePrice: s.services.basePrice, status: s.services.status, updatedAt: s.services.updatedAt, business: s.businesses.displayName, slug: s.businesses.slug, category: s.categories.name })
    .from(s.services)
    .innerJoin(s.businesses, eq(s.businesses.id, s.services.businessId))
    .innerJoin(s.categories, eq(s.categories.id, s.services.categoryId))
    .where(inArray(s.services.status, ["active", "paused"]))
    .orderBy(desc(s.services.updatedAt))
    .limit(limit);
}

export async function listPartnerships(limit = 60) {
  const a = alias(s.businesses, "a");
  const b = alias(s.businesses, "b");
  return db
    .select({ id: s.businessPartnerships.id, status: s.businessPartnerships.status, createdAt: s.businessPartnerships.createdAt, respondedAt: s.businessPartnerships.respondedAt, referralTerms: s.businessPartnerships.referralTerms, fromName: a.displayName, fromSlug: a.slug, toName: b.displayName, toSlug: b.slug })
    .from(s.businessPartnerships)
    .innerJoin(a, eq(a.id, s.businessPartnerships.requesterBusinessId))
    .innerJoin(b, eq(b.id, s.businessPartnerships.partnerBusinessId))
    .where(inArray(s.businessPartnerships.status, ["active", "pending"]))
    .orderBy(desc(s.businessPartnerships.createdAt))
    .limit(limit);
}

export async function businessOwners(businessId: string) {
  return db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, businessId), eq(s.businessMembers.role, "owner")));
}
