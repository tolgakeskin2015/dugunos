"use server";
import { revalidatePath } from "next/cache";
import { and, eq, isNull } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { directoryFirms, directoryRequests } from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { isDirectorySlug } from "@/lib/directory";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { notifyAdminsLater } from "@/server/admins";
import { assertAdmin } from "@/server/authz";

/**
 * Firma kaydının kaldırılması. Üyelik ve gerekçe istenmez: kayıt hemen yayından kalkar, yöneticiye haber gider.
 * Kötüye kullanıma karşı yönetici REMOVED_KEEP_DAYS gün içinde geri alabilir.
 */
export async function requestDirectoryRemoval(_: ActionState, fd: FormData): Promise<ActionState> {
  const slug = fd.get("slug");
  if (!isDirectorySlug(slug)) return { error: "Kayıt bulunamadı." };
  if (fd.get("yetki") !== "on") return { fieldErrors: { yetki: "Firma adına işlem yaptığınızı onaylayın." } };
  const { ip } = await requestMeta();
  if (!(await rateLimit(`rehber-kaldir:${ip}`, 3, 86400))) return { error: "Bugün için sınırına ulaştınız. Birden fazla kayıt için info@dugunos.com adresine yazın." };
  const [f] = await db.update(directoryFirms).set({ status: "removed", removedAt: new Date() }).where(and(eq(directoryFirms.slug, slug), eq(directoryFirms.status, "listed"))).returning({ id: directoryFirms.id, name: directoryFirms.name });
  if (!f) return { error: "Bu kayıt zaten yayında değil." };
  await audit({ actorUserId: null, action: "directory.removal_request", entityType: "directory_firm", entityId: f.id });
  await notifyAdminsLater("admin.businesses.manage", { type: "admin_case", title: `Rehberden kaldırıldı: ${f.name}`, body: "Firma adına kaldırma isteği geldi ve kayıt yayından kalktı. İstek gerçek değilse geri alabilirsiniz.", link: "/yonetim/firma-rehberi?durum=removed" });
  return { ok: true, message: "Kaydınız yayından kaldırıldı. Arama motorlarındaki kopyanın silinmesi birkaç gün sürebilir." };
}

/** Yönetici: firma arandı; bekleyen taleplerine not düşer. */
export async function markDirectoryContacted(fd: FormData) {
  const { viewer } = await assertAdmin("admin.businesses.manage");
  const d = z.object({ id: z.uuid(), note: z.string().trim().max(300).default("") }).parse(Object.fromEntries(fd));
  await db.update(directoryRequests).set({ contactedAt: new Date(), contactNote: d.note || null }).where(and(eq(directoryRequests.firmId, d.id), isNull(directoryRequests.deliveredAt)));
  await audit({ actorUserId: viewer.id, action: "directory.contacted", entityType: "directory_firm", entityId: d.id });
  revalidatePath("/yonetim/firma-rehberi/talepler");
}

/** Yönetici: kaydı kaldırır ya da geri alır. */
export async function setDirectoryStatus(fd: FormData) {
  const { viewer } = await assertAdmin("admin.businesses.manage");
  const d = z.object({ id: z.uuid(), status: z.enum(["listed", "removed"]) }).parse(Object.fromEntries(fd));
  await db.update(directoryFirms).set({ status: d.status, removedAt: d.status === "removed" ? new Date() : null }).where(eq(directoryFirms.id, d.id));
  await audit({ actorUserId: viewer.id, action: d.status === "removed" ? "directory.remove" : "directory.restore", entityType: "directory_firm", entityId: d.id });
  revalidatePath("/yonetim/firma-rehberi");
}
