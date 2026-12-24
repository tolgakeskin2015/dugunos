"use server";
import { budgetSplitForNeeds } from "@/lib/wedding-plan";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq, isNull, ne, or, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { firstDistribution, splitBudget } from "@/lib/budget";
import { randomToken, sha256 } from "@/lib/crypto";
import { env } from "@/lib/env";
import { parseGuestLines } from "@/lib/guest-lines";
import { parseTRYToKurus } from "@/lib/money";
import { COUPLE_SCOPES } from "@/lib/permissions";
import { safeNext } from "@/lib/url";
import { rateLimit } from "@/lib/rate-limit";
import { BUDGET_TASK, DATE_TASK, buildTasks } from "@/lib/task-templates";
import { audit } from "@/lib/audit";
import { needsOf, syncPlanTasks } from "@/server/plan-tasks";
import { todayISO } from "@/lib/dates";
import { AuthzError, assertCouple, getCoupleContext, getViewer, loadCoupleContext } from "@/server/authz";
import { sendMail } from "@/server/mail";
import { linkInvitesToCouple } from "@/server/customer-invites";
import { notify } from "@/server/notify";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}

const money = (msg = "Geçerli bir tutar girin.") =>
  z
    .string()
    .trim()
    .transform((v, ctx) => {
      if (v === "") return null;
      const k = parseTRYToKurus(v);
      if (k === null) {
        ctx.addIssue({ code: "custom", message: msg });
        return z.NEVER;
      }
      return k;
    });

// ───────────── İhtiyaç analizi / başlangıç ─────────────

const onboardingSchema = z.object({
  partnerName: z.string().trim().min(2, "Eşinizin adını girin.").max(100),
  myRole: z.enum(["gelin", "damat", "diger"]),
  weddingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin.").or(z.literal("")),
  // İl seçilmeden ilçe kutusu kapalıdır ve formda hiç gelmez; boş gelen alan hata değil "belli değil" demektir
  cityId: z.coerce.number().int().min(0).max(81).default(0),
  districtId: z.coerce.number().int().min(0).default(0),
  totalBudget: money().refine((v) => v === null || v <= 1_000_000_000_00, "Tutar çok büyük."),
  guestCount: z.coerce.number().int().min(0).max(10000),
  concept: z.string().max(64).optional(),
  needs: z.array(z.string().max(32)).max(30),
  homeSetup: z.enum(["evet", "hayir", "belirsiz"]).default("belirsiz"),
  trousseauNeeds: z.string().max(1000).optional(),
  honeymoon: z.enum(["evet", "hayir", "belirsiz"]).default("belirsiz"),
  savings: z.string().max(1000).optional(),
  priorities: z.array(z.string().max(32)).max(30),
});

