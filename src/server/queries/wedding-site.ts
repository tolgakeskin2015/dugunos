import "server-only";
import { and, asc, eq, isNull, like, or } from "drizzle-orm";
import { cookies } from "next/headers";
import { sha256 } from "@/lib/crypto";
import { db } from "@/db";
import * as s from "@/db/schema";
import { isTokenShape } from "@/lib/wedding-site";

const MAP_HOSTS = ["maps.google.com", "www.google.com", "google.com", "goo.gl", "maps.app.goo.gl", "maps.apple.com", "yandex.com.tr", "yandex.com"];

/** Yalnızca bilinen harita servislerine https bağlantısı kabul edilir (davetiye üzerinden kimlik avı bağlantısı paylaşılmasın). */
export function isAllowedMapUrl(v: string) {
  try {
    const u = new URL(v);
    if (u.protocol !== "https:" || !MAP_HOSTS.includes(u.hostname)) return false;
    if ((u.hostname === "www.google.com" || u.hostname === "google.com") && !u.pathname.startsWith("/maps")) return false;
    if (u.hostname === "goo.gl" && !u.pathname.startsWith("/maps")) return false;
    if (u.hostname.startsWith("yandex") && !/^\/(harita|maps)/.test(u.pathname)) return false;
    return true;
  } catch {
    return false;
  }
}

export const accessCookieName = (invitationId: string) => `dos_dv_${invitationId.slice(0, 8)}`;
export const accessCookieValue = (invitationId: string, codeHash: string) => sha256(`${invitationId}:${codeHash}`);
/** Misafire özel bağlantının sahibi olan misafiri ve yayındaki davetiyeyi bulur. */
export async function loadGuestInvite(slug: string, token: string) {
  if (!isTokenShape(token)) return null;
  const [row] = await db
    .select({ guest: s.guests, invitation: s.invitations })
    .from(s.guests)
    .innerJoin(s.invitations, eq(s.invitations.projectId, s.guests.projectId))
    .where(and(eq(s.guests.inviteToken, token), eq(s.invitations.slug, slug), eq(s.invitations.isPublic, true)));
  return row ?? null;
}


/** Genel düğün sayfası: yalnızca yayındaysa döner. Misafir listesi hiçbir zaman dönmez. */
export async function getPublicWeddingSite(slug: string) {
  const [row] = await db
    .select({ invitation: s.invitations, weddingDate: s.weddingProjects.weddingDate, weddingTime: s.weddingProjects.weddingTime, cityName: s.cities.name, districtName: s.districts.name })
    .from(s.invitations)
    .innerJoin(s.weddingProjects, eq(s.weddingProjects.id, s.invitations.projectId))
    .leftJoin(s.cities, eq(s.cities.id, s.weddingProjects.cityId))
    .leftJoin(s.districts, eq(s.districts.id, s.weddingProjects.districtId))
    .where(and(eq(s.invitations.slug, slug), eq(s.invitations.isPublic, true)));
  return row ?? null;
}

export async function hasSiteAccess(invitation: { id: string; accessCodeHash: string | null }) {
  if (!invitation.accessCodeHash) return true;
  const v = (await cookies()).get(accessCookieName(invitation.id))?.value;
  return !!v && v === accessCookieValue(invitation.id, invitation.accessCodeHash);
}

/** Misafir bağlantıyı ilk açtığında görüldü olarak işaretlenir (çift "açıldı" bilgisini görür). */
export async function markInviteViewed(guestId: string) {
  await db.update(s.guests).set({ inviteViewedAt: new Date() }).where(and(eq(s.guests.id, guestId), isNull(s.guests.inviteViewedAt)));
}

export async function getCoupleWeddingSite(projectId: string) {
  const [inv] = await db.select().from(s.invitations).where(eq(s.invitations.projectId, projectId));
  return inv ?? null;
}

export async function listGuestsForProject(projectId: string) {
  return db.select().from(s.guests).where(eq(s.guests.projectId, projectId)).orderBy(asc(s.guests.fullName));
}

/** Önerilen adres başka bir çift tarafından alınmışsa sonuna sayı ekleyerek boş olanı bulur. */
export async function freeSiteSlug(base: string): Promise<string> {
  const rows = await db.select({ slug: s.invitations.slug }).from(s.invitations).where(or(eq(s.invitations.slug, base), like(s.invitations.slug, `${base}-%`)));
  const taken = new Set(rows.map((r) => r.slug));
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
}
