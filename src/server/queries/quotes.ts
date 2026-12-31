import "server-only";
import { and, asc, desc, eq, inArray, isNotNull, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";

export async function listCoupleRequests(coupleId: string) {
  return db
    .select({
      id: s.requests.id,
      status: s.requests.status,
      eventDate: s.requests.eventDate,
      createdAt: s.requests.createdAt,
      closesAt: s.requests.closesAt,
      guestCount: s.requests.guestCount,
      dateFlex: s.requests.dateFlex,
      details: s.requestItems.details,
      slug: s.categories.slug,
      moduleKey: s.categories.moduleKey,
      category: s.categories.name,
      city: s.cities.name,
      invited: sql<number>`(select count(*)::int from tenders t where t.request_id = ${s.requests.id})`,
      /** Üye olması beklenen rehber firması */
      waitingFirm: sql<string | null>`(select f.name from directory_requests dr join directory_firms f on f.id = dr.firm_id where dr.request_id = ${s.requests.id} and dr.delivered_at is null limit 1)`,
      bids: sql<number>`(select count(*)::int from bids b where b.request_id = ${s.requests.id} and b.status in ('submitted','accepted'))`,
    })
    .from(s.requests)
    .innerJoin(s.requestItems, eq(s.requestItems.requestId, s.requests.id))
    .innerJoin(s.categories, eq(s.categories.id, s.requestItems.categoryId))
    .innerJoin(s.cities, eq(s.cities.id, s.requests.cityId))
    .where(eq(s.requests.coupleId, coupleId))
    .orderBy(desc(s.requests.createdAt));
}

/** Çiftin kendi talebi; başka çiftin talebi için null (URL ile erişim engellenir). */
export async function getCoupleRequest(coupleId: string, id: string) {
  const [req] = await db
    .select({ r: s.requests, details: s.requestItems.details, slug: s.categories.slug, moduleKey: s.categories.moduleKey, category: s.categories.name, city: s.cities.name, district: s.districts.name })
    .from(s.requests)
    .innerJoin(s.requestItems, eq(s.requestItems.requestId, s.requests.id))
    .innerJoin(s.categories, eq(s.categories.id, s.requestItems.categoryId))
    .innerJoin(s.cities, eq(s.cities.id, s.requests.cityId))
    .leftJoin(s.districts, eq(s.districts.id, s.requests.districtId))
    .where(and(eq(s.requests.id, id), eq(s.requests.coupleId, coupleId)));
  if (!req) return null;
  const tenders = await db
    .select({
      t: s.tenders,
      business: { id: s.businesses.id, name: s.businesses.displayName, slug: s.businesses.slug, isDemo: s.businesses.isDemo },
      rating: sql<number | null>`(select round(avg(rating)::numeric, 1)::float from reviews rv where rv.business_id = ${s.businesses.id} and rv.status = 'published')`,
      reviewCount: sql<number>`(select count(*)::int from reviews rv where rv.business_id = ${s.businesses.id} and rv.status = 'published')`,
    })
    .from(s.tenders)
    .innerJoin(s.businesses, eq(s.businesses.id, s.tenders.businessId))
    .where(eq(s.tenders.requestId, id))
    .orderBy(asc(s.businesses.displayName));
  const bids = await db.select().from(s.bids).where(and(eq(s.bids.requestId, id), inArray(s.bids.status, ["submitted", "accepted", "rejected", "expired"])));
  const items = bids.length ? await db.select().from(s.bidItems).where(inArray(s.bidItems.bidId, bids.map((b) => b.id))) : [];
  return { ...req, tenders, bids, items };
}

export async function getThread(requestId: string, businessId: string) {
  const [conv] = await db.select({ id: s.conversations.id }).from(s.conversations).where(and(eq(s.conversations.contextType, "request"), eq(s.conversations.contextId, requestId), eq(s.conversations.businessId, businessId)));
  if (!conv) return { conversationId: null, messages: [] };
  const msgs = await db
    .select({ id: s.messages.id, body: s.messages.body, masked: s.messages.masked, automated: s.messages.automated, createdAt: s.messages.createdAt, senderId: s.messages.senderUserId, accountType: s.users.accountType, first: s.userProfiles.firstName })
    .from(s.messages)
    .innerJoin(s.users, eq(s.users.id, s.messages.senderUserId))
    .leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.messages.senderUserId))
    .where(eq(s.messages.conversationId, conv.id))
    .orderBy(asc(s.messages.createdAt))
    .limit(500);
  return { conversationId: conv.id, messages: msgs };
}