export async function completeOnboarding(_: ActionState, fd: FormData): Promise<ActionState> {
  const viewer = await getViewer();
  if (!viewer) redirect("/giris");
  if (viewer.accountType !== "couple") return { error: "Bu bölüm yalnızca çift hesapları içindir." };
  const parsed = onboardingSchema.safeParse({ ...Object.fromEntries(fd), needs: fd.getAll("needs"), priorities: fd.getAll("priorities") });
  if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
  const d = parsed.data;
  if (d.districtId && d.cityId) {
    const ok = await db.select({ id: s.districts.id }).from(s.districts).where(and(eq(s.districts.id, d.districtId), eq(s.districts.cityId, d.cityId)));
    if (!ok.length) return { fieldErrors: { districtId: "İlçe seçilen ile ait değil." } };
  }
  const existing = await loadCoupleContext(viewer);
  if (existing && existing.role !== "partner") return { error: "Bu çift hesabında planı yalnızca eşler düzenleyebilir." };

  const [before] = existing?.projectId ? await db.select().from(s.weddingProjects).where(eq(s.weddingProjects.id, existing.projectId)) : [];
  if (d.weddingDate && d.weddingDate < todayISO() && d.weddingDate !== before?.weddingDate) return { fieldErrors: { weddingDate: "Düğün tarihi geçmişte olamaz." } };

  const analysis = {
    myRole: d.myRole,
    homeSetup: d.homeSetup,
    trousseauNeeds: d.trousseauNeeds ?? "",
    honeymoon: d.honeymoon,
    savings: d.savings ?? "",
    priorities: d.priorities,
    needs: d.needs,
  };

  await db.transaction(async (tx) => {
    let coupleId = existing?.coupleId;
    if (!coupleId) {
      const [c] = await tx
        .insert(s.couples)
        .values({ displayName: `${viewer.firstName} & ${d.partnerName}`, createdBy: viewer.id })
        .returning();
      coupleId = c.id;
      await tx.insert(s.coupleMembers).values({ coupleId, userId: viewer.id, role: "partner", relationLabel: d.myRole === "diger" ? null : d.myRole });
    }
    let projectId = existing?.projectId;
    const projectValues = {
      weddingDate: d.weddingDate || null,
      cityId: d.cityId || null,
      districtId: d.districtId || null,
      guestCount: d.guestCount || null,
      concept: d.concept || null,
      needsAnalysis: analysis,
      onboardingCompletedAt: new Date(),
    };
    if (!projectId) {
      const [p] = await tx.insert(s.weddingProjects).values({ coupleId, ...projectValues }).returning();
      projectId = p.id;
      const total = d.totalBudget ?? 0;
      const [b] = await tx.insert(s.weddingBudgets).values({ projectId, totalAmount: total }).returning();
      await tx.insert(s.budgetItems).values(splitBudget(total, budgetSplitForNeeds(d.needs)).map((x, i) => ({ budgetId: b.id, key: x.key, name: x.name, allocatedAmount: x.amount, sortOrder: i })));
      const tasks = buildTasks(d.weddingDate || null, d.needs);
      if (tasks.length) await tx.insert(s.weddingTasks).values(tasks.map((t) => ({ ...t, projectId: projectId!, ownerUserId: viewer.id, ...((t.title === DATE_TASK && d.weddingDate) || (t.title === BUDGET_TASK && total > 0) ? { status: "done" as const, completedAt: new Date(), completedBy: viewer.id } : {}) })));
    } else {
      await tx.update(s.weddingProjects).set(projectValues).where(eq(s.weddingProjects.id, projectId));
      await syncPlanTasks(tx, { projectId, weddingDate: d.weddingDate || null, oldNeeds: needsOf(before?.needsAnalysis), needs: d.needs, ownerUserId: viewer.id });
      // Eş henüz katılmadıysa planda görünen adı buradan düzeltilebilir
      const partners = await tx.select({ id: s.coupleMembers.id }).from(s.coupleMembers).where(and(eq(s.coupleMembers.coupleId, coupleId), eq(s.coupleMembers.role, "partner")));
      if (partners.length < 2) await tx.update(s.couples).set({ displayName: `${viewer.firstName} & ${d.partnerName}` }).where(eq(s.couples.id, coupleId));
      if (d.totalBudget !== null) {
        const [b] = await tx.update(s.weddingBudgets).set({ totalAmount: d.totalBudget }).where(eq(s.weddingBudgets.projectId, projectId)).returning({ id: s.weddingBudgets.id });
        // Bütçe ilk kez giriliyorsa kalemlere de dağıtılır; elle ayarlanmış dağılıma dokunulmaz
        const items = b ? await tx.select({ id: s.budgetItems.id, key: s.budgetItems.key, allocatedAmount: s.budgetItems.allocatedAmount }).from(s.budgetItems).where(eq(s.budgetItems.budgetId, b.id)) : [];
        for (const x of firstDistribution(d.totalBudget, items)) await tx.update(s.budgetItems).set({ allocatedAmount: x.amount }).where(eq(s.budgetItems.id, x.id));
      }
    }
  });
  await linkInvitesToCouple(viewer.id).catch((e) => console.error("[musteri-davet]", e instanceof Error ? e.message : e));
  await audit({ actorUserId: viewer.id, action: "couple.onboarding", entityType: "user", entityId: viewer.id });
  revalidatePath("/panel", "layout");
  redirect(before ? "/panel/ayarlar" : safeNext(fd.get("next"), "/panel?hosgeldin=1"));
}

// ───────────── Davetler ─────────────

const inviteSchema = z.object({
  email: z.string().trim().toLowerCase().email("Geçerli bir e-posta girin."),
  role: z.enum(["partner", "family", "planner"]),
  relationLabel: z.string().trim().max(64).optional(),
  scopes: z.array(z.string()).default([]),
  canEdit: z.literal("on").optional(),
});

