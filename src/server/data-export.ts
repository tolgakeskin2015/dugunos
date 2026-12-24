import "server-only";
import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { SITE_CONTENT_KEY, parseSiteContent } from "@/lib/site-content";
import * as s from "@/db/schema";

/**
 * KVKK m.11 kapsamında kişisel veri dışa aktarımı: kullanıcının kendisine ait ve kendi hesabıyla oluşturduğu veriler.
 * Şifre özeti, 2FA anahtarı ve oturum belirteçleri gibi güvenlik verileri dahil edilmez.
 * Eş (partner) ise ortak düğün projesinin verileri de eklenir; aile/planlamacı üyeler yalnızca kendi verilerini alır.
 */
export async function buildPersonalDataExport(userId: string) {
  const [user] = await db
    .select({ id: s.users.id, email: s.users.email, phone: s.users.phone, accountType: s.users.accountType, status: s.users.status, emailVerifiedAt: s.users.emailVerifiedAt, totpEnabled: s.users.totpEnabled, lastLoginAt: s.users.lastLoginAt, createdAt: s.users.createdAt })
    .from(s.users)
    .where(eq(s.users.id, userId));
  const [profile] = await db.select({ firstName: s.userProfiles.firstName, lastName: s.userProfiles.lastName, locale: s.userProfiles.locale, notificationPrefs: s.userProfiles.notificationPrefs }).from(s.userProfiles).where(eq(s.userProfiles.userId, userId));
  const [consents, notifications, sessions, tickets, sentMessages, coupleMemberships, businessMemberships, phones] = await Promise.all([
    db.select({ type: s.consentRecords.consentType, version: s.consentRecords.version, granted: s.consentRecords.granted, at: s.consentRecords.createdAt }).from(s.consentRecords).where(eq(s.consentRecords.userId, userId)),
    db.select({ type: s.notifications.type, title: s.notifications.title, link: s.notifications.link, readAt: s.notifications.readAt, createdAt: s.notifications.createdAt }).from(s.notifications).where(eq(s.notifications.userId, userId)),
    db.select({ ip: s.sessions.ip, userAgent: s.sessions.userAgent, createdAt: s.sessions.createdAt, expiresAt: s.sessions.expiresAt }).from(s.sessions).where(eq(s.sessions.userId, userId)),
    db.select({ kind: s.supportTickets.kind, subject: s.supportTickets.subject, body: s.supportTickets.body, status: s.supportTickets.status, createdAt: s.supportTickets.createdAt }).from(s.supportTickets).where(eq(s.supportTickets.openedBy, userId)),
    db.select({ body: s.messages.body, createdAt: s.messages.createdAt }).from(s.messages).where(eq(s.messages.senderUserId, userId)),
    db.select({ coupleId: s.coupleMembers.coupleId, role: s.coupleMembers.role, relationLabel: s.coupleMembers.relationLabel, scopes: s.coupleMembers.scopes }).from(s.coupleMembers).where(eq(s.coupleMembers.userId, userId)),
    db.select({ businessId: s.businessMembers.businessId, role: s.businessMembers.role, business: s.businesses.displayName }).from(s.businessMembers).innerJoin(s.businesses, eq(s.businesses.id, s.businessMembers.businessId)).where(eq(s.businessMembers.userId, userId)),
    db.select({ platform: s.pushDevices.platform, appVersion: s.pushDevices.appVersion, lastSeenAt: s.pushDevices.lastSeenAt }).from(s.pushDevices).where(eq(s.pushDevices.userId, userId)),
  ]);

  const supportChat = await db.select({ role: s.supportMessages.role, body: s.supportMessages.body, createdAt: s.supportMessages.createdAt }).from(s.supportMessages).innerJoin(s.supportChats, eq(s.supportChats.id, s.supportMessages.chatId)).where(eq(s.supportChats.userId, userId));

  const partnerOf = coupleMemberships.filter((m) => m.role === "partner").map((m) => m.coupleId);
  let wedding: Record<string, unknown> | null = null;
  if (partnerOf.length) {
    const projects = await db.select().from(s.weddingProjects).where(inArray(s.weddingProjects.coupleId, partnerOf));
    const pids = projects.map((p) => p.id);
    const none = pids.length === 0;
    const [tasks, budgets, expenses, guests, requests, reservations, favorites, toolData] = await Promise.all([
      none ? [] : db.select({ title: s.weddingTasks.title, dueDate: s.weddingTasks.dueDate, status: s.weddingTasks.status }).from(s.weddingTasks).where(and(inArray(s.weddingTasks.projectId, pids), eq(s.weddingTasks.visibility, "shared"))),
      none ? [] : db.select({ totalAmount: s.weddingBudgets.totalAmount, currency: s.weddingBudgets.currency }).from(s.weddingBudgets).where(inArray(s.weddingBudgets.projectId, pids)),
      none ? [] : db.select({ title: s.expenses.title, vendorName: s.expenses.vendorName, status: s.expenses.status, plannedAmount: s.expenses.plannedAmount, contractAmount: s.expenses.contractAmount, depositAmount: s.expenses.depositAmount, dueDate: s.expenses.dueDate }).from(s.expenses).where(and(inArray(s.expenses.projectId, pids), eq(s.expenses.visibility, "shared"))),
      none ? [] : db.select({ fullName: s.guests.fullName, side: s.guests.side, groupName: s.guests.groupName, partySize: s.guests.partySize, rsvpStatus: s.guests.rsvpStatus }).from(s.guests).where(inArray(s.guests.projectId, pids)),
      db.select({ kind: s.requests.kind, eventDate: s.requests.eventDate, guestCount: s.requests.guestCount, status: s.requests.status, notes: s.requests.notes, answers: s.requestItems.details, createdAt: s.requests.createdAt }).from(s.requests).leftJoin(s.requestItems, eq(s.requestItems.requestId, s.requests.id)).where(inArray(s.requests.coupleId, partnerOf)),
      db.select({ code: s.reservations.code, title: s.reservations.title, startsAt: s.reservations.startsAt, status: s.reservations.status, totalAmount: s.reservations.totalAmount, business: s.businesses.displayName }).from(s.reservations).innerJoin(s.businesses, eq(s.businesses.id, s.reservations.businessId)).where(inArray(s.reservations.coupleId, partnerOf)),
      db.select({ targetType: s.favorites.targetType, targetId: s.favorites.targetId, isShared: s.favorites.isShared, createdAt: s.favorites.createdAt }).from(s.favorites).where(eq(s.favorites.userId, userId)),
      // Düğün sitesindeki anılar, ekip, bilgiler (fotoğraflar kimlikleriyle)
      none ? [] : db.select({ data: s.coupleToolData.data }).from(s.coupleToolData).where(and(inArray(s.coupleToolData.projectId, pids), eq(s.coupleToolData.key, SITE_CONTENT_KEY))),
    ]);
    wedding = {
      projects: projects.map((p) => ({ title: p.title, weddingDate: p.weddingDate, weddingTime: p.weddingTime, guestCount: p.guestCount, concept: p.concept, status: p.status })),
      tasks,
      budgets,
      expenses,
      guests,
      requests,
      reservations,
      favorites,
      weddingSite: toolData.map((t) => parseSiteContent((t.data as { content?: unknown })?.content)),
    };
  }
  const notes = await db.select({ title: s.privateNotes.title, body: s.privateNotes.body, createdAt: s.privateNotes.createdAt }).from(s.privateNotes).where(eq(s.privateNotes.ownerUserId, userId));

  return {
    olusturulma: new Date().toISOString(),
    aciklama: "DüğünOS hesabınıza ait kişisel veriler (KVKK m.11). Para tutarları kuruş cinsindendir.",
    kullanici: user ?? null,
    profil: profile ?? null,
    izinler: consents,
    bildirimler: notifications,
    oturumlar: sessions,
    bildirimAlanTelefonlar: phones,
    destekTalepleri: tickets,
    destekSohbetleri: supportChat,
    gonderilenMesajlar: sentMessages,
    ozelNotlar: notes,
    ciftUyelikleri: coupleMemberships,
    isletmeUyelikleri: businessMemberships,
    dugunPlani: wedding,
  };
}
