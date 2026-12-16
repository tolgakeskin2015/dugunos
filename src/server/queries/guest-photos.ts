import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { safeEqual } from "@/lib/crypto";
import { isTokenShape } from "@/lib/wedding-site";

/** Misafirin yükleme yetkisi: kişiye özel bağlantı (t) veya masadaki QR anahtarı (k). */
export async function resolvePhotoAccess(slug: string, cred: { t?: string | null; k?: string | null }) {
  const [inv] = await db.select().from(s.invitations).where(and(eq(s.invitations.slug, slug), eq(s.invitations.isPublic, true)));
  if (!inv) return null;
  if (cred.t && isTokenShape(cred.t)) {
    const [g] = await db.select({ id: s.guests.id, fullName: s.guests.fullName }).from(s.guests).where(and(eq(s.guests.inviteToken, cred.t), eq(s.guests.projectId, inv.projectId)));
    if (g) return { inv, guest: g };
  }
  if (cred.k && inv.photoUploadKey && /^[a-f0-9]{32}$/.test(cred.k) && safeEqual(cred.k, inv.photoUploadKey)) return { inv, guest: null };
  return null;
}

export async function approvedGuestPhotos(invitationId: string, limit = 120) {
  return db
    .select({ id: s.guestPhotos.id, uploaderName: s.guestPhotos.uploaderName })
    .from(s.guestPhotos)
    .where(and(eq(s.guestPhotos.invitationId, invitationId), eq(s.guestPhotos.status, "approved")))
    .orderBy(desc(s.guestPhotos.createdAt))
    .limit(limit);
}