export async function createInvitation(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple();
    if (ctx.role !== "partner") throw new AuthzError("Davetleri yalnızca eşler yönetebilir.");
    if (!(await rateLimit(`invite:${ctx.viewer.id}`, 20, 3600))) return { error: "Kısa sürede çok fazla davet gönderdiniz." };
    const parsed = inviteSchema.safeParse({ ...Object.fromEntries(fd), scopes: fd.getAll("scopes") });
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (d.email === ctx.viewer.email) return { fieldErrors: { email: "Kendinizi davet edemezsiniz." } };

    // Kapsamları doğrula: bilinen anahtarlar veya bu çiftin bütçe kalemleri
    const itemIds = (
      await db
        .select({ id: s.budgetItems.id })
        .from(s.budgetItems)
        .innerJoin(s.weddingBudgets, eq(s.weddingBudgets.id, s.budgetItems.budgetId))
        .where(eq(s.weddingBudgets.projectId, ctx.projectId))
    ).map((r) => r.id);
    const scopes = d.role === "partner" ? [] : d.scopes.filter((sc) => sc in COUPLE_SCOPES || (sc.startsWith("budget:") && itemIds.includes(sc.slice(7))));
    if (d.role !== "partner" && scopes.length === 0) return { error: "Aile üyesi için en az bir görüntüleme alanı seçin." };

    if (d.role === "partner") {
      const [{ n }] = await db
        .select({ n: sql<number>`count(*)`.mapWith(Number) })
        .from(s.coupleMembers)
        .where(and(eq(s.coupleMembers.coupleId, ctx.coupleId), eq(s.coupleMembers.role, "partner")));
      if (n >= 2) return { error: "Çift hesabınızda zaten iki eş bulunuyor." };
    }
    // Aynı e-postaya açık davet varsa iptal et
    await db
      .update(s.coupleInvitations)
      .set({ revokedAt: new Date() })
      .where(and(eq(s.coupleInvitations.coupleId, ctx.coupleId), eq(s.coupleInvitations.email, d.email), isNull(s.coupleInvitations.acceptedAt), isNull(s.coupleInvitations.revokedAt)));

    const token = randomToken(32);
    await db.insert(s.coupleInvitations).values({
      coupleId: ctx.coupleId,
      email: d.email,
      role: d.role,
      relationLabel: d.relationLabel || null,
      scopes,
      canEdit: d.role === "partner" ? true : d.canEdit === "on",
      tokenHash: sha256(token),
      invitedBy: ctx.viewer.id,
      expiresAt: new Date(Date.now() + 7 * 864e5),
    });
    const link = `${env.APP_URL}/davet/${token}`;
    const mailed = await sendMail({
      to: d.email,
      subject: d.role === "partner" ? `${ctx.viewer.firstName} sizi DüğünOS'taki ortak düğün planına davet etti` : `${ctx.coupleName} sizi DüğünOS'a davet etti`,
      text: `Merhaba,\n\n${ctx.viewer.firstName} ${ctx.viewer.lastName} sizi DüğünOS'ta "${ctx.coupleName}" planına davet etti.\nDaveti kabul etmek için (7 gün geçerlidir):\n${link}\n\nBu daveti beklemiyorsanız e-postayı yok sayabilirsiniz.`,
    }).then(() => true, (e) => (console.error("[mail] çift daveti", e instanceof Error ? e.message : String(e)), false));
    await audit({ actorUserId: ctx.viewer.id, action: "couple.invite", entityType: "couple", entityId: ctx.coupleId, metadata: { role: d.role, scopes } });
    revalidatePath("/panel/ayarlar");
    return { ok: true, message: mailed ? "Davet oluşturuldu. Bağlantı e-postayla gönderildi; dilerseniz aşağıdaki bağlantıyı kendiniz de paylaşabilirsiniz." : "Davet oluşturuldu ama e-posta gönderilemedi. Aşağıdaki bağlantıyı WhatsApp'tan kendiniz paylaşın.", data: { link } };
  } catch (e) {
    return fail(e);
  }
}

