import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { businessMembers, coupleMembers, mediaAssets } from "@/db/schema";
import { audit } from "@/lib/audit";
import { getAdminPermissions, getViewer } from "@/server/authz";
import { presignRead, readStored, readVariant } from "@/server/storage";
import { isProd } from "@/lib/env";
import { variantWidth } from "@/lib/media-variants";

const NOT_FOUND = () => new Response("Bulunamadı", { status: 404 });

/**
 * Yüklenen dosyaları sunar. Herkese açık dosyalar (işletme logosu, galeri) önbelleğe alınabilir.
 * Özel dosyalar yalnızca sahibine, ilgili işletmenin/çiftin üyelerine veya yetkili yöneticiye gösterilir;
 * yönetici erişimi hassas işlem olarak denetim kaydına yazılır. Yetkisiz isteklere 404 döner (varlık ifşa edilmez).
 */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NOT_FOUND();
  const [asset] = await db.select().from(mediaAssets).where(eq(mediaAssets.id, id)).limit(1);
  if (!asset || asset.deletedAt) return NOT_FOUND();

  if (asset.accessLevel !== "public") {
    const viewer = await getViewer();
    if (!viewer) return NOT_FOUND();
    let allowed = asset.ownerUserId === viewer.id;
    if (!allowed && asset.businessId) {
      const [m] = await db.select({ id: businessMembers.id }).from(businessMembers).where(and(eq(businessMembers.businessId, asset.businessId), eq(businessMembers.userId, viewer.id)));
      allowed = !!m;
    }
    if (!allowed && asset.coupleId) {
      const [m] = await db.select({ id: coupleMembers.id }).from(coupleMembers).where(and(eq(coupleMembers.coupleId, asset.coupleId), eq(coupleMembers.userId, viewer.id), eq(coupleMembers.role, "partner")));
      allowed = !!m;
    }
    // Yönetici erişimi canlıda yalnızca 2FA açık hesaplara (belge ve hassas dosyalar)
    if (!allowed && viewer.accountType === "admin" && (!isProd || viewer.totpEnabled)) {
      const perms = await getAdminPermissions(viewer.id);
      const reviewDoc = asset.purpose === "license" && perms.has("admin.businesses.review");
      // Gerçek düğün fotoğrafları yayından önce içerik ekibince denetlenir
      const contentReview = asset.purpose === "real_wedding" && perms.has("admin.content.manage");
      const companyDoc = asset.purpose === "company_document" && perms.has("admin.accounting.manage");
      if (reviewDoc || contentReview || companyDoc || perms.has("admin.sensitive.view")) {
        allowed = true;
        await audit({ actorUserId: viewer.id, action: "media.view", entityType: "media_asset", entityId: asset.id, sensitive: true, metadata: { purpose: asset.purpose } });
      }
    }
    if (!allowed) return NOT_FOUND();
  }

  // Videolar Worker belleğinden geçmez; tarayıcı ileri-geri sarabilsin diye depolamadaki imzalı adrese yönlendirilir
  if (asset.accessLevel === "public" && asset.mimeType.startsWith("video/")) {
    const url = await presignRead(asset.storageKey);
    if (url) return new Response(null, { status: 302, headers: { Location: url, "Cache-Control": "private, max-age=3600" } });
  }

  // Küçük kopya (?w=): hazırsa o, değilse aslı kısa önbellekle sunulur. Özel dosyaların kopyası yapılmaz.
  const w = asset.accessLevel === "public" && asset.mimeType.startsWith("image/") ? variantWidth(new URL(req.url).searchParams) : null;
  const small = w && asset.width ? await readVariant(asset.storageKey, w) : null;
  const waiting = w && !small && asset.width !== 0;
  const body = small?.body ?? (await readStored(asset.storageKey).catch(() => null));
  if (!body) return NOT_FOUND();
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": small?.mime ?? asset.mimeType,
      "Content-Length": String(body.length),
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox",
      "Content-Disposition": asset.mimeType === "application/pdf" ? "inline" : "inline",
      "Cache-Control": asset.accessLevel === "public" ? (waiting ? "public, max-age=300" : "public, max-age=86400") : "private, no-store",
    },
  });
}
