import "server-only";
import { and, eq, inArray, isNull, ne, or, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { audit } from "@/lib/audit";
import { hashPassword } from "@/lib/auth/password";
import { randomToken } from "@/lib/crypto";
import { sendMail } from "@/server/mail";
import { deleteStored } from "@/server/storage";

/** KVKK talebinin sonuçlandırılması gereken süre (gün) */
export const ERASE_DEADLINE_DAYS = 30;

/** Kişinin tek başına yürüttüğü firmalar: hesap kapanınca yanıtlayacak kimse kalmaz. */
export async function soloBusinesses(userId: string) {
  const mine = await db
    .select({ id: s.businesses.id, name: s.businesses.displayName, status: s.businesses.status })
    .from(s.businesses)
    .innerJoin(s.businessMembers, eq(s.businessMembers.businessId, s.businesses.id))
    .where(and(eq(s.businessMembers.userId, userId), eq(s.businessMembers.role, "owner")));
  const out: typeof mine = [];
  for (const b of mine) {
    const others = await db
      .select({ id: s.users.id })
      .from(s.businessMembers)
      .innerJoin(s.users, eq(s.users.id, s.businessMembers.userId))
      .where(and(eq(s.businessMembers.businessId, b.id), ne(s.businessMembers.userId, userId), inArray(s.businessMembers.role, ["owner", "manager"]), eq(s.users.status, "active")));
    if (!others.length) out.push(b);
  }
  return out;
}

/**
 * Hesabını kapatan kişinin verilerini kalıcı siler. Geri alınamaz; yalnızca kapatılmış hesapta çalışır.
 * Yasal saklama gereken rezervasyon, sözleşme, ödeme ve onay kayıtları kalır, kişiyle bağı "Silinmiş Hesap" olarak görünür.
 * Çift hesabı ortaksa ve eşin hesabı açıksa ortak plan silinmez.
 */
export async function eraseUser(userId: string, adminId: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const [u] = await db.select().from(s.users).where(eq(s.users.id, userId));
  if (!u || u.accountType === "admin") return { ok: false, error: "Hesap bulunamadı." };
  if (u.status !== "deleted") return { ok: false, error: "Yalnızca sahibinin kapattığı hesaplar silinebilir." };
  if (u.email.endsWith("@silindi.invalid")) return { ok: false, error: "Bu hesabın verileri zaten silinmiş." };

  const solo = (await soloBusinesses(userId)).map((b) => b.id);
  const memberships = await db.select({ coupleId: s.coupleMembers.coupleId }).from(s.coupleMembers).where(eq(s.coupleMembers.userId, userId));
  const couples: string[] = [];
  for (const { coupleId } of memberships) {
    const rest = await db
      .select({ id: s.users.id })
      .from(s.coupleMembers)
      .innerJoin(s.users, eq(s.users.id, s.coupleMembers.userId))
      .where(and(eq(s.coupleMembers.coupleId, coupleId), ne(s.users.id, userId), ne(s.users.status, "deleted")));
    if (!rest.length) couples.push(coupleId);
  }
  const passwordHash = await hashPassword(randomToken(32));
  const files = await db.transaction(async (tx) => {
    const mine = and(eq(s.mediaAssets.ownerUserId, userId), isNull(s.mediaAssets.businessId), isNull(s.mediaAssets.coupleId));
    const gone = await tx
      .update(s.mediaAssets)
      .set({ deletedAt: new Date(), originalName: null, accessLevel: "private" })
      .where(couples.length ? or(inArray(s.mediaAssets.coupleId, couples), mine) : mine)
      .returning({ key: s.mediaAssets.storageKey });
    if (couples.length) {
      // Plan, bütçe, misafir listesi, davetiyeler, düğün sitesi ve anılar projeyle birlikte silinir
      await tx.delete(s.weddingProjects).where(inArray(s.weddingProjects.coupleId, couples));
      await tx.delete(s.privateNotes).where(inArray(s.privateNotes.coupleId, couples));
      await tx.delete(s.coupleInvitations).where(inArray(s.coupleInvitations.coupleId, couples));
      await tx.delete(s.realWeddings).where(inArray(s.realWeddings.coupleId, couples));
      await tx.delete(s.aiConversations).where(inArray(s.aiConversations.coupleId, couples));
      await tx.delete(s.documents).where(inArray(s.documents.coupleId, couples));
      await tx.update(s.couples).set({ displayName: "Silinmiş hesap" }).where(inArray(s.couples.id, couples));
      await tx.update(s.reservations).set({ inviteEmail: null }).where(inArray(s.reservations.coupleId, couples));
    }
    if (solo.length) await tx.delete(s.customerInvites).where(inArray(s.customerInvites.businessId, solo));
    await tx.update(s.customerInvites).set({ fullName: "Silinmiş hesap", partnerName: null, email: null, phone: null, userId: null }).where(eq(s.customerInvites.userId, userId));
    if (solo.length) await tx.update(s.businesses).set({ status: "suspended", contactName: "Silinmiş hesap", phone: "", email: "", address: "", website: null, settings: sql`${s.businesses.settings} - 'links'` }).where(inArray(s.businesses.id, solo));
    await tx.delete(s.sessions).where(eq(s.sessions.userId, userId));
    await tx.delete(s.authTokens).where(eq(s.authTokens.userId, userId));
    await tx.delete(s.notifications).where(eq(s.notifications.userId, userId));
    await tx.delete(s.favorites).where(eq(s.favorites.userId, userId));
    await tx.delete(s.aiConversations).where(eq(s.aiConversations.userId, userId));
    await tx.update(s.userProfiles).set({ firstName: "Silinmiş", lastName: "Hesap", avatarAssetId: null, notificationPrefs: {} }).where(eq(s.userProfiles.userId, userId));
    await tx
      .update(s.users)
      .set({ email: `${userId}@silindi.invalid`, phone: null, passwordHash, totpSecretEnc: null, totpEnabled: false, emailVerifiedAt: null })
      .where(eq(s.users.id, userId));
    await tx.update(s.supportTickets).set({ status: "resolved", assignedTo: adminId }).where(and(eq(s.supportTickets.openedBy, userId), eq(s.supportTickets.kind, "kvkk_talebi")));
    await audit({ actorUserId: adminId, action: "kvkk.erased", entityType: "user", entityId: userId, sensitive: true, metadata: { couples: couples.length, businesses: solo.length } }, tx);
    return gone;
  });
  for (const f of files) await deleteStored(f.key).catch(() => console.error("[kvkk] dosya depodan silinemedi"));
  await sendMail({
    to: u.email,
    subject: "Hesabınız ve verileriniz silindi",
    text: "DüğünOS hesabınız ve kişisel verileriniz talebiniz üzerine kalıcı olarak silindi. Yasal saklama yükümlülüğü bulunan kayıtlar (örneğin sözleşme ve ödeme) kimliğinizden ayrılmış halde, yalnızca süresi dolana kadar saklanır.\n\nBizi tercih ettiğiniz için teşekkür ederiz.",
  }).catch(() => console.error("[kvkk] silme bilgisi e-postayla gönderilemedi"));
  return { ok: true };
}