export async function revokeInvitation(fd: FormData) {
  const ctx = await assertCouple();
  if (ctx.role !== "partner") throw new AuthzError();
  const id = z.string().uuid().parse(fd.get("id"));
  await db
    .update(s.coupleInvitations)
    .set({ revokedAt: new Date() })
    .where(and(eq(s.coupleInvitations.id, id), eq(s.coupleInvitations.coupleId, ctx.coupleId)));
  revalidatePath("/panel/ayarlar");
}

export async function acceptInvitation(_: ActionState, fd: FormData): Promise<ActionState> {
  const viewer = await getViewer();
  if (!viewer) redirect("/giris");
  const token = String(fd.get("token") ?? "");
  if (!(await rateLimit(`accept:${viewer.id}`, 10, 3600))) return { error: "Çok fazla deneme." };
  const [inv] = await db.select().from(s.coupleInvitations).where(eq(s.coupleInvitations.tokenHash, sha256(token))).limit(1);
  if (!inv || inv.revokedAt || inv.acceptedAt || inv.expiresAt < new Date()) return { error: "Davet bağlantısı geçersiz veya süresi dolmuş." };
  if (inv.email !== viewer.email) return { error: `Bu davet ${maskEmail(inv.email)} adresine gönderildi. Lütfen o e-posta ile giriş yapın.` };
  if (viewer.accountType !== "couple") return { error: "Davetleri kabul etmek için bireysel (çift) hesabı gerekir." };
  const current = await loadCoupleContext(viewer);
  const leaving = inv.role === "partner" && current?.role === "partner" && current.coupleId !== inv.coupleId ? current : null;
  if (leaving) {
    const blocker = await planLeaveBlocker(leaving.coupleId, viewer.id);
    if (blocker) return { error: blocker };
    if (fd.get("leave") !== "on") return { error: "Kendi planınızdan ayrılacağınızı onaylayın." };
  }
  try {
    await db.transaction(async (tx) => {
      if (leaving) await tx.delete(s.coupleMembers).where(and(eq(s.coupleMembers.coupleId, leaving.coupleId), eq(s.coupleMembers.userId, viewer.id)));
      await tx
        .insert(s.coupleMembers)
        .values({ coupleId: inv.coupleId, userId: viewer.id, role: inv.role, relationLabel: inv.relationLabel, scopes: inv.scopes, canEdit: inv.canEdit })
        .onConflictDoUpdate({ target: [s.coupleMembers.coupleId, s.coupleMembers.userId], set: { role: inv.role, scopes: inv.scopes, canEdit: inv.canEdit } });
      await tx.update(s.coupleInvitations).set({ acceptedAt: new Date(), acceptedBy: viewer.id }).where(eq(s.coupleInvitations.id, inv.id));
      if (inv.role === "partner") {
        const [c] = await tx.select().from(s.couples).where(eq(s.couples.id, inv.coupleId));
        const [other] = await tx.select({ name: s.userProfiles.firstName }).from(s.coupleMembers).innerJoin(s.userProfiles, eq(s.userProfiles.userId, s.coupleMembers.userId)).where(and(eq(s.coupleMembers.coupleId, inv.coupleId), eq(s.coupleMembers.role, "partner"), ne(s.coupleMembers.userId, viewer.id)));
        const first = other?.name ?? c.displayName.split("&")[0].trim();
        await tx.update(s.couples).set({ displayName: `${first} & ${viewer.firstName}` }).where(eq(s.couples.id, inv.coupleId));
      }
    });
  } catch (e) {
    if (String((e as Error).message).includes("en fazla iki eş")) return { error: "Bu çift hesabında zaten iki eş bulunuyor." };
    throw e;
  }
  await notify(inv.invitedBy, { type: "invite_accepted", title: `${viewer.firstName} ${viewer.lastName} davetinizi kabul etti`, link: "/panel/ayarlar" });
  await audit({ actorUserId: viewer.id, action: "couple.invite_accepted", entityType: "couple", entityId: inv.coupleId, metadata: { role: inv.role } });
  redirect("/panel");
}

