import "server-only";
import { and, eq, inArray, isNull, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { env, isDemoEnv } from "@/lib/env";
import { customerInviteMailHtml } from "@/lib/mail-template";
import { COUPLE_BENEFITS, customerInviteCopy, customerInviteMessage, customerInviteUrl, type CustomerInviteView } from "@/lib/customer-invite";
import { normalizeEmail, normalizePhone } from "@/lib/vendor-invite";
import { sendMail } from "@/server/mail";
import { notify } from "@/server/notify";
import { freshInviteCode } from "@/server/invite-code";
import { DAILY_INVITE_EMAIL_LIMIT, invitesEmailedToday, isOptedOut } from "@/server/vendor-invites";

/** Davet ve sayfada/görselde gereken firma bilgileri. Firma yayında değilse null (kapanmış firmanın bağlantısı açılmaz). */
export async function loadCustomerInvite(code: string) {
  const [row] = await db
    .select({ inv: s.customerInvites, firm: s.businesses, category: s.categories.name, categoryImage: s.categories.imageUrl, city: s.cities.name, district: s.districts.name })
    .from(s.customerInvites)
    .innerJoin(s.businesses, eq(s.businesses.id, s.customerInvites.businessId))
    .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
    .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
    .innerJoin(s.districts, eq(s.districts.id, s.businesses.districtId))
    .where(eq(s.customerInvites.code, code))
    .limit(1);
  if (!row || row.firm.status !== "approved" || (row.firm.isDemo && !isDemoEnv) || row.inv.kind === "link") return null;
  const view: CustomerInviteView = {
    code: row.inv.code,
    general: row.inv.kind === "general",
    firmName: row.firm.displayName,
    firmCategory: row.category,
    firmPlace: `${row.district}, ${row.city}`,
    fullName: row.inv.fullName,
    partnerName: row.inv.partnerName,
  };
  return { invite: row.inv, firm: row.firm, view, categoryImage: row.categoryImage };
}

/** Firmanın herkese açık davet bağlantısı; ilk istendiğinde oluşturulur. */
export async function generalInvite(businessId: string, userId: string) {
  const mine = and(eq(s.customerInvites.businessId, businessId), eq(s.customerInvites.kind, "general"));
  const [row] = await db.select().from(s.customerInvites).where(mine).limit(1);
  if (row) return row;
  await db
    .insert(s.customerInvites)
    .values({ code: await freshInviteCode(), kind: "general", businessId, invitedBy: userId, fullName: "Genel bağlantı" })
    .onConflictDoNothing();
  const [created] = await db.select().from(s.customerInvites).where(mine).limit(1);
  return created;
}

type SendResult = { ok: true } | { ok: false; message: string };

/** Daveti çiftin e-postasına gönderir. Firma davetleriyle aynı günlük gönderim havuzunu kullanır. */
export async function sendCustomerInviteEmail(code: string): Promise<SendResult> {
  const loaded = await loadCustomerInvite(code);
  if (!loaded || loaded.view.general) return { ok: false, message: "Davet bulunamadı." };
  const { invite, view, firm } = loaded;
  if (!invite.email) return { ok: false, message: "Bu müşterinin e-posta adresi yok." };
  if (invite.registeredAt) return { ok: false, message: "Müşteriniz zaten katıldı." };
  if (await isOptedOut(invite.email, null)) return { ok: false, message: "Bu adres davet e-postası almak istemiyor. WhatsApp'tan göndermeden önce kendisine sorun." };
  if ((await invitesEmailedToday()) >= DAILY_INVITE_EMAIL_LIMIT) return { ok: false, message: "Bugünkü e-posta sınırı doldu. Daveti WhatsApp'tan gönderebilir ya da yarın tekrar deneyebilirsiniz." };
  const base = env.APP_URL.replace(/\/$/, "");
  const url = customerInviteUrl(base, code);
  const c = customerInviteCopy(view);
  const optoutUrl = `${base}/abonelikten-cik/${code}`;
  const subject = `${view.firmName} sizi DüğünOS'a davet ediyor`;
  try {
    const r = await sendMail({
      to: invite.email,
      subject,
      text: `${customerInviteMessage(view, url)}\n\nBu davet, ${view.firmName} müşterisi olduğunuz için gönderildi. Bir daha davet almak istemiyorsanız: ${optoutUrl}`,
      html: customerInviteMailHtml({ subject, appUrl: base, url, imageUrl: `${url}/gorsel?boyut=kare&e=1`, optoutUrl, greeting: customerInviteMessage(view, url).split("\n")[0], intro: `${c.message} ${c.highlight}`, benefits: COUPLE_BENEFITS.map((b) => ({ title: `${b.title}:`, text: b.text })), cta: c.cta, firmName: view.firmName, firmUrl: `${base}/firma/${firm.slug}` }),
      headers: { "List-Unsubscribe": `<${optoutUrl}>` },
    });
    await db.update(s.customerInvites).set({ emailSentAt: new Date(), emailError: r.delivered ? null : "Geliştirme ortamı: e-posta yalnızca günlüğe yazıldı." }).where(eq(s.customerInvites.id, invite.id));
    return { ok: true };
  } catch (e) {
    console.error("[musteri-davet]", e instanceof Error ? e.message : e);
    await db.update(s.customerInvites).set({ emailError: "E-posta gönderilemedi." }).where(eq(s.customerInvites.id, invite.id));
    return { ok: false, message: "E-posta şu anda gönderilemedi. Daveti WhatsApp'tan gönderebilirsiniz." };
  }
}

export async function markCustomerInviteOpened(id: string) {
  await db
    .update(s.customerInvites)
    .set({ openCount: sql`${s.customerInvites.openCount} + 1`, openedAt: sql`coalesce(${s.customerInvites.openedAt}, now())` })
    .where(eq(s.customerInvites.id, id));
}

async function tellFirm(businessId: string, title: string) {
  const ms = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, businessId), inArray(s.businessMembers.role, ["owner", "manager"])));
  for (const m of ms) await notify(m.userId, { type: "customer_invite_joined", title, body: "Davetinizle katıldı. Rezervasyonunu hesabına bağlarsanız hizmet tamamlandığında size doğrulanmış değerlendirme yazabilir.", link: "/isletme/davet" }).catch(() => undefined);
}

