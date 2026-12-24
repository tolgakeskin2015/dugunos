"use server";
import { revalidatePath } from "next/cache";
import { withHttps } from "@/lib/url";
import { cookies } from "next/headers";
import { and, eq, isNull, lt, ne } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { safeEqual, sha256 } from "@/lib/crypto";
import { todayISO } from "@/lib/dates";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { cardDesignSchema, isPhotoTemplate } from "@/lib/invitation-card";
import { RSVP_LABEL, THEMES, clampAttending, normalizeSiteSlug, parseProgramme, rsvpClosed } from "@/lib/wedding-site";
import { needsOf, syncPlanTasks } from "@/server/plan-tasks";
import { AuthzError, assertCouple } from "@/server/authz";
import { overallStatus } from "@/lib/wedding-events";
import { eventsForGuest } from "@/server/queries/wedding-extras";
import { notify } from "@/server/notify";
import { accessCookieName, accessCookieValue, freeSiteSlug, isAllowedMapUrl, loadGuestInvite } from "@/server/queries/wedding-site";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}

/** Telefon klavyesi ilk harfi büyütür, kimi misafir i yerine ı yazar: kod büyük/küçük harf ve ı/i farkı gözetmeden karşılaştırılır. */
const foldCode = (code: string) => code.trim().toLocaleLowerCase("tr-TR").replace(/ı/g, "i");
/** Eski kayıtlar için: ı/i ayrımı yapan önceki biçim. */
const legacyCodeHash = (invitationId: string, code: string) => sha256(`${invitationId}:${code.trim().toLocaleLowerCase("tr-TR")}`);
const codeHash = (invitationId: string, code: string) => sha256(`${invitationId}:${foldCode(code)}`);

const siteSchema = z.object({
  slug: z.string().trim().max(80),
  title: z.string().trim().min(2, "Başlık girin.").max(200),
  message: z.string().trim().max(2000).optional(),
  story: z.string().trim().max(3000).optional(),
  venueName: z.string().trim().max(200).optional(),
  venueAddress: z.string().trim().max(500).optional(),
  mapUrl: z.preprocess(withHttps, z.string().max(1000)).optional(),
  theme: z.enum(Object.keys(THEMES) as [keyof typeof THEMES, ...(keyof typeof THEMES)[]]).default("klasik"),
  programme: z.string().max(2000).default(""),
  rsvpDeadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin.").or(z.literal("")).default(""),
  showDetailsPublicly: z.literal("on").optional(),
  accessCode: z.string().trim().max(40).optional(),
  clearAccessCode: z.literal("on").optional(),
});

