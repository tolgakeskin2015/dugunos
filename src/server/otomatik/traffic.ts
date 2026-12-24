import "server-only";
import { and, desc, eq, gte, inArray, isNull, lte, sql } from "drizzle-orm";
import { cookies } from "next/headers";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { getSessionViewer } from "@/lib/auth/session";
import { todayISO } from "@/lib/dates";
import { requestMeta } from "@/lib/request";
import { UNKNOWN_SOURCE, classify, isBot, isLinkCode, linkCampaign, parsePostCode, postCampaign, type Classified, type RawSource, type TrafficMedium } from "@/lib/traffic";

const str = z.string().max(300).optional();
const rawSchema = z.object({ k: str, us: str, um: str, uc: str, g: z.boolean().optional(), r: str, p: str });

/** Takip kodunun karşılığı. Bilinmeyen kod yok sayılır: adresle oynayarak sahte kampanya oluşturulamaz. */
async function resolveCode(k: string | undefined): Promise<{ source: string; medium: TrafficMedium; campaign: string } | null> {
  if (!k) return null;
  const post = parsePostCode(k);
  if (post) {
    const [row] = await db.select({ id: s.socialPosts.id }).from(s.socialPosts).where(sql`${s.socialPosts.id}::text like ${`${post.idPrefix}%`}`).limit(1);
    return row ? { source: post.platform, medium: "sosyal", campaign: postCampaign(post.idPrefix) } : null;
  }
  if (!isLinkCode(k)) return null;
  const [link] = await db.select({ channel: s.trackingLinks.channel, medium: s.trackingLinks.medium }).from(s.trackingLinks).where(eq(s.trackingLinks.code, k)).limit(1);
  return link ? { source: link.channel, medium: link.medium, campaign: linkCampaign(k) } : null;
}

async function resolve(input: unknown, userAgent: string): Promise<Classified | null> {
  const parsed = rawSchema.safeParse(input);
  if (!parsed.success) return null;
  const raw: RawSource = parsed.data;
  return classify(raw, { userAgent, link: await resolveCode(raw.k) });
}

type Counter = "visits" | "coupleSignups" | "businessSignups";
async function bump(c: Classified, counter: Counter) {
  const t = s.trafficDaily;
  await db
    .insert(t)
    .values({ day: todayISO(), ...c, [counter]: 1 })
    .onConflictDoUpdate({ target: [t.day, t.source, t.medium, t.campaign, t.landing], set: { [counter]: sql`${t[counter]} + 1` } });
}

/** Bir ziyareti sayar. Yöneticilerin kendi ziyaretleri ve botlar sayılmaz. */
export async function recordVisit(input: unknown): Promise<boolean> {
  const { userAgent } = await requestMeta();
  if (isBot(userAgent)) return false;
  if ((await cookies()).get("dos_session") && (await getSessionViewer())?.accountType === "admin") return false;
  const c = await resolve(input, userAgent);
  if (!c) return false;
  await bump(c, "visits");
  return true;
}

/** Yeni üyeliği geldiği kaynağa yazar. Sayım hatası kaydı asla engellemez. */
export async function recordSignup(kind: "couple" | "business", field: FormDataEntryValue | null, opts: { invited?: boolean } = {}) {
  try {
    const { userAgent } = await requestMeta();
    let input: unknown = null;
    if (typeof field === "string" && field && field.length < 2000) {
      try {
        input = JSON.parse(field);
      } catch {}
    }
    let c: Classified = (input ? await resolve(input, userAgent) : null) ?? UNKNOWN_SOURCE;
    if (opts.invited && (c.medium === "bilinmiyor" || c.medium === "dogrudan")) c = { source: kind === "couple" ? "musteri-davet" : "firma-davet", medium: "davet", campaign: "", landing: c.landing };
    await bump(c, kind === "couple" ? "coupleSignups" : "businessSignups");
  } catch (e) {
    console.error("[ziyaret] üyelik kaynağı yazılamadı", e instanceof Error ? e.message : e);
  }
}

// ───────────── Raporlar ─────────────

const total = {
  visits: sql<number>`coalesce(sum(${s.trafficDaily.visits}), 0)`.mapWith(Number),
  couples: sql<number>`coalesce(sum(${s.trafficDaily.coupleSignups}), 0)`.mapWith(Number),
  businesses: sql<number>`coalesce(sum(${s.trafficDaily.businessSignups}), 0)`.mapWith(Number),
};
export type Totals = { visits: number; couples: number; businesses: number };

/** "2026-12-23" + n gün */
export const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);

const between = (from: string, to: string) => and(gte(s.trafficDaily.day, from), lte(s.trafficDaily.day, to));

export async function trafficTotals(from: string, to: string): Promise<Totals> {
  const [r] = await db.select(total).from(s.trafficDaily).where(between(from, to));
  return r;
}

