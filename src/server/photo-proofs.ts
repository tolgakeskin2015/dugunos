import "server-only";
import { and, asc, count, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { todayISO } from "@/lib/dates";
import { rateLimit } from "@/lib/rate-limit";
import type { BusinessContext } from "@/server/authz";
import { deleteStored, storeUpload } from "@/server/storage";

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
export type ProofKind = "photo" | "album";
/** İş başına üst sınırlar; firma toplamı depolama maliyetini sınırlar (küçük kopyalar, kare başına ~250 KB). */
export const PROOF_LIMITS: Record<ProofKind, number> = { photo: 400, album: 60 };
const MAX_PER_BUSINESS = 6000;

export async function proofOf(businessId: string, reservationId: string) {
  const [p] = await db.select().from(s.photoProofs).where(and(eq(s.photoProofs.reservationId, reservationId), eq(s.photoProofs.businessId, businessId)));
  if (!p) return null;
  return { proof: p, items: await proofItems(p.id) };
}
export const proofItems = (proofId: string) =>
  db
    .select({ id: s.photoProofItems.id, kind: s.photoProofItems.kind, name: s.photoProofItems.name, picked: s.photoProofItems.picked, mediaId: s.photoProofItems.mediaId, thumbId: s.photoProofItems.thumbId })
    .from(s.photoProofItems)
    .where(eq(s.photoProofItems.proofId, proofId))
    // Fotoğraflar aynı anda yüklendiği için sıra dosya adına göredir (IMG_9 → IMG_10)
    .orderBy(asc(sql`${s.photoProofItems.name} collate "C"`), asc(s.photoProofItems.id))
    .then((rows) => rows.sort((a, b) => a.name.localeCompare(b.name, "tr", { numeric: true })));

/** Çiftin elindeki bağlantı. Kapatılmış bağlantı ve askıya alınmış firma için null döner. */
export async function proofByToken(token: string) {
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return null;
  const [r] = await db
    .select({ proof: s.photoProofs, title: s.reservations.title, business: s.businesses.displayName, status: s.businesses.status, primaryCategoryId: s.businesses.primaryCategoryId, settings: s.businesses.settings })
    .from(s.photoProofs)
    .innerJoin(s.reservations, eq(s.reservations.id, s.photoProofs.reservationId))
    .innerJoin(s.businesses, eq(s.businesses.id, s.photoProofs.businessId))
    .where(eq(s.photoProofs.token, token));
  return r && r.proof.isActive && r.status !== "suspended" ? r : null;
}

/** İş takibindeki adımı yapılan işleme göre (çiftin yanıtı, yükleme, dönüş) işaretler ya da geri açar. */
export async function markStep(tx: Tx, p: { reservationId: string; businessId: string }, step: string, done: boolean) {
  const patch = done ? JSON.stringify({ [step]: todayISO() }) : "{}";
  await tx
    .insert(s.jobSheets)
    .values({ reservationId: p.reservationId, businessId: p.businessId, steps: done ? { [step]: todayISO() } : {} })
    .onConflictDoUpdate({ target: s.jobSheets.reservationId, set: { steps: sql`(${s.jobSheets.steps} - ${step}::text) || ${patch}::jsonb`, updatedAt: new Date() } });
}

const uploadSchema = z.object({ proofId: z.string().uuid(), kind: z.enum(["photo", "album"]), name: z.string().trim().min(1).max(160) });

/** Tarayıcıda küçültülmüş kareyi (büyük + küçük kopya) kaydeder. */
export async function addProofItem(ctx: BusinessContext, fd: FormData): Promise<{ id: string } | { error: string }> {
  const p = uploadSchema.safeParse({ proofId: fd.get("proofId"), kind: fd.get("kind"), name: String(fd.get("name") ?? "").slice(0, 160) });
  const file = fd.get("file");
  const thumb = fd.get("thumb");
  if (!p.success || !(file instanceof File) || !(thumb instanceof File)) return { error: "Fotoğraf okunamadı." };
  // Kareler tarayıcıda küçültülür; aslını göndermeye çalışan istek depolamayı doldurmasın
  if (file.size > 3 * 1024 * 1024 || thumb.size > 1024 * 1024) return { error: "Fotoğraf küçültülemedi." };
  const [proof] = await db.select().from(s.photoProofs).where(and(eq(s.photoProofs.id, p.data.proofId), eq(s.photoProofs.businessId, ctx.businessId)));
  if (!proof) return { error: "Kayıt bulunamadı." };
  if (!(await rateLimit(`proof:${ctx.businessId}`, 2000, 3600))) return { error: "Kısa sürede çok fazla fotoğraf yüklendi. Bir saat sonra devam edin." };
  if (p.data.kind === "photo" && proof.submittedAt) return { error: "Müşteri seçimini gönderdi. Yeni fotoğraf eklemek için önce seçimi yeniden açın." };
  const [{ n }] = await db.select({ n: count() }).from(s.photoProofItems).where(and(eq(s.photoProofItems.proofId, proof.id), eq(s.photoProofItems.kind, p.data.kind)));
  if (n >= PROOF_LIMITS[p.data.kind]) return { error: `Bir iş için en fazla ${PROOF_LIMITS[p.data.kind]} ${p.data.kind === "photo" ? "fotoğraf" : "tasarım sayfası"} yüklenebilir.` };
  const [{ all }] = await db.select({ all: count() }).from(s.photoProofItems).innerJoin(s.photoProofs, eq(s.photoProofs.id, s.photoProofItems.proofId)).where(eq(s.photoProofs.businessId, ctx.businessId));
  if (all >= MAX_PER_BUSINESS) return { error: "Firmanızın fotoğraf alanı doldu. Teslim ettiğiniz işlerin fotoğraflarını silip yeniden deneyin." };
  const meta = { purpose: "proof_photo" as const, ownerUserId: ctx.viewer.id, businessId: ctx.businessId, accessLevel: "private" as const, allow: ["image" as const] };
  const full = await storeUpload(file, { ...meta, allow: ["image"] });
  const small = await storeUpload(thumb, { ...meta, allow: ["image"] });
  const [row] = await db.insert(s.photoProofItems).values({ proofId: proof.id, kind: p.data.kind, mediaId: full.id, thumbId: small.id, name: p.data.name }).returning({ id: s.photoProofItems.id });
  // Yeni albüm sayfası gelince önceki karar geçersizdir
  if (p.data.kind === "album" && proof.albumStatus !== "waiting") {
    await db.transaction(async (tx) => {
      await tx.update(s.photoProofs).set({ albumStatus: "waiting", albumNote: null, albumDecidedAt: null }).where(eq(s.photoProofs.id, proof.id));
      if (proof.albumStatus === "approved") await markStep(tx, proof, "onay", false);
    });
  }
  return { id: row.id };
}

/** Kareleri ve depolamadaki dosyalarını kalıcı olarak siler. */
export async function removeProofItems(items: { id: string; mediaId: string; thumbId: string }[]) {
  if (!items.length) return;
  const media = await db.select({ id: s.mediaAssets.id, key: s.mediaAssets.storageKey }).from(s.mediaAssets).where(and(inArray(s.mediaAssets.id, items.flatMap((x) => [x.mediaId, x.thumbId])), eq(s.mediaAssets.purpose, "proof_photo")));
  await db.transaction(async (tx) => {
    await tx.delete(s.photoProofItems).where(inArray(s.photoProofItems.id, items.map((x) => x.id)));
    if (media.length) await tx.update(s.mediaAssets).set({ deletedAt: new Date() }).where(inArray(s.mediaAssets.id, media.map((m) => m.id)));
  });
  for (let i = 0; i < media.length; i += 5) await Promise.all(media.slice(i, i + 5).map((m) => deleteStored(m.key).catch(() => undefined)));
}
