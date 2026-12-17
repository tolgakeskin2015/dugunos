"use server";
import { notify } from "@/server/notify";
import { revalidatePath } from "next/cache";
import { and, count, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { AuthzError, assertCouple } from "@/server/authz";
import { UploadError, storeUpload } from "@/server/storage";
import { resolvePhotoAccess } from "@/server/queries/guest-photos";

const MAX_PER_WEDDING = 1500;
const newKey = () => crypto.randomUUID().replace(/-/g, "");

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError || e instanceof UploadError) return { error: e.message };
  throw e;
}

/** Fotoğraf paylaşımını açar/kapatır; açarken QR bağlantı anahtarı oluşturur. "rotate" eski QR'ı geçersiz kılar. */
export async function setPhotoSharing(fd: FormData) {
  const ctx = await assertCouple("guests", { edit: true });
  const op = z.enum(["on", "off", "rotate"]).parse(fd.get("op"));
  const [inv] = await db.select().from(s.invitations).where(eq(s.invitations.projectId, ctx.projectId));
  if (!inv) throw new AuthzError("Önce düğün sitenizi oluşturun.");
  await db
    .update(s.invitations)
    .set(op === "off" ? { photoUploadEnabled: false } : { photoUploadEnabled: true, photoUploadKey: op === "rotate" || !inv.photoUploadKey ? newKey() : inv.photoUploadKey })
    .where(eq(s.invitations.id, inv.id));
  revalidatePath("/panel/dugun-sitesi");
  revalidatePath("/panel/fotograflar");
}

export async function submitGuestPhoto(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const slug = z.string().max(80).parse(fd.get("slug") ?? "");
    const { ip } = await requestMeta();
    if (!(await rateLimit(`gp:${ip}`, 40, 3600))) return { error: "Kısa sürede çok fazla fotoğraf yüklendi. Biraz sonra tekrar deneyin." };
    const access = await resolvePhotoAccess(slug, { t: fd.get("t") as string | null, k: fd.get("k") as string | null });
    if (!access || !access.inv.photoUploadEnabled) return { error: "Fotoğraf paylaşımı şu an kapalı." };
    const [{ n }] = await db.select({ n: count() }).from(s.guestPhotos).where(eq(s.guestPhotos.invitationId, access.inv.id));
    if (n >= MAX_PER_WEDDING) return { error: "Bu düğün için fotoğraf sınırına ulaşıldı." };
    const name = z.string().trim().max(120).parse(fd.get("name") ?? "") || access.guest?.fullName || null;
    const [project] = await db.select({ coupleId: s.weddingProjects.coupleId, createdBy: s.couples.createdBy }).from(s.weddingProjects).innerJoin(s.couples, eq(s.couples.id, s.weddingProjects.coupleId)).where(eq(s.weddingProjects.id, access.inv.projectId));
    const pendingBefore = await db.$count(s.guestPhotos, and(eq(s.guestPhotos.invitationId, access.inv.id), eq(s.guestPhotos.status, "pending")));
    const files = fd.getAll("files").filter((f): f is File => f instanceof File && f.size > 0).slice(0, 5);
    if (!files.length) return { error: "Fotoğraf seçin." };
    for (const file of files) {
      // Dosya özeldir: misafirler yalnızca çiftin onayladığı fotoğrafları görür
      const media = await storeUpload(file, { purpose: "guest_photo", ownerUserId: project.createdBy, coupleId: project.coupleId, accessLevel: "private", allow: ["image"] });
      await db.insert(s.guestPhotos).values({ invitationId: access.inv.id, mediaId: media.id, guestId: access.guest?.id ?? null, uploaderName: name });
    }
    // Çifte yalnızca onay kuyruğu boşken ilk yüklemede haber verilir (her fotoğrafta e-posta yağmasın)
    if (pendingBefore === 0) {
      const partners = await db.select({ userId: s.coupleMembers.userId }).from(s.coupleMembers).where(and(eq(s.coupleMembers.coupleId, project.coupleId), eq(s.coupleMembers.role, "partner")));
      for (const p of partners) await notify(p.userId, { type: "guest_photo", title: "Misafirlerinizden yeni fotoğraflar geldi", body: "Onayladığınız fotoğraflar misafir galerisinde görünür.", link: "/panel/fotograflar" });
    }
    revalidatePath("/panel/fotograflar");
    return { ok: true, message: files.length > 1 ? `${files.length} fotoğraf çifte iletildi. Teşekkürler!` : "Fotoğrafınız çifte iletildi. Teşekkürler!" };
  } catch (e) {
    return fail(e);
  }
}

export async function moderateGuestPhoto(fd: FormData) {
  const ctx = await assertCouple("guests", { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  const op = z.enum(["approved", "hidden", "pending", "delete"]).parse(fd.get("op"));
  const [row] = await db
    .select({ p: s.guestPhotos })
    .from(s.guestPhotos)
    .innerJoin(s.invitations, eq(s.invitations.id, s.guestPhotos.invitationId))
    .where(and(eq(s.guestPhotos.id, id), eq(s.invitations.projectId, ctx.projectId)));
  if (!row) return;
  if (op === "delete") {
    await db.delete(s.guestPhotos).where(eq(s.guestPhotos.id, id));
    await db.update(s.mediaAssets).set({ deletedAt: new Date() }).where(eq(s.mediaAssets.id, row.p.mediaId));
  } else await db.update(s.guestPhotos).set({ status: op }).where(eq(s.guestPhotos.id, id));
  revalidatePath("/panel/fotograflar");
}
