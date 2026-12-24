import "server-only";
import { and, asc, eq, gt, inArray, isNotNull, isNull, or, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { audit } from "@/lib/audit";
import { REWARD_DAYS } from "@/lib/customer-invite";
import { formatDate } from "@/lib/dates";
import { isDemoEnv } from "@/lib/env";
import { normalizePhone } from "@/lib/vendor-invite";
import { notify } from "@/server/notify";

type Firm = typeof s.businesses.$inferSelect;

const managersOf = (businessId: string) =>
  db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, businessId), inArray(s.businessMembers.role, ["owner", "manager"])));

/** Kendi ikinci firmasını davet edip ödül almayı engeller: aynı vergi numarası, iletişim bilgisi ya da ortak ekip üyesi. */
async function sameOwner(a: Firm, b: Firm) {
  if (a.id === b.id || a.taxNumber === b.taxNumber || a.email.toLowerCase() === b.email.toLowerCase()) return true;
  const phone = normalizePhone(a.phone);
  if (phone && phone === normalizePhone(b.phone)) return true;
  const people = await db.select({ userId: s.businessMembers.userId, businessId: s.businessMembers.businessId }).from(s.businessMembers).where(inArray(s.businessMembers.businessId, [a.id, b.id]));
  const mine = new Set(people.filter((p) => p.businessId === a.id).map((p) => p.userId));
  return people.some((p) => p.businessId === b.id && mine.has(p.userId));
}

/**
 * Davetle gelen firma onaylanınca çağrılır: davet eden firma kendi ilinde REWARD_DAYS gün öne çıkar (süreler eklenir)
 * ve iki firma arasında, davet edilenin onayını bekleyen bir iş ortaklığı önerisi açılır.
 * Bir firma için tek ödül verilir; birden çok firma davet ettiyse kaydın geldiği (ilk işaretlenen) davet geçerlidir.
 */
export async function rewardInviter(businessId: string): Promise<boolean> {
  const invites = await db
    .select()
    .from(s.vendorInvites)
    .where(and(eq(s.vendorInvites.businessId, businessId), eq(s.vendorInvites.source, "business"), isNotNull(s.vendorInvites.registeredAt)))
    .orderBy(asc(s.vendorInvites.registeredAt), asc(s.vendorInvites.createdAt));
  if (!invites.length || invites.some((i) => i.rewardedAt)) return false;
  const inv = invites[0];
  if (!inv.inviterBusinessId) return false;
  const firms = await db.select().from(s.businesses).where(inArray(s.businesses.id, [inv.inviterBusinessId, businessId]));
  const inviter = firms.find((f) => f.id === inv.inviterBusinessId);
  const joined = firms.find((f) => f.id === businessId);
  if (!inviter || !joined || inviter.status !== "approved") return false;
  if (await sameOwner(inviter, joined)) {
    await audit({ actorUserId: null, action: "vendor_invite.reward_skipped", entityType: "business", entityId: inviter.id, metadata: { joined: joined.id, neden: "aynı sahip" } });
    return false;
  }

  const until = await db.transaction(async (tx) => {
    const [claimed] = await tx.update(s.vendorInvites).set({ rewardedAt: new Date() }).where(and(eq(s.vendorInvites.id, inv.id), isNull(s.vendorInvites.rewardedAt))).returning({ id: s.vendorInvites.id });
    if (!claimed) return null;
    const [b] = await tx
      .update(s.businesses)
      .set({ featuredUntil: sql`greatest(coalesce(${s.businesses.featuredUntil}, now()), now()) + make_interval(days => ${REWARD_DAYS})` })
      .where(eq(s.businesses.id, inviter.id))
      .returning({ until: s.businesses.featuredUntil });
    return b.until;
  });
  if (!until) return false;
  await audit({ actorUserId: null, action: "vendor_invite.reward", entityType: "business", entityId: inviter.id, metadata: { joined: joined.id, until: until.toISOString() } });

  const P = s.businessPartnerships;
  const [pair] = await db
    .select({ id: P.id })
    .from(P)
    .where(or(and(eq(P.requesterBusinessId, inviter.id), eq(P.partnerBusinessId, joined.id)), and(eq(P.requesterBusinessId, joined.id), eq(P.partnerBusinessId, inviter.id))))
    .limit(1);
  if (!pair) {
    await db.insert(P).values({
      requesterBusinessId: inviter.id,
      partnerBusinessId: joined.id,
      status: "pending",
      terms: `${inviter.displayName} sizi DüğünOS'a davet etti. Kabul ederseniz iki firma birbirinin profilinde birlikte çalıştığı işletmeler arasında görünür.`,
      referralTerms: { kind: "none" },
    });
    for (const m of await managersOf(joined.id)) await notify(m.userId, { type: "new_request", title: `${inviter.displayName} size iş ortaklığı önerdi`, link: "/isletme/is-ortaklari" }).catch(() => undefined);
  }
  for (const m of await managersOf(inviter.id))
    await notify(m.userId, {
      type: "invite_reward",
      title: `${joined.displayName} onaylandı, ${REWARD_DAYS} gün öne çıkma kazandınız`,
      body: `Firmanız ${formatDate(until)} tarihine kadar kendi ilinizdeki aramalarda "Öne çıkan" olarak görünecek.`,
      link: "/isletme/davet/firma",
    }).catch(() => undefined);
  return true;
}

export type FeaturedFirm = { id: string; slug: string; name: string; category: string; district: string; city: string; logoId: string | null };

/**
 * Bir ilin listelerinde ayrı bölümde gösterilecek "Öne çıkan" firmalar: davet ödülü süren ve merkezi o ilde olanlar.
 * Olağan sıralamaya karışmaz. Yeri dolduran çok firma varsa sıra her gün değişir.
 */
export async function featuredFirms(o: { cityId: number; categoryIds?: string[]; limit?: number }): Promise<FeaturedFirm[]> {
  const b = s.businesses;
  return db
    .select({ id: b.id, slug: b.slug, name: b.displayName, category: s.categories.name, district: s.districts.name, city: s.cities.name, logoId: s.mediaAssets.id })
    .from(b)
    .innerJoin(s.categories, eq(s.categories.id, b.primaryCategoryId))
    .innerJoin(s.districts, eq(s.districts.id, b.districtId))
    .innerJoin(s.cities, eq(s.cities.id, b.cityId))
    .leftJoin(s.mediaAssets, and(eq(s.mediaAssets.id, b.logoAssetId), isNull(s.mediaAssets.deletedAt)))
    .where(
      and(
        gt(b.featuredUntil, new Date()),
        eq(b.cityId, o.cityId),
        eq(b.status, "approved"),
        isDemoEnv ? undefined : eq(b.isDemo, false),
        o.categoryIds?.length ? or(inArray(b.primaryCategoryId, o.categoryIds), sql`exists (select 1 from business_categories bc where bc.business_id = ${b.id} and bc.category_id in ${o.categoryIds})`) : undefined,
      ),
    )
    .orderBy(sql`md5(${b.id}::text || current_date::text)`)
    .limit(o.limit ?? 3);
}