export async function firstTrafficDay(): Promise<string | null> {
  const [r] = await db.select({ d: sql<string | null>`min(${s.trafficDaily.day})::text` }).from(s.trafficDaily);
  return r?.d ?? null;
}

const byResult = [desc(sql`sum(${s.trafficDaily.coupleSignups}) + sum(${s.trafficDaily.businessSignups})`), desc(sql`sum(${s.trafficDaily.visits})`)];

export async function trafficBySource(from: string, to: string, limit = 25) {
  return db
    .select({ source: s.trafficDaily.source, medium: s.trafficDaily.medium, ...total })
    .from(s.trafficDaily)
    .where(between(from, to))
    .groupBy(s.trafficDaily.source, s.trafficDaily.medium)
    .orderBy(...byResult)
    .limit(limit);
}

export async function trafficByLanding(from: string, to: string, limit = 12) {
  return db
    .select({ landing: s.trafficDaily.landing, ...total })
    .from(s.trafficDaily)
    .where(and(between(from, to), sql`${s.trafficDaily.landing} <> ''`))
    .groupBy(s.trafficDaily.landing)
    .orderBy(...byResult)
    .limit(limit);
}

/** Paylaşım, reklam ve bağlantı bazında sonuç; adlarıyla birlikte. */
export async function trafficByCampaign(from: string, to: string, limit = 25) {
  const rows = await db
    .select({ campaign: s.trafficDaily.campaign, source: s.trafficDaily.source, medium: s.trafficDaily.medium, ...total })
    .from(s.trafficDaily)
    .where(and(between(from, to), sql`${s.trafficDaily.campaign} <> ''`))
    .groupBy(s.trafficDaily.campaign, s.trafficDaily.source, s.trafficDaily.medium)
    .orderBy(...byResult)
    .limit(limit);
  const codes = rows.filter((r) => r.campaign.startsWith("k:")).map((r) => r.campaign.slice(2));
  const posts = [...new Set(rows.filter((r) => r.campaign.startsWith("p:")).map((r) => r.campaign.slice(2)))];
  const links = codes.length ? await db.select({ code: s.trackingLinks.code, name: s.trackingLinks.name }).from(s.trackingLinks).where(inArray(s.trackingLinks.code, codes)) : [];
  const titles = posts.length ? await db.select({ id: s.socialPosts.id, title: s.socialPosts.title }).from(s.socialPosts).where(inArray(sql`left(${s.socialPosts.id}::text, 8)`, posts)) : [];
  return rows.map((r) => {
    const post = r.campaign.startsWith("p:") ? titles.find((t) => t.id.startsWith(r.campaign.slice(2))) : undefined;
    const link = r.campaign.startsWith("k:") ? links.find((l) => l.code === r.campaign.slice(2)) : undefined;
    return {
      ...r,
      name: post?.title ?? link?.name ?? (/^[kp]:/.test(r.campaign) ? "Silinmiş kayıt" : r.campaign),
      kind: r.campaign.startsWith("p:") ? ("gonderi" as const) : r.campaign.startsWith("k:") ? ("baglanti" as const) : ("kampanya" as const),
      href: post ? `/yonetim/sosyal-medya/${post.id}` : link ? "/yonetim/otomatik/ziyaretler/baglantilar" : undefined,
    };
  });
}

export async function trafficByDay(from: string, to: string) {
  return db.select({ day: s.trafficDaily.day, ...total }).from(s.trafficDaily).where(between(from, to)).groupBy(s.trafficDaily.day).orderBy(s.trafficDaily.day);
}

/** Takip bağlantıları, başlangıçtan bugüne toplam sonuçlarıyla. */
export async function linksWithResults(opts: { archived?: boolean } = {}) {
  const links = await db
    .select()
    .from(s.trackingLinks)
    .where(opts.archived ? sql`${s.trackingLinks.archivedAt} is not null` : isNull(s.trackingLinks.archivedAt))
    .orderBy(desc(s.trackingLinks.createdAt))
    .limit(200);
  if (!links.length) return [];
  const sums = await db
    .select({ campaign: s.trafficDaily.campaign, ...total })
    .from(s.trafficDaily)
    .where(inArray(s.trafficDaily.campaign, links.map((l) => linkCampaign(l.code))))
    .groupBy(s.trafficDaily.campaign);
  return links.map((l) => {
    const r = sums.find((x) => x.campaign === linkCampaign(l.code)) ?? { visits: 0, couples: 0, businesses: 0 };
    const members = r.couples + r.businesses;
    return { ...l, visits: r.visits, couples: r.couples, businesses: r.businesses, members, costPerMember: l.spent > 0 && members > 0 ? Math.round(l.spent / members) : null };
  });
}
