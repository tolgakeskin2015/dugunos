import "server-only";
import { and, eq, gte, sql } from "drizzle-orm";
import { cookies } from "next/headers";
import { db } from "@/db";
import * as s from "@/db/schema";
import { getSessionViewer } from "@/lib/auth/session";
import { todayISO } from "@/lib/dates";
import { FIRM_LINK_KINDS, isFirmLinkKind, readFirmLinks, type FirmLinkKind } from "@/lib/firm-links";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { isBot } from "@/lib/traffic";

/**
 * Bir tıklamayı sayar. Aynı kişinin aynı bağlantıya bir saat içindeki tekrarları, firmanın kendi ekibi,
 * yöneticiler ve botlar sayılmaz; tıklayan hakkında kayıt tutulmaz.
 */
export async function recordLinkClick(businessId: string, kind: FirmLinkKind): Promise<boolean> {
  const { ip, userAgent } = await requestMeta();
  if (isBot(userAgent)) return false;
  if (!(await rateLimit(`baglanti:${ip}`, 60, 3600)) || !(await rateLimit(`baglanti:${ip}:${businessId}:${kind}`, 1, 3600))) return false;
  const [b] = await db.select({ website: s.businesses.website, settings: s.businesses.settings }).from(s.businesses).where(and(eq(s.businesses.id, businessId), eq(s.businesses.status, "approved")));
  if (!b || !readFirmLinks(b).some((l) => l.kind === kind)) return false;
  if ((await cookies()).get("dos_session")) {
    const viewer = await getSessionViewer();
    if (viewer?.accountType === "admin") return false;
    if (viewer && (await db.$count(s.businessMembers, and(eq(s.businessMembers.businessId, businessId), eq(s.businessMembers.userId, viewer.id))))) return false;
  }
  const t = s.businessLinkClicks;
  await db.insert(t).values({ businessId, day: todayISO(), kind, clicks: 1 }).onConflictDoUpdate({ target: [t.businessId, t.day, t.kind], set: { clicks: sql`${t.clicks} + 1` } });
  return true;
}

export type LinkClicks = { total: number; byKind: Record<FirmLinkKind, number> };
/** Bağlantı tıklamaları; businessId verilmezse tüm firmaların toplamı (yönetim). */
export async function linkClicks(from: string, businessId?: string): Promise<LinkClicks> {
  const t = s.businessLinkClicks;
  const rows = await db.select({ kind: t.kind, n: sql<number>`sum(${t.clicks})::int` }).from(t).where(and(gte(t.day, from), businessId ? eq(t.businessId, businessId) : undefined)).groupBy(t.kind);
  const byKind = Object.fromEntries(FIRM_LINK_KINDS.map((k) => [k, 0])) as LinkClicks["byKind"];
  for (const r of rows) if (isFirmLinkKind(r.kind)) byKind[r.kind] = r.n;
  return { total: Object.values(byKind).reduce((a, n) => a + n, 0), byKind };
}

/** Aynı dönemde oluşturulan teklif talebi sayısı: çiftler teklif istemeden mi çıkıyor sorusu için. */
export const quoteRequestCount = (from: string) => db.$count(s.requests, gte(s.requests.createdAt, new Date(`${from}T00:00:00+03:00`)));
