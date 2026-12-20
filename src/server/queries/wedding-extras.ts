import "server-only";
import { and, asc, desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { isInvited } from "@/lib/wedding-events";

export async function listEvents(projectId: string) {
  return db.select().from(s.weddingEvents).where(eq(s.weddingEvents.projectId, projectId)).orderBy(asc(s.weddingEvents.eventDate), asc(s.weddingEvents.eventTime), asc(s.weddingEvents.sortOrder));
}

export async function listEventRows(projectId: string) {
  return db
    .select({ guestId: s.guestEventRsvps.guestId, eventId: s.guestEventRsvps.eventId, invited: s.guestEventRsvps.invited, status: s.guestEventRsvps.status, attendingCount: s.guestEventRsvps.attendingCount })
    .from(s.guestEventRsvps)
    .innerJoin(s.weddingEvents, eq(s.weddingEvents.id, s.guestEventRsvps.eventId))
    .where(eq(s.weddingEvents.projectId, projectId));
}

/** Misafirin davetli olduğu etkinlikler ve her birindeki yanıtı */
export async function eventsForGuest(projectId: string, guestId: string) {
  const events = await listEvents(projectId);
  if (!events.length) return [];
  const rows = await db.select().from(s.guestEventRsvps).where(and(eq(s.guestEventRsvps.guestId, guestId), inArray(s.guestEventRsvps.eventId, events.map((e) => e.id))));
  const idx = new Map(rows.map((r) => [r.eventId, r]));
  return events.filter((e) => isInvited(e, idx.get(e.id))).map((e) => ({ event: e, rsvp: idx.get(e.id) ?? null }));
}

/** Genel sayfada yalnızca tüm misafirlere açık etkinlikler gösterilir (ör. kına özel davetli olabilir). */
export async function publicEvents(projectId: string) {
  return (await listEvents(projectId)).filter((e) => e.allGuests);
}

export async function approvedGuestbook(invitationId: string) {
  return db
    .select({ id: s.guestbookEntries.id, authorName: s.guestbookEntries.authorName, message: s.guestbookEntries.message, createdAt: s.guestbookEntries.createdAt })
    .from(s.guestbookEntries)
    .where(and(eq(s.guestbookEntries.invitationId, invitationId), eq(s.guestbookEntries.status, "approved")))
    .orderBy(desc(s.guestbookEntries.createdAt))
    .limit(100);
}

export async function allGuestbook(invitationId: string) {
  return db.select().from(s.guestbookEntries).where(eq(s.guestbookEntries.invitationId, invitationId)).orderBy(desc(s.guestbookEntries.createdAt)).limit(300);
}

export async function tableNameForGuest(guestId: string) {
  const [r] = await db.select({ name: s.seatingTables.name }).from(s.guests).innerJoin(s.seatingTables, eq(s.seatingTables.id, s.guests.seatingTableId)).where(eq(s.guests.id, guestId));
  return r?.name ?? null;
}