/**
 * Daveti bir çift kullanıcısına bağlar (yeni kayıt ya da mevcut hesapla kabul). Kişisel davet bir kez kullanılır;
 * genel bağlantıdan gelen her çift için ayrı satır açılır. Düğün planı varsa firmanın müşteri kartı da bağlanır.
 */
export async function claimCustomerInvite(code: string, userId: string): Promise<{ ok: boolean; firmName?: string }> {
  const loaded = await loadCustomerInvite(code);
  if (!loaded) return { ok: false };
  const { invite, view } = loaded;
  const [mine] = await db.select({ id: s.customerInvites.id }).from(s.customerInvites).where(and(eq(s.customerInvites.businessId, invite.businessId), eq(s.customerInvites.userId, userId))).limit(1);
  if (mine) return { ok: true, firmName: view.firmName };
  const [profile] = await db.select({ firstName: s.userProfiles.firstName, lastName: s.userProfiles.lastName }).from(s.userProfiles).where(eq(s.userProfiles.userId, userId));
  const who = profile ? `${profile.firstName} ${profile.lastName}` : "Yeni çift";
  if (view.general) {
    await db.insert(s.customerInvites).values({ code: await freshInviteCode(), kind: "link", businessId: invite.businessId, fullName: who, userId, openedAt: new Date(), registeredAt: new Date() });
  } else {
    const [row] = await db
      .update(s.customerInvites)
      .set({ userId, registeredAt: new Date() })
      .where(and(eq(s.customerInvites.id, invite.id), isNull(s.customerInvites.registeredAt)))
      .returning({ id: s.customerInvites.id });
    if (!row) return { ok: false };
  }
  await linkInvitesToCouple(userId);
  await tellFirm(invite.businessId, `${who} davetinizle DüğünOS'a katıldı`);
  return { ok: true, firmName: view.firmName };
}

/**
 * Kullanıcının kabul ettiği davetleri düğün planına ve firmaların müşteri kartlarına bağlar.
 * Plan kayıttan sonra oluşturulduğu için hem kabulde hem planın ilk kaydında çağrılır.
 * Müşteri kartına çiftin iletişim bilgisi yazılmaz.
 */