/** Çift ile firma arasındaki herhangi bir yazışmada engel varsa, engeli koyan taraf. */
export async function conversationBlock(coupleId: string, businessId: string): Promise<"couple" | "business" | null> {
  const [c] = await db
    .select({ side: s.conversations.blockedSide })
    .from(s.conversations)
    .where(and(eq(s.conversations.coupleId, coupleId), eq(s.conversations.businessId, businessId), isNotNull(s.conversations.blockedAt)))
    .limit(1);
  return (c?.side as "couple" | "business" | undefined) ?? null;
}

export async function markRead(conversationId: string | null, userId: string) {
  if (!conversationId) return;
  await db
    .insert(s.conversationParticipants)
    .values({ conversationId, userId, lastReadAt: new Date() })
    .onConflictDoUpdate({ target: [s.conversationParticipants.conversationId, s.conversationParticipants.userId], set: { lastReadAt: new Date() } });
}

export async function listBusinessTenders(businessId: string) {
  return db
    .select({
      id: s.tenders.id,
      status: s.tenders.status,
      viewedAt: s.tenders.viewedAt,
      notifiedAt: s.tenders.notifiedAt,
      requestStatus: s.requests.status,
      eventDate: s.requests.eventDate,
      guestCount: s.requests.guestCount,
      dateFlex: s.requests.dateFlex,
      details: s.requestItems.details,
      slug: s.categories.slug,
      moduleKey: s.categories.moduleKey,
      budget: s.requests.totalBudget,
      closesAt: s.requests.closesAt,
      category: s.categories.name,
      city: s.cities.name,
      district: s.districts.name,
      bidStatus: s.bids.status,
      bidAmount: s.bids.totalAmount,
    })
    .from(s.tenders)
    .innerJoin(s.requests, eq(s.requests.id, s.tenders.requestId))
    .innerJoin(s.requestItems, eq(s.requestItems.requestId, s.requests.id))
    .innerJoin(s.categories, eq(s.categories.id, s.requestItems.categoryId))
    .innerJoin(s.cities, eq(s.cities.id, s.requests.cityId))
    .leftJoin(s.districts, eq(s.districts.id, s.requests.districtId))
    .leftJoin(s.bids, and(eq(s.bids.requestId, s.requests.id), eq(s.bids.businessId, businessId)))
    .where(eq(s.tenders.businessId, businessId))
    .orderBy(desc(s.tenders.notifiedAt));
}

/** İşletme yalnızca kendisine iletilen talebi ve kendi teklifini görür; rakip teklifler görünmez. */
export async function getBusinessTender(businessId: string, tenderId: string) {
  const [row] = await db
    .select({ t: s.tenders, r: s.requests, details: s.requestItems.details, slug: s.categories.slug, moduleKey: s.categories.moduleKey, couple: s.couples.displayName, category: s.categories.name, categoryId: s.categories.id, city: s.cities.name, district: s.districts.name })
    .from(s.tenders)
    .innerJoin(s.requests, eq(s.requests.id, s.tenders.requestId))
    .innerJoin(s.couples, eq(s.couples.id, s.requests.coupleId))
    .innerJoin(s.requestItems, eq(s.requestItems.requestId, s.requests.id))
    .innerJoin(s.categories, eq(s.categories.id, s.requestItems.categoryId))
    .innerJoin(s.cities, eq(s.cities.id, s.requests.cityId))
    .leftJoin(s.districts, eq(s.districts.id, s.requests.districtId))
    .where(and(eq(s.tenders.id, tenderId), eq(s.tenders.businessId, businessId)));
  if (!row) return null;
  const [bid] = await db.select().from(s.bids).where(and(eq(s.bids.requestId, row.r.id), eq(s.bids.businessId, businessId)));
  const items = bid ? await db.select().from(s.bidItems).where(eq(s.bidItems.bidId, bid.id)) : [];
  // İletişim bilgisi yalnızca teklif kabul edildiyse paylaşılır
  const contact =
    bid?.status === "accepted"
      ? (await db.select({ email: s.users.email, first: s.userProfiles.firstName, last: s.userProfiles.lastName }).from(s.users).leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.users.id)).where(eq(s.users.id, row.r.createdBy)))[0]
      : null;
  return { ...row, bid: bid ?? null, items, contact };
}

