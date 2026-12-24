import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { buildCalendar } from "@/lib/wedding-site";
import { eventsForGuest } from "@/server/queries/wedding-extras";
import { loadGuestInvite } from "@/server/queries/wedding-site";

export async function GET(_: Request, { params }: { params: Promise<{ slug: string; token: string }> }) {
  const { slug, token } = await params;
  const row = await loadGuestInvite(slug, token);
  if (!row) return new Response("Bulunamadı", { status: 404 });
  const { invitation, guest } = row;
  const [[p], own] = await Promise.all([
    db.select({ d: s.weddingProjects.weddingDate, t: s.weddingProjects.weddingTime }).from(s.weddingProjects).where(eq(s.weddingProjects.id, guest.projectId)),
    eventsForGuest(guest.projectId, guest.id),
  ]);
  const place = [invitation.venueName, invitation.venueAddress].filter(Boolean).join(", ");
  // Misafirin davetli olduğu etkinlikler; hiçbirinin tarihi yoksa düğün günü
  const events = own.flatMap(({ event: e }) => (e.eventDate ? [{ uid: `${e.id}@dugunos.com`, title: `${invitation.title} · ${e.title}`, date: e.eventDate, time: e.eventTime, location: [e.venueName, e.venueAddress].filter(Boolean).join(", ") || (e.kind === "dugun" ? place : "") }] : []));
  if (!events.length) {
    if (!p?.d) return new Response("Tarih belirlenmedi", { status: 404 });
    events.push({ uid: `${invitation.id}@dugunos.com`, title: invitation.title, date: p.d, time: p.t, location: place });
  }
  const ics = buildCalendar(events);
  return new Response(ics, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="dugun.ics"', "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
}