/** Kişi kendi başına açtığı plandan, ancak o planda başka eş ve süren bir firma ilişkisi yoksa ayrılabilir. */
async function planLeaveBlocker(coupleId: string, userId: string): Promise<string | null> {
  const [{ partners, live }] = await db
    .select({
      partners: sql<number>`(select count(*)::int from ${s.coupleMembers} m where m.couple_id = ${coupleId} and m.role = 'partner' and m.user_id <> ${userId})`,
      live: sql<number>`(select count(*)::int from ${s.reservations} r where r.couple_id = ${coupleId} and r.status in ('pending','awaiting_deposit','confirmed','disputed')) + (select count(*)::int from ${s.requests} q where q.couple_id = ${coupleId} and q.status = 'open')`,
    })
    .from(sql`(select 1) as x`);
  if (partners) return "Hesabınız eşinizle birlikte kullandığınız başka bir plana bağlı. Bu daveti kabul etmek için destek hattına yazın.";
  if (live) return "Kendi planınızda süren teklif talebi veya rezervasyon var. Daveti kabul etmeden önce onları sonuçlandırın ya da iptal edin.";
  return null;
}

function maskEmail(e: string) {
  const [u, d] = e.split("@");
  return `${u.slice(0, 2)}***@${d}`;
}

export async function updateMemberAccess(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple();
    if (ctx.role !== "partner") throw new AuthzError("Yetkileri yalnızca eşler yönetebilir.");
    const memberId = z.string().uuid().parse(fd.get("memberId"));
    const [m] = await db.select().from(s.coupleMembers).where(and(eq(s.coupleMembers.id, memberId), eq(s.coupleMembers.coupleId, ctx.coupleId)));
    if (!m || m.role === "partner") return { error: "Üye bulunamadı." };
    if (fd.get("remove") === "1") {
      await db.delete(s.coupleMembers).where(eq(s.coupleMembers.id, m.id));
      await audit({ actorUserId: ctx.viewer.id, action: "couple.member_removed", entityType: "couple", entityId: ctx.coupleId, metadata: { userId: m.userId } });
    } else {
      const scopes = fd.getAll("scopes").map(String).filter((sc) => sc in COUPLE_SCOPES || sc.startsWith("budget:"));
      await db.update(s.coupleMembers).set({ scopes, canEdit: fd.get("canEdit") === "on" }).where(eq(s.coupleMembers.id, m.id));
      await audit({ actorUserId: ctx.viewer.id, action: "couple.member_scopes", entityType: "couple", entityId: ctx.coupleId, metadata: { userId: m.userId, scopes } });
    }
    revalidatePath("/panel/ayarlar");
    return { ok: true, message: "Yetkiler güncellendi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Planlama adımları ─────────────

export async function addTask(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("tasks", { edit: true });
    const parsed = z
      .object({ title: z.string().trim().min(2, "Görev başlığı girin.").max(200), dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).or(z.literal("")), private: z.literal("on").optional() })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    await db.insert(s.weddingTasks).values({
      projectId: ctx.projectId,
      title: parsed.data.title,
      dueDate: parsed.data.dueDate || null,
      visibility: parsed.data.private ? "private" : "shared",
      ownerUserId: ctx.viewer.id,
      sortOrder: 1000,
    });
    revalidatePath("/panel", "layout");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

/** Görev, bu projeye ait ve (özelse) kullanıcının kendisine ait olmalıdır. */
async function ownTask(ctx: { projectId: string; viewer: { id: string } }, id: string) {
  const [t] = await db
    .select()
    .from(s.weddingTasks)
    .where(and(eq(s.weddingTasks.id, id), eq(s.weddingTasks.projectId, ctx.projectId), or(eq(s.weddingTasks.visibility, "shared"), eq(s.weddingTasks.ownerUserId, ctx.viewer.id))));
  if (!t) throw new AuthzError("Görev bulunamadı.");
  return t;
}

export async function toggleTask(fd: FormData) {
  const ctx = await assertCouple("tasks", { edit: true });
  const t = await ownTask(ctx, z.string().uuid().parse(fd.get("id")));
  const done = t.status !== "done";
  await db
    .update(s.weddingTasks)
    .set({ status: done ? "done" : "todo", completedAt: done ? new Date() : null, completedBy: done ? ctx.viewer.id : null })
    .where(eq(s.weddingTasks.id, t.id));
  revalidatePath("/panel", "layout");
}

export async function deleteTask(fd: FormData) {
  const ctx = await assertCouple("tasks", { edit: true });
  const t = await ownTask(ctx, z.string().uuid().parse(fd.get("id")));
  await db.delete(s.weddingTasks).where(eq(s.weddingTasks.id, t.id));
  revalidatePath("/panel", "layout");
}

// ───────────── Bütçe ─────────────

export async function updateBudget(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("budget", { edit: true });
    const total = parseTRYToKurus(String(fd.get("total") ?? ""));
    if (total === null) return { fieldErrors: { total: "Geçerli bir tutar girin." } };
    const [budget] = await db.select().from(s.weddingBudgets).where(eq(s.weddingBudgets.projectId, ctx.projectId));
    const items = await db.select().from(s.budgetItems).where(eq(s.budgetItems.budgetId, budget.id));
    const updates: { id: string; amount: number }[] = [];
    for (const it of items) {
      const raw = fd.get(`item_${it.id}`);
      if (raw === null) continue;
      const k = parseTRYToKurus(String(raw));
      if (k === null) return { fieldErrors: { [`item_${it.id}`]: "Geçerli bir tutar girin." } };
      updates.push({ id: it.id, amount: k });
    }
    const first = updates.every((u) => u.amount === 0) ? firstDistribution(total, items) : [];
    if (first.length) updates.splice(0, updates.length, ...first);
    await db.transaction(async (tx) => {
      await tx.update(s.weddingBudgets).set({ totalAmount: total }).where(eq(s.weddingBudgets.id, budget.id));
      for (const u of updates) await tx.update(s.budgetItems).set({ allocatedAmount: u.amount }).where(and(eq(s.budgetItems.id, u.id), eq(s.budgetItems.budgetId, budget.id)));
    });
    revalidatePath("/panel", "layout");
    return { ok: true, message: first.length ? "Bütçe kaydedildi ve kalemlere önerilen oranlarla dağıtıldı. Tutarları dilediğiniz gibi değiştirebilirsiniz." : "Bütçe güncellendi." };
  } catch (e) {
    return fail(e);
  }
}

const expenseSchema = z.object({
  title: z.string().trim().min(2, "Harcama adını girin.").max(200),
  vendorName: z.string().trim().max(200).optional(),
  budgetItemId: z.string().uuid("Kategori seçin."),
  status: z.enum(["planned", "contracted"]),
  plannedAmount: money().refine((v) => v !== null, "Tutar girin."),
  contractAmount: money(),
  depositAmount: money(),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).or(z.literal("")),
  payerLabel: z.string().trim().max(80).optional(),
  private: z.literal("on").optional(),
});