/** Mesaj kutusu: talep bağlamındaki yazışmalar, okunmamış sayısıyla. */
export async function listConversations(opts: { coupleId?: string; businessId?: string; userId: string }) {
  const where = opts.coupleId ? eq(s.conversations.coupleId, opts.coupleId) : eq(s.conversations.businessId, opts.businessId!);
  return db
    .select({
      id: s.conversations.id,
      requestId: s.conversations.contextId,
      businessId: s.conversations.businessId,
      businessName: s.businesses.displayName,
      coupleName: s.couples.displayName,
      lastMessageAt: s.conversations.lastMessageAt,
      tenderId: sql<string | null>`(select t.id from tenders t where t.request_id = ${s.conversations.contextId} and t.business_id = ${s.conversations.businessId})`,
      last: sql<string | null>`(select m.body from messages m where m.conversation_id = ${s.conversations.id} order by m.created_at desc limit 1)`,
      unread: sql<number>`(select count(*)::int from messages m where m.conversation_id = ${s.conversations.id} and m.sender_user_id <> ${opts.userId} and m.created_at > coalesce((select p.last_read_at from conversation_participants p where p.conversation_id = ${s.conversations.id} and p.user_id = ${opts.userId}), 'epoch'))`,
    })
    .from(s.conversations)
    .leftJoin(s.businesses, eq(s.businesses.id, s.conversations.businessId))
    .leftJoin(s.couples, eq(s.couples.id, s.conversations.coupleId))
    .where(and(where, eq(s.conversations.contextType, "request")))
    .orderBy(desc(s.conversations.lastMessageAt))
    .limit(200);
}

/** Okunmamış talep mesajı sayısı (yan menü rozeti). */
export async function unreadMessageCount(opts: { coupleId?: string; businessId?: string; userId: string }) {
  const scope = opts.coupleId ? sql`c.couple_id = ${opts.coupleId}` : sql`c.business_id = ${opts.businessId!}`;
  const [r] = await db.execute<{ n: number }>(sql`
    select count(*)::int as n from messages m join conversations c on c.id = m.conversation_id
    where ${scope} and c.context_type = 'request' and m.sender_user_id <> ${opts.userId}
      and m.created_at > coalesce((select p.last_read_at from conversation_participants p where p.conversation_id = c.id and p.user_id = ${opts.userId}), 'epoch')`);
  return Number(r?.n ?? 0);
}

export const FOLLOW_UP_DAYS = 3;

/**
 * Takip bekleyen teklifler: gönderilmiş, talep hâlâ açık, en az FOLLOW_UP_DAYS gün geçmiş
 * ve teklif gönderildikten sonra çift hiç yazmamış.
 */
export async function listFollowUps(businessId: string) {
  return db
    .select({
      tenderId: s.tenders.id,
      couple: s.couples.displayName,
      category: s.categories.name,
      eventDate: s.requests.eventDate,
      submittedAt: s.bids.submittedAt,
    })
    .from(s.bids)
    .innerJoin(s.requests, eq(s.requests.id, s.bids.requestId))
    .innerJoin(s.tenders, and(eq(s.tenders.requestId, s.bids.requestId), eq(s.tenders.businessId, s.bids.businessId)))
    .innerJoin(s.couples, eq(s.couples.id, s.requests.coupleId))
    .innerJoin(s.requestItems, eq(s.requestItems.requestId, s.requests.id))
    .innerJoin(s.categories, eq(s.categories.id, s.requestItems.categoryId))
    .where(
      and(
        eq(s.bids.businessId, businessId),
        eq(s.bids.status, "submitted"),
        eq(s.requests.status, "open"),
        sql`${s.bids.submittedAt} < now() - make_interval(days => ${FOLLOW_UP_DAYS})`,
        sql`not exists (
          select 1 from messages m
          join conversations c on c.id = m.conversation_id
          join users u on u.id = m.sender_user_id
          where c.context_type = 'request' and c.context_id = ${s.bids.requestId} and c.business_id = ${businessId}
            and u.account_type = 'couple' and m.created_at > ${s.bids.submittedAt}
        )`,
      ),
    )
    .orderBy(asc(s.bids.submittedAt))
    .limit(20);
}
