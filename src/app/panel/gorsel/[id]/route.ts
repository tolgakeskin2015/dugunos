import { AuthzError, assertCouple } from "@/server/authz";
import { sitePhotoResponse } from "@/server/queries/site-content";

const NOT_FOUND = () => new Response("Bulunamadı", { status: 404 });

/** Çiftin (ve misafir yetkisi olan aile/planlayıcı üyelerin) panelde kendi site fotoğraflarını görmesi. */
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const ctx = await assertCouple("guests");
    return (await sitePhotoResponse(id, ctx.coupleId)) ?? NOT_FOUND();
  } catch (e) {
    if (e instanceof AuthzError) return NOT_FOUND();
    throw e;
  }
}