export async function addExpense(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const parsed = expenseSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const ctx = await assertCouple(`budget:${d.budgetItemId}`, { edit: true });
    const [item] = await db
      .select({ id: s.budgetItems.id })
      .from(s.budgetItems)
      .innerJoin(s.weddingBudgets, eq(s.weddingBudgets.id, s.budgetItems.budgetId))
      .where(and(eq(s.budgetItems.id, d.budgetItemId), eq(s.weddingBudgets.projectId, ctx.projectId)));
    if (!item) return { fieldErrors: { budgetItemId: "Kategori bulunamadı." } };
    if (d.status === "contracted" && d.contractAmount === null) return { fieldErrors: { contractAmount: "Sözleşmeli harcama için sözleşme tutarını girin." } };
    await db.insert(s.expenses).values({
      projectId: ctx.projectId,
      budgetItemId: d.budgetItemId,
      title: d.title,
      vendorName: d.vendorName || null,
      status: d.status,
      plannedAmount: d.plannedAmount!,
      contractAmount: d.contractAmount,
      depositAmount: d.depositAmount,
      dueDate: d.dueDate || null,
      payerLabel: d.payerLabel || null,
      visibility: d.private ? "private" : "shared",
      ownerUserId: ctx.viewer.id,
      sourceType: "manual",
    });
    revalidatePath("/panel", "layout");
    return { ok: true, message: "Harcama eklendi." };
  } catch (e) {
    return fail(e);
  }
}

async function visibleExpense(ctx: { projectId: string; viewer: { id: string } }, id: string) {
  const [e] = await db
    .select()
    .from(s.expenses)
    .where(and(eq(s.expenses.id, id), eq(s.expenses.projectId, ctx.projectId), or(eq(s.expenses.visibility, "shared"), eq(s.expenses.ownerUserId, ctx.viewer.id))));
  if (!e) throw new AuthzError("Harcama bulunamadı.");
  return e;
}