export async function linkInvitesToCouple(userId: string) {
  const [member] = await db
    .select({ coupleId: s.coupleMembers.coupleId, name: s.couples.displayName })
    .from(s.coupleMembers)
    .innerJoin(s.couples, eq(s.couples.id, s.coupleMembers.coupleId))
    .where(and(eq(s.coupleMembers.userId, userId), eq(s.coupleMembers.role, "partner")))
    .limit(1);
  if (!member) return;
  const open = await db.select().from(s.customerInvites).where(and(eq(s.customerInvites.userId, userId), isNull(s.customerInvites.coupleId)));
  for (const inv of open) {
    const [card] = await db.select({ id: s.customers.id }).from(s.customers).where(and(eq(s.customers.businessId, inv.businessId), eq(s.customers.coupleId, member.coupleId))).limit(1);
    let customerId = inv.customerId;
    if (!card) {
      if (customerId) await db.update(s.customers).set({ coupleId: member.coupleId, updatedAt: new Date() }).where(and(eq(s.customers.id, customerId), isNull(s.customers.coupleId)));
      else {
        const [c] = await db.insert(s.customers).values({ businessId: inv.businessId, coupleId: member.coupleId, fullName: member.name, source: "invite", stage: "lead" }).returning({ id: s.customers.id });
        customerId = c.id;
      }
    }
    await db.update(s.customerInvites).set({ coupleId: member.coupleId, customerId: customerId ?? card?.id ?? null }).where(eq(s.customerInvites.id, inv.id));
  }
}

/** Bu çifti davet eden, yayındaki firmalar . */
export async function invitingFirms(coupleId: string, sinceDays?: number) {
  return db
    .selectDistinctOn([s.businesses.id], { id: s.businesses.id, name: s.businesses.displayName, slug: s.businesses.slug, category: s.categories.name, joinedAt: s.customerInvites.registeredAt })
    .from(s.customerInvites)
    .innerJoin(s.businesses, eq(s.businesses.id, s.customerInvites.businessId))
    .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
    .where(and(eq(s.customerInvites.coupleId, coupleId), eq(s.businesses.status, "approved"), sinceDays ? sql`${s.customerInvites.registeredAt} > now() - make_interval(days => ${sinceDays})` : undefined));
}

export async function customerInviteStats(businessId: string) {
  const [r] = await db
    .select({
      sent: sql<number>`count(*) filter (where ${s.customerInvites.kind} = 'personal')`.mapWith(Number),
      opened: sql<number>`count(*) filter (where ${s.customerInvites.kind} = 'personal' and ${s.customerInvites.openedAt} is not null)`.mapWith(Number),
      joined: sql<number>`count(${s.customerInvites.registeredAt})`.mapWith(Number),
    })
    .from(s.customerInvites)
    .where(eq(s.customerInvites.businessId, businessId));
  return r;
}

/** Henüz davet edilmemiş, DüğünOS hesabına bağlı olmayan son müşteriler. */
export async function uninvitedCustomers(businessId: string, limit = 8) {
  return db
    .select({ id: s.customers.id, fullName: s.customers.fullName, partnerName: s.customers.partnerName, phone: s.customers.phone, email: s.customers.email })
    .from(s.customers)
    .where(
      and(
        eq(s.customers.businessId, businessId),
        isNull(s.customers.coupleId),
        ne(s.customers.stage, "lost"),
        ne(s.customers.stage, "completed"),
        sql`not exists (select 1 from ${s.customerInvites} ci where ci.customer_id = ${s.customers.id})`,
      ),
    )
    .orderBy(sql`${s.customers.createdAt} desc`)
    .limit(limit);
}

/** Formdaki kişiyle eşleşen mevcut davet (aynı müşteri kartı, e-posta ya da telefon). */
export async function sameCustomerInvite(businessId: string, d: { customerId: string | null; email: string | null; phone: string | null }) {
  const list = await db.select().from(s.customerInvites).where(and(eq(s.customerInvites.businessId, businessId), eq(s.customerInvites.kind, "personal")));
  const email = normalizeEmail(d.email);
  const phone = normalizePhone(d.phone);
  return list.find((x) => (d.customerId && x.customerId === d.customerId) || (email && x.email === email) || (phone && x.phone === phone)) ?? null;
}
