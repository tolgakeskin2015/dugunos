import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { businessMembers, coupleMembers, mediaAssets } from "@/db/schema";
import { audit } from "@/lib/audit";
import { getAdminPermissions, getViewer } from "@/server/authz";
import { createHmac } from "node:crypto";
import { presignRead, readStored, readVariant, storeVariant } from "@/server/storage";
import { env, isProd } from "@/lib/env";
import { safeEqual, sha256 } from "@/lib/crypto";
import { MAX_VARIANT_BYTES, SHRINK_HEADER, variantSignText, variantWidth } from "@/lib/media-variants";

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

  // Küçük kopya (?w=): hazırsa o, değilse aslı işaretli döner ve Worker kopyayı üretir. Özel dosyaların kopyası yapılmaz.
  const w = asset.accessLevel === "public" && asset.mimeType.startsWith("image/") ? variantWidth(new URL(req.url).searchParams) : null;
  const small = w ? await readVariant(asset.storageKey, w) : null;
  const body = small?.body ?? (await readStored(asset.storageKey).catch(() => null));
  if (!body) return NOT_FOUND();
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": small?.mime ?? asset.mimeType,
      ...(w && !small ? { [SHRINK_HEADER]: String(w) } : {}),
      "Content-Length": String(body.length),
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; sandbox",
      "Content-Disposition": asset.mimeType === "application/pdf" ? "inline" : "inline",
      "Cache-Control": asset.accessLevel === "public" ? "public, max-age=86400" : "private, no-store",
    },
  });
}

/** Worker'ın ürettiği küçük kopyayı kaydeder (imzalı iç istek: cloudflare/media-variants.ts). Asıl dosya değişmez. */
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const w = variantWidth(new URL(req.url).searchParams);
  const at = req.headers.get("x-kopya-at") ?? "";
  if (!w || !/^[0-9a-f-]{36}$/i.test(id) || !/^\d{13}$/.test(at) || Math.abs(Date.now() - Number(at)) > 5 * 60_000 || Number(req.headers.get("content-length") ?? 0) > MAX_VARIANT_BYTES) return NOT_FOUND();
  const body = Buffer.from(await req.arrayBuffer());
  const expected = createHmac("sha256", env.DATA_ENCRYPTION_KEY).update(variantSignText(at, id, w, sha256(body))).digest("hex");
  if (body.length > MAX_VARIANT_BYTES || !safeEqual(req.headers.get("x-kopya-signature") ?? "", expected)) return NOT_FOUND();
  const [asset] = await db.select().from(mediaAssets).where(eq(mediaAssets.id, id)).limit(1);
  if (!asset || asset.deletedAt || asset.accessLevel !== "public") return NOT_FOUND();
  return new Response(null, { status: (await storeVariant(asset.storageKey, w, body)) ? 204 : 400 });
}