export async function addPayment(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const expenseId = z.string().uuid().parse(fd.get("expenseId"));
    const base = await assertCouple();
    const e = await visibleExpense(base, expenseId);
    const ctx = await assertCouple(e.budgetItemId ? `budget:${e.budgetItemId}` : "budget", { edit: true });
    const parsed = z
      .object({
        amount: money().refine((v) => v !== null && v > 0, "Tutar girin."),
        kind: z.enum(["deposit", "installment", "full", "refund"]),
        paidAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin."),
        payerLabel: z.string().trim().max(80).optional(),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    await db.insert(s.payments).values({
      projectId: ctx.projectId,
      expenseId: e.id,
      kind: parsed.data.kind,
      amount: parsed.data.amount!,
      paidAt: new Date(`${parsed.data.paidAt}T12:00:00+03:00`),
      payerUserId: ctx.viewer.id,
      payerLabel: parsed.data.payerLabel || null,
      recordedBy: ctx.viewer.id,
    });
    revalidatePath("/panel", "layout");
    return { ok: true, message: "Ödeme kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function setExpenseStatus(fd: FormData) {
  const base = await assertCouple();
  const e = await visibleExpense(base, z.string().uuid().parse(fd.get("id")));
  await assertCouple(e.budgetItemId ? `budget:${e.budgetItemId}` : "budget", { edit: true });
  const status = z.enum(["planned", "contracted", "cancelled"]).parse(fd.get("status"));
  await db.update(s.expenses).set({ status }).where(eq(s.expenses.id, e.id));
  revalidatePath("/panel", "layout");
}

export async function deleteExpense(fd: FormData) {
  const base = await assertCouple();
  const e = await visibleExpense(base, z.string().uuid().parse(fd.get("id")));
  await assertCouple(e.budgetItemId ? `budget:${e.budgetItemId}` : "budget", { edit: true });
  const [{ n }] = await db.select({ n: sql<number>`count(*)`.mapWith(Number) }).from(s.payments).where(eq(s.payments.expenseId, e.id));
  if (n > 0) {
    // Ödemesi olan harcama silinmez, iptal edilir (geçmiş korunur)
    await db.update(s.expenses).set({ status: "cancelled" }).where(eq(s.expenses.id, e.id));
  } else {
    await db.delete(s.expenses).where(eq(s.expenses.id, e.id));
  }
  revalidatePath("/panel", "layout");
}

// ───────────── Misafirler ─────────────

export async function addGuest(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const parsed = z
      .object({
        fullName: z.string().trim().min(2, "Ad soyad girin.").max(200),
        side: z.enum(["gelin", "damat", "ortak"]).default("ortak"),
        groupName: z.string().trim().max(80).optional(),
        phone: z.string().trim().max(32).regex(/^[0-9+()\s-]*$/, "Geçerli bir telefon girin.").optional(),
        email: z.string().trim().max(320).email("Geçerli bir e-posta girin.").or(z.literal("")).optional(),
        partySize: z.coerce.number().int().min(1, "En az 1 kişi.").max(20),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    await db.insert(s.guests).values({ projectId: ctx.projectId, ...parsed.data, groupName: parsed.data.groupName || null, phone: parsed.data.phone || null, email: parsed.data.email || null });
    revalidatePath("/panel/misafirler");
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

const phoneOk = (v: string) => /^[0-9+()\s-]*$/.test(v) && v.length <= 32;

/** Misafir bilgisini düzeltir (yanıt ve davetiye bağlantısı değişmez). */
export async function updateGuest(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const parsed = z
      .object({
        id: z.string().uuid(),
        fullName: z.string().trim().min(2, "Ad soyad girin.").max(200),
        side: z.enum(["gelin", "damat", "ortak"]),
        groupName: z.string().trim().max(80),
        phone: z.string().trim().refine(phoneOk, "Geçerli bir telefon girin."),
        partySize: z.coerce.number().int().min(1, "En az 1 kişi.").max(20, "En fazla 20 kişi."),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const { id, ...d } = parsed.data;
    const upd = await db
      .update(s.guests)
      .set({ ...d, groupName: d.groupName || null, phone: d.phone || null, attendingCount: sql`least(${s.guests.attendingCount}, ${d.partySize})` })
      .where(and(eq(s.guests.id, id), eq(s.guests.projectId, ctx.projectId)))
      .returning({ id: s.guests.id });
    if (!upd.length) return { error: "Misafir bulunamadı." };
    revalidatePath("/panel/misafirler");
    return { ok: true, message: "Kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

/** Toplu ekleme: her satır bir misafir. "Ayşe Yılmaz, 4, 0532 111 22 33" (kişi sayısı ve telefon isteğe bağlı). */
export async function addGuestsBulk(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const side = z.enum(["gelin", "damat", "ortak"]).catch("ortak").parse(fd.get("bulkSide"));
    const groupName = String(fd.get("bulkGroup") ?? "").trim().slice(0, 80) || null;
    const { guests, errors } = parseGuestLines(String(fd.get("lines") ?? ""));
    if (errors.length) return { fieldErrors: { lines: errors.slice(0, 5).join(" ") } };
    if (!guests.length) return { fieldErrors: { lines: "En az bir misafir yazın." } };
    const existing = await db.select({ fullName: s.guests.fullName }).from(s.guests).where(eq(s.guests.projectId, ctx.projectId));
    const key = (v: string) => v.toLocaleLowerCase("tr-TR").replace(/\s+/g, " ").trim();
    const seen = new Set(existing.map((g) => key(g.fullName)));
    const fresh = guests.filter((g) => !seen.has(key(g.fullName)) && seen.add(key(g.fullName)));
    if (existing.length + fresh.length > 3000) return { error: "Listenizde en fazla 3.000 kayıt olabilir." };
    if (fresh.length) await db.insert(s.guests).values(fresh.map((g) => ({ projectId: ctx.projectId, side, groupName, ...g })));
    revalidatePath("/panel/misafirler");
    const skipped = guests.length - fresh.length;
    return { ok: true, message: `${fresh.length} misafir eklendi.${skipped ? ` Listede zaten olan ${skipped} kişi atlandı.` : ""}` };
  } catch (e) {
    return fail(e);
  }
}

export async function setGuestRsvp(fd: FormData) {
  const ctx = await assertCouple("guests", { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  const rsvp = z.enum(["pending", "yes", "no", "maybe"]).parse(fd.get("rsvp"));
  await db
    .update(s.guests)
    .set({ rsvpStatus: rsvp, rsvpSource: rsvp === "pending" ? null : "couple", rsvpAt: rsvp === "pending" ? null : new Date(), attendingCount: rsvp === "no" ? 0 : null })
    .where(and(eq(s.guests.id, id), eq(s.guests.projectId, ctx.projectId)));
  revalidatePath("/panel/misafirler");
}

export async function deleteGuest(fd: FormData) {
  const ctx = await assertCouple("guests", { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  await db.delete(s.guests).where(and(eq(s.guests.id, id), eq(s.guests.projectId, ctx.projectId)));
  revalidatePath("/panel/misafirler");
}

// ───────────── Kişisel notlar ─────────────

export async function addNote(_: ActionState, fd: FormData): Promise<ActionState> {
  const ctx = await getCoupleContext();
  if (!ctx) return { error: "Önce giriş yapın." };
  const parsed = z
    .object({ title: z.string().trim().min(1, "Başlık girin.").max(200), body: z.string().max(5000).default(""), surprise: z.literal("on").optional() })
    .safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
  await db.insert(s.privateNotes).values({ coupleId: ctx.coupleId, ownerUserId: ctx.viewer.id, title: parsed.data.title, body: parsed.data.body, isSurprise: !!parsed.data.surprise });
  revalidatePath("/panel/notlar");
  return { ok: true };
}

export async function deleteNote(fd: FormData) {
  const ctx = await getCoupleContext();
  if (!ctx) throw new AuthzError();
  const id = z.string().uuid().parse(fd.get("id"));
  // Notlar yalnızca sahibine aittir
  await db.delete(s.privateNotes).where(and(eq(s.privateNotes.id, id), eq(s.privateNotes.ownerUserId, ctx.viewer.id)));
  revalidatePath("/panel/notlar");
}

