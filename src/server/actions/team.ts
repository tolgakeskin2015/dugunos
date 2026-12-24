"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, count, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { hashPassword, passwordProblems } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { randomToken, sha256 } from "@/lib/crypto";
import { env } from "@/lib/env";
import { CONSENT, LEGAL_VERSION } from "@/lib/legal";
import { BUSINESS_ROLE_LABELS } from "@/lib/permissions";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { INVITE_DAYS, MAX_TEAM, type TeamInvite, readInvites } from "@/lib/team";
import { sendMail } from "@/server/mail";
import { AuthzError, assertBusiness, getViewer } from "@/server/authz";
import { findTeamInvite } from "@/server/queries/team";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}

async function saveInvites(businessId: string, invites: TeamInvite[]) {
  await db
    .update(s.businesses)
    .set({ settings: sql`jsonb_set(coalesce(${s.businesses.settings}, '{}'::jsonb), '{teamInvites}', ${JSON.stringify(invites)}::jsonb)` })
    .where(eq(s.businesses.id, businessId));
}

const inviteSchema = z.object({
  email: z.string().trim().toLowerCase().email("Geçerli bir e-posta adresi girin.").max(320),
  role: z.enum(["manager", "staff", "accountant"]),
  title: z.string().trim().max(120).optional(),
});

/** Ekibe personel daveti: e-postayla 7 gün geçerli bağlantı. Yöneticiyi yalnızca işletme sahibi davet edebilir. */
export async function inviteTeamMember(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const parsed = inviteSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (d.role === "manager" && ctx.role !== "owner") return { error: "Yönetici rolünü yalnızca işletme sahibi verebilir." };
    if (!(await rateLimit(`team-invite:${ctx.businessId}`, 20, 86400))) return { error: "Bugün için davet sınırına ulaştınız." };
    const [{ n }] = await db.select({ n: count() }).from(s.businessMembers).where(eq(s.businessMembers.businessId, ctx.businessId));
    const [biz] = await db.select({ settings: s.businesses.settings }).from(s.businesses).where(eq(s.businesses.id, ctx.businessId));
    const now = Date.now();
    const pending = readInvites(biz?.settings).filter((i) => Date.parse(i.expiresAt) > now && i.email !== d.email);
    if (n + pending.length >= MAX_TEAM) return { error: `Ekibinizde en fazla ${MAX_TEAM} kişi olabilir.` };
    const [already] = await db
      .select({ id: s.businessMembers.id })
      .from(s.businessMembers)
      .innerJoin(s.users, eq(s.users.id, s.businessMembers.userId))
      .where(and(eq(s.businessMembers.businessId, ctx.businessId), eq(s.users.email, d.email)));
    if (already) return { fieldErrors: { email: "Bu kişi zaten ekibinizde." } };
    const [other] = await db.select({ type: s.users.accountType }).from(s.users).where(eq(s.users.email, d.email));
    if (other && other.type !== "business") return { fieldErrors: { email: "Bu e-posta bir çift hesabına ait. Personel için iş e-postası kullanın." } };

    const token = randomToken(32);
    const invite: TeamInvite = { id: crypto.randomUUID(), email: d.email, role: d.role, title: d.title || null, tokenHash: sha256(token), invitedBy: ctx.viewer.id, expiresAt: new Date(now + INVITE_DAYS * 864e5).toISOString() };
    await saveInvites(ctx.businessId, [...pending, invite]);
    const link = `${env.APP_URL}/davet/ekip/${token}`;
    await sendMail({
      to: d.email,
      subject: `${ctx.business.displayName} sizi DüğünOS ekibine davet etti`,
      text: `Merhaba,\n\n${ctx.viewer.firstName} ${ctx.viewer.lastName}, sizi DüğünOS'ta "${ctx.business.displayName}" işletmesinin ekibine ${BUSINESS_ROLE_LABELS[d.role]} olarak davet etti.\nDaveti kabul etmek için (${INVITE_DAYS} gün geçerlidir):\n${link}\n\nBu daveti beklemiyorsanız e-postayı yok sayabilirsiniz.`,
    }).catch((e) => console.error("[team-invite] mail", e));
    await audit({ actorUserId: ctx.viewer.id, action: "business.team_invite", entityType: "business", entityId: ctx.businessId, metadata: { role: d.role } });
    revalidatePath("/isletme/operasyon");
    return { ok: true, message: "Davet gönderildi. Bağlantıyı aşağıdan kopyalayıp WhatsApp ile de paylaşabilirsiniz.", data: { link } };
  } catch (e) {
    return fail(e);
  }
}

export async function revokeTeamInvite(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager"]);
  const id = z.string().uuid().parse(fd.get("id"));
  const [biz] = await db.select({ settings: s.businesses.settings }).from(s.businesses).where(eq(s.businesses.id, ctx.businessId));
  await saveInvites(ctx.businessId, readInvites(biz?.settings).filter((i) => i.id !== id));
  revalidatePath("/isletme/operasyon");
}