/** Düğün sitesini oluşturur veya günceller (yayın durumu ayrıca değiştirilir). */
export async function saveWeddingSite(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const parsed = siteSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const [current] = await db.select({ slug: s.invitations.slug }).from(s.invitations).where(eq(s.invitations.projectId, ctx.projectId));
    // Mevcut adres (ör. demo ortamındaki "demo-" adresi) değiştirilmeden kaydedilebilir
    const slug = current && d.slug === current.slug ? current.slug : normalizeSiteSlug(d.slug);
    if (!slug) return { fieldErrors: { slug: "En az 4 karakterlik, harf ve rakamlardan oluşan bir adres yazın (ör. elif-ahmet-2027)." } };
    const [taken] = await db.select({ id: s.invitations.id }).from(s.invitations).where(and(eq(s.invitations.slug, slug), ne(s.invitations.projectId, ctx.projectId)));
    if (taken) return { fieldErrors: { slug: `Bu adresi başka bir çift kullanıyor. "${await freeSiteSlug(slug)}" boş, onu yazabilirsiniz.` } };
    if (d.mapUrl && !isAllowedMapUrl(d.mapUrl)) return { fieldErrors: { mapUrl: "Google Haritalar, Apple Haritalar veya Yandex Haritalar bağlantısı yapıştırın." } };
    const prog = parseProgramme(d.programme);
    if (prog.errors.length) return { fieldErrors: { programme: `${prog.errors.join(", ")}. satır "19:00 Nikâh" biçiminde olmalı.` } };
    if (d.accessCode && d.accessCode.length < 4) return { fieldErrors: { accessCode: "Erişim kodu en az 4 karakter olmalı." } };

    const values = {
      slug,
      title: d.title,
      message: d.message || null,
      story: d.story || null,
      venueName: d.venueName || null,
      venueAddress: d.venueAddress || null,
      mapUrl: d.mapUrl || null,
      theme: d.theme,
      programme: prog.items,
      rsvpDeadline: d.rsvpDeadline || null,
      showDetailsPublicly: !!d.showDetailsPublicly,
      updatedAt: new Date(),
    };
    const [existing] = await db.select({ id: s.invitations.id }).from(s.invitations).where(eq(s.invitations.projectId, ctx.projectId));
    let id = existing?.id;
    if (id) await db.update(s.invitations).set(values).where(eq(s.invitations.id, id));
    else [{ id }] = await db.insert(s.invitations).values({ projectId: ctx.projectId, ...values }).returning({ id: s.invitations.id });
    if (d.clearAccessCode) await db.update(s.invitations).set({ accessCodeHash: null }).where(eq(s.invitations.id, id!));
    else if (d.accessCode) await db.update(s.invitations).set({ accessCodeHash: codeHash(id!, d.accessCode) }).where(eq(s.invitations.id, id!));
    revalidatePath("/panel/dugun-sitesi");
    revalidatePath(`/dugun/${slug}`);
    return { ok: true, message: "Düğün sitesi kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function setWeddingSitePublished(fd: FormData) {
  const ctx = await assertCouple("guests", { edit: true });
  const publish = fd.get("publish") === "1";
  await db
    .update(s.invitations)
    .set({ isPublic: publish, publishedAt: publish ? new Date() : null, updatedAt: new Date() })
    .where(eq(s.invitations.projectId, ctx.projectId));
  revalidatePath("/panel/dugun-sitesi");
  revalidatePath("/panel/misafirler");
}

/** Bağlantı yanlış kişiye gittiyse misafirin anahtarını yeniler; eski bağlantı çalışmaz. */
export async function regenerateGuestLink(fd: FormData) {
  const ctx = await assertCouple("guests", { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  const token = crypto.randomUUID().replace(/-/g, "");
  await db.update(s.guests).set({ inviteToken: token }).where(and(eq(s.guests.id, id), eq(s.guests.projectId, ctx.projectId)));
  revalidatePath("/panel/misafirler");
}

// ───────────── Misafir tarafı (giriş gerektirmez) ─────────────

const rsvpSchema = z.object({
  slug: z.string().max(80),
  token: z.string().max(64),
  status: z.enum(["yes", "no", "maybe"], { message: "Katılım durumunuzu seçin." }).optional(),
  attending: z.coerce.number().int().min(0).max(50).optional(),
  meal: z.string().trim().max(64).optional(),
  message: z.string().trim().max(500, "Mesaj en fazla 500 karakter olabilir.").optional(),
});

export async function submitRsvp(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = rsvpSchema.safeParse(Object.fromEntries([...fd.entries()].filter(([k]) => !k.startsWith("ev_"))));
  if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
  const d = parsed.data;
  const { ip } = await requestMeta();
  if (!(await rateLimit(`rsvp:${ip}`, 30, 3600)) || !(await rateLimit(`rsvp-t:${d.token}`, 10, 3600))) return { error: "Kısa sürede çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin." };
  const row = await loadGuestInvite(d.slug, d.token);
  if (!row) return { error: "Davetiye bağlantısı geçersiz veya artık yayında değil." };
  const { guest, invitation } = row;
  if (rsvpClosed(invitation.rsvpDeadline, todayISO())) return { error: "Yanıt süresi doldu. Lütfen çiftle doğrudan iletişime geçin." };
  // Çoklu etkinlik: misafir davetli olduğu her etkinlik için ayrı yanıt verir; genel durum bunlardan türetilir
  const events = await eventsForGuest(guest.projectId, guest.id);
  let status = d.status;
  const perEvent: { eventId: string; status: "yes" | "no" | "maybe" }[] = [];
  if (events.length) {
    const fieldErrors: Record<string, string> = {};
    for (const { event } of events) {
      const v = fd.get(`ev_${event.id}`);
      if (v !== "yes" && v !== "no" && v !== "maybe") fieldErrors[`ev_${event.id}`] = "Bu etkinlik için yanıt seçin.";
      else perEvent.push({ eventId: event.id, status: v });
    }
    if (Object.keys(fieldErrors).length) return { fieldErrors };
    status = overallStatus(perEvent.map((p) => p.status)) as "yes" | "no" | "maybe";
  }
  if (!status) return { fieldErrors: { status: "Katılım durumunuzu seçin." } };
  const attending = clampAttending(status, d.attending, guest.partySize);
  await db.transaction(async (tx) => {
    await tx
      .update(s.guests)
      .set({ rsvpStatus: status, attendingCount: attending, mealPreference: d.meal || null, rsvpMessage: d.message || null, rsvpAt: new Date(), rsvpSource: "guest" })
      .where(eq(s.guests.id, guest.id));
    for (const p of perEvent) {
      const n = clampAttending(p.status, d.attending, guest.partySize);
      await tx
        .insert(s.guestEventRsvps)
        .values({ guestId: guest.id, eventId: p.eventId, status: p.status, attendingCount: n, respondedAt: new Date() })
        .onConflictDoUpdate({ target: [s.guestEventRsvps.guestId, s.guestEventRsvps.eventId], set: { status: p.status, attendingCount: n, respondedAt: new Date() } });
    }
  });

  // Çifte haber ver (yalnızca partner rolündeki üyeler; aile/planlayıcı misafir yetkisi varsa listeden görür)
  const [project] = await db.select({ coupleId: s.weddingProjects.coupleId }).from(s.weddingProjects).where(eq(s.weddingProjects.id, guest.projectId));
  const partners = await db
    .select({ userId: s.coupleMembers.userId })
    .from(s.coupleMembers)
    .where(and(eq(s.coupleMembers.coupleId, project.coupleId), eq(s.coupleMembers.role, "partner")));
  const label = events.length ? perEvent.map((p) => `${events.find((e) => e.event.id === p.eventId)!.event.title}: ${RSVP_LABEL[p.status]}`).join(", ") : RSVP_LABEL[status];
  await Promise.all(
    partners.map((p) =>
      notify(p.userId, {
        type: "guest_rsvp",
        title: `${guest.fullName}: ${label}${status !== "no" && attending ? ` (${attending} kişi)` : ""}`,
        body: d.message ? `Misafirinizin notu: ${d.message}` : undefined,
        link: "/panel/misafirler",
      }),
    ),
  );
  revalidatePath("/panel/misafirler");
  return { ok: true, message: status === "no" ? "Yanıtınız iletildi. Haber verdiğiniz için teşekkürler." : "Yanıtınız iletildi. Sizi aramızda görmek için sabırsızlanıyoruz!" };
}

/** Erişim kodlu genel sayfanın kilidini açar (kod, tarayıcıda çerezle hatırlanır). */
export async function unlockWeddingSite(_: ActionState, fd: FormData): Promise<ActionState> {
  const slug = z.string().max(80).parse(fd.get("slug") ?? "");
  const code = z.string().max(40).parse(fd.get("code") ?? "");
  const { ip } = await requestMeta();
  if (!(await rateLimit(`dv-code:${ip}:${slug}`, 10, 900))) return { error: "Çok fazla deneme yapıldı. 15 dakika sonra tekrar deneyin." };
  const [inv] = await db.select().from(s.invitations).where(and(eq(s.invitations.slug, slug), eq(s.invitations.isPublic, true)));
  if (!inv?.accessCodeHash || (!safeEqual(codeHash(inv.id, code), inv.accessCodeHash) && !safeEqual(legacyCodeHash(inv.id, code), inv.accessCodeHash))) return { fieldErrors: { code: "Kod hatalı." } };
  (await cookies()).set(accessCookieName(inv.id), accessCookieValue(inv.id, inv.accessCodeHash), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: `/dugun/${slug}`,
    maxAge: 60 * 60 * 24 * 90,
  });
  return { ok: true };
}

/** Düğün tarihi ve saati (başlangıç sihirbazından sonra değiştirilebilsin). Yalnızca eşler değiştirebilir. */
export async function updateWeddingDateTime(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    if (ctx.role !== "partner") return { error: "Düğün tarihini yalnızca eşler değiştirebilir." };
    const parsed = z
      .object({
        weddingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin.").or(z.literal("")),
        weddingTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Saat seçin.").or(z.literal("")),
      })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const weddingDate = parsed.data.weddingDate || null;
    const [before] = await db.select({ weddingDate: s.weddingProjects.weddingDate, analysis: s.weddingProjects.needsAnalysis }).from(s.weddingProjects).where(eq(s.weddingProjects.id, ctx.projectId));
    if (weddingDate && weddingDate < todayISO() && weddingDate !== before?.weddingDate) return { fieldErrors: { weddingDate: "Düğün tarihi geçmişte olamaz." } };
    await db.transaction(async (tx) => {
      await tx
        .update(s.weddingProjects)
        .set({ weddingDate, weddingTime: parsed.data.weddingTime || null, updatedAt: new Date() })
        .where(eq(s.weddingProjects.id, ctx.projectId));
      const needs = needsOf(before?.analysis);
      if (weddingDate !== before?.weddingDate) await syncPlanTasks(tx, { projectId: ctx.projectId, weddingDate, oldNeeds: needs, needs, ownerUserId: ctx.viewer.id });
    });
    revalidatePath("/panel", "layout");
    return { ok: true, message: "Tarih güncellendi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Davetiye tasarımı ─────────────

/** Davetiye tasarım aracından gelen kartı kaydeder. Düğün sitesi henüz yoksa önce o oluşturulmalı. */
export async function saveInvitationCard(design: unknown): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const parsed = cardDesignSchema.safeParse(design);
    if (!parsed.success) return { error: "Tasarım kaydedilemedi: alanları kontrol edin." };
    const d = parsed.data;
    if (!d.name1 && !d.name2) return { error: "En az bir isim yazın." };
    const [inv] = await db.select({ id: s.invitations.id, slug: s.invitations.slug }).from(s.invitations).where(eq(s.invitations.projectId, ctx.projectId));
    if (isPhotoTemplate(d.template) && !d.photo) return { error: "Bu şablon fotoğraflı: önce bir fotoğraf ekleyin ya da başka bir şablon seçin." };
    if (d.photo) {
      const [m] = await db
        .select({ id: s.mediaAssets.id })
        .from(s.mediaAssets)
        .where(and(eq(s.mediaAssets.id, d.photo.id), eq(s.mediaAssets.coupleId, ctx.coupleId), eq(s.mediaAssets.purpose, "card_photo"), isNull(s.mediaAssets.deletedAt)));
      if (!m) return { error: "Davetiye fotoğrafı bulunamadı. Lütfen yeniden yükleyin." };
    }
    if (!inv) return { error: "Önce düğün sitenizi oluşturun; tasarım misafir bağlantılarına oradan eklenir." };
    await db.update(s.invitations).set({ card: d, updatedAt: new Date() }).where(eq(s.invitations.id, inv.id));
    // Artık kullanılmayan eski davetiye fotoğrafları (son bir gün hariç: diğer eş o sırada tasarımla uğraşıyor olabilir)
    await db
      .update(s.mediaAssets)
      .set({ deletedAt: new Date() })
      .where(and(eq(s.mediaAssets.coupleId, ctx.coupleId), eq(s.mediaAssets.purpose, "card_photo"), isNull(s.mediaAssets.deletedAt), lt(s.mediaAssets.createdAt, new Date(Date.now() - 86_400_000)), d.photo ? ne(s.mediaAssets.id, d.photo.id) : undefined));
    revalidatePath("/panel/davetiye-tasarla");
    revalidatePath("/panel/dugun-sitesi");
    revalidatePath(`/dugun/${inv.slug}`);
    return { ok: true, message: d.attach ? "Kaydedildi. Davetiye, misafirlerinizin kişiye özel bağlantısında görünecek." : "Kaydedildi. Misafir bağlantılarında gösterilmiyor." };
  } catch (e) {
    return fail(e);
  }
}
