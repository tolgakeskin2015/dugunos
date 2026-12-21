import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { parseCardDesign } from "@/lib/invitation-card";
import { photoIds, visibleContent } from "@/lib/site-content";
import { isTokenShape } from "@/lib/wedding-site";
import { getSiteContent, sitePhotoResponse } from "@/server/queries/site-content";
import { hasSiteAccess } from "@/server/queries/wedding-site";

const NOT_FOUND = () => new Response("Bulunamadı", { status: 404 });

/**
 * Düğün sitesindeki fotoğraflar. Yalnızca yayındaki sitede kullanılan fotoğraflar sunulur:
 * - kişiye özel bağlantı (t) ile tümü,
 * - genel sayfada ise yalnızca genel ziyaretçiye açık bölümlerdekiler (erişim kodu varsa kod girilmiş olmalı).
 */
export async function GET(req: Request, { params }: { params: Promise<{ slug: string; id: string }> }) {
  const { slug, id } = await params;
  const [row] = await db
    .select({ inv: s.invitations, coupleId: s.weddingProjects.coupleId })
    .from(s.invitations)
    .innerJoin(s.weddingProjects, eq(s.weddingProjects.id, s.invitations.projectId))
    .where(and(eq(s.invitations.slug, slug), eq(s.invitations.isPublic, true)));
  if (!row) return NOT_FOUND();
  const t = new URL(req.url).searchParams.get("t");
  let guest = false;
  if (t) {
    if (!isTokenShape(t)) return NOT_FOUND();
    const [g] = await db.select({ id: s.guests.id }).from(s.guests).where(and(eq(s.guests.inviteToken, t), eq(s.guests.projectId, row.inv.projectId)));
    guest = !!g;
  }
  if (!guest && !(await hasSiteAccess(row.inv))) return NOT_FOUND();
  const { content } = await getSiteContent(row.inv.projectId);
  const allowed = photoIds(visibleContent(content, guest ? "misafir" : "genel"));
  const card = guest ? parseCardDesign(row.inv.card) : null;
  if (card?.attach && card.photo) allowed.push(card.photo.id);
  if (!allowed.includes(id)) return NOT_FOUND();
  return (await sitePhotoResponse(id, row.coupleId)) ?? NOT_FOUND();
}