/** Ekipten çıkarma: yalnızca sahip; sahip kendini ve başka sahibi çıkaramaz. */
export async function removeTeamMember(fd: FormData) {
  const ctx = await assertBusiness(["owner"]);
  const userId = z.string().uuid().parse(fd.get("userId"));
  if (userId === ctx.viewer.id) throw new AuthzError("Kendinizi ekipten çıkaramazsınız.");
  await db.delete(s.businessMembers).where(and(eq(s.businessMembers.businessId, ctx.businessId), eq(s.businessMembers.userId, userId), sql`${s.businessMembers.role} <> 'owner'`));
  await db.update(s.businessTasks).set({ assigneeUserId: null }).where(and(eq(s.businessTasks.businessId, ctx.businessId), eq(s.businessTasks.assigneeUserId, userId)));
  await audit({ actorUserId: ctx.viewer.id, action: "business.team_remove", entityType: "business", entityId: ctx.businessId, metadata: { userId } });
  revalidatePath("/isletme/operasyon");
}

export async function setTeamMemberRole(fd: FormData) {
  const ctx = await assertBusiness(["owner"]);
  const userId = z.string().uuid().parse(fd.get("userId"));
  const role = z.enum(["manager", "staff", "accountant"]).parse(fd.get("role"));
  if (userId === ctx.viewer.id) throw new AuthzError("Kendi rolünüzü değiştiremezsiniz.");
  await db.update(s.businessMembers).set({ role }).where(and(eq(s.businessMembers.businessId, ctx.businessId), eq(s.businessMembers.userId, userId), sql`${s.businessMembers.role} <> 'owner'`));
  revalidatePath("/isletme/operasyon");
}

async function join(found: NonNullable<Awaited<ReturnType<typeof findTeamInvite>>>, userId: string) {
  await db.transaction(async (tx) => {
    await tx.insert(s.businessMembers).values({ businessId: found.businessId, userId, role: found.invite.role, title: found.invite.title }).onConflictDoNothing();
    await tx
      .update(s.businesses)
      .set({ settings: sql`jsonb_set(${s.businesses.settings}, '{teamInvites}', ${JSON.stringify(found.all.filter((i) => i.id !== found.invite.id))}::jsonb)` })
      .where(eq(s.businesses.id, found.businessId));
  });
  await audit({ actorUserId: userId, action: "business.team_join", entityType: "business", entityId: found.businessId, metadata: { role: found.invite.role } });
}

/** Oturum açmış işletme kullanıcısı daveti kabul eder. */
export async function acceptTeamInvite(_: ActionState, fd: FormData): Promise<ActionState> {
  const viewer = await getViewer();
  if (!viewer) redirect("/giris");
  if (!(await rateLimit(`team-accept:${viewer.id}`, 10, 3600))) return { error: "Çok fazla deneme." };
  const found = await findTeamInvite(String(fd.get("token") ?? ""));
  if (!found) return { error: "Davet bağlantısı geçersiz veya süresi dolmuş." };
  if (found.invite.email !== viewer.email) return { error: "Bu davet başka bir e-posta adresine gönderildi. Lütfen o adresle giriş yapın." };
  if (viewer.accountType !== "business") return { error: "Bu davet işletme ekibi içindir; çift hesabıyla kabul edilemez." };
  await join(found, viewer.id);
  redirect("/isletme");
}

const registerSchema = z.object({
  token: z.string().min(10),
  firstName: z.string().trim().min(2, "Adınızı girin.").max(100),
  lastName: z.string().trim().min(2, "Soyadınızı girin.").max(100),
  password: z.string().superRefine((v, c) => {
    const p = passwordProblems(v);
    if (p) c.addIssue({ code: "custom", message: p });
  }),
  kvkk: z.literal("on", { message: "Devam etmek için aydınlatma metnini okuduğunuzu onaylayın." }),
  terms: z.literal("on", { message: "Devam etmek için Kullanım Koşulları'nı kabul edin." }),
});

/** Hesabı olmayan personel: davet e-postası doğrulanmış sayılır (bağlantı yalnızca o adrese gitti). */
export async function registerTeamMember(_: ActionState, fd: FormData): Promise<ActionState> {
  const { ip } = await requestMeta();
  if (!(await rateLimit(`register:${ip}`, 10, 3600))) return { error: "Çok fazla deneme yaptınız. Lütfen daha sonra tekrar deneyin." };
  const parsed = registerSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
  const d = parsed.data;
  const found = await findTeamInvite(d.token);
  if (!found) return { error: "Davet bağlantısı geçersiz veya süresi dolmuş." };
  const [exists] = await db.select({ id: s.users.id }).from(s.users).where(eq(s.users.email, found.invite.email));
  if (exists) return { error: "Bu e-postayla zaten bir hesap var. Giriş yapıp daveti kabul edin." };
  const passwordHash = await hashPassword(d.password);
  const user = await db.transaction(async (tx) => {
    const [u] = await tx.insert(s.users).values({ email: found.invite.email, passwordHash, accountType: "business", emailVerifiedAt: new Date() }).returning();
    await tx.insert(s.userProfiles).values({ userId: u.id, firstName: d.firstName, lastName: d.lastName });
    await tx.insert(s.consentRecords).values([
      { userId: u.id, consentType: CONSENT.kvkk, version: LEGAL_VERSION, granted: true, ip },
      { userId: u.id, consentType: CONSENT.terms, version: LEGAL_VERSION, granted: true, ip },
      { userId: u.id, consentType: CONSENT.marketing, version: LEGAL_VERSION, granted: false, ip },
    ]);
    return u;
  });
  await join(found, user.id);
  await createSession(user.id, { mfaPassed: true });
  redirect("/isletme");
}
