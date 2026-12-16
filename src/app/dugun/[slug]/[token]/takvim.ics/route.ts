import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { buildIcs } from "@/lib/wedding-site";
import { loadGuestInvite } from "@/server/queries/wedding-site";

export async function GET(_: Request, { params }: { params: Promise<{ slug: string; token: string }> }) {
  const { slug, token } = await params;
  const row = await loadGuestInvite(slug, token);
  if (!row) return new Response("Bulunamadı", { status: 404 });
  const [p] = await db.select({ d: s.weddingProjects.weddingDate, t: s.weddingProjects.weddingTime }).from(s.weddingProjects).where(eq(s.weddingProjects.id, row.guest.projectId));
  if (!p?.d) return new Response("Tarih belirlenmedi", { status: 404 });
  const ics = buildIcs({ uid: `${row.invitation.id}@dugunos.com`, title: row.invitation.title, date: p.d, time: p.t, location: [row.invitation.venueName, row.invitation.venueAddress].filter(Boolean).join(", ") });
  return new Response(ics, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="dugun.ics"', "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
}
