"use server";
import { revalidatePath } from "next/cache";
import { withHttps } from "@/lib/url";
import { and, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { EVENT_KINDS, compactIban, isValidTrIban } from "@/lib/wedding-events";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { AuthzError, assertCouple } from "@/server/authz";
import { isAllowedMapUrl, loadGuestInvite } from "@/server/queries/wedding-site";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const refresh = () => {
  revalidatePath("/panel/dugun-sitesi");
  revalidatePath("/panel/misafirler");
  revalidatePath("/panel/misafirler/etkinlikler");
};
const MAX_EVENTS = 8;

// ───────────── Etkinlikler ─────────────

const eventSchema = z.object({
  kind: z.enum(Object.keys(EVENT_KINDS) as [keyof typeof EVENT_KINDS, ...(keyof typeof EVENT_KINDS)[]]),
  title: z.string().trim().max(120).optional(),
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Tarih seçin.").or(z.literal("")).default(""),
  eventTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Saat seçin.").or(z.literal("")).default(""),
  venueName: z.string().trim().max(200).optional(),
  venueAddress: z.string().trim().max(500).optional(),
  mapUrl: z.preprocess(withHttps, z.string().max(1000)).optional(),
  allGuests: z.literal("on").optional(),
});

export async function addWeddingEvent(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const parsed = eventSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    if (d.mapUrl && !isAllowedMapUrl(d.mapUrl)) return { fieldErrors: { mapUrl: "Google Haritalar, Apple Haritalar veya Yandex Haritalar bağlantısı yapıştırın." } };
    const existing = await db.select({ id: s.weddingEvents.id }).from(s.weddingEvents).where(eq(s.weddingEvents.projectId, ctx.projectId));
    if (existing.length >= MAX_EVENTS) return { error: `En fazla ${MAX_EVENTS} etkinlik eklenebilir.` };
    await db.insert(s.weddingEvents).values({
      projectId: ctx.projectId,
      kind: d.kind,
      title: d.title || EVENT_KINDS[d.kind],
      eventDate: d.eventDate || null,
      eventTime: d.eventTime || null,
      venueName: d.venueName || null,
      venueAddress: d.venueAddress || null,
      mapUrl: d.mapUrl || null,
      allGuests: !!d.allGuests,
      sortOrder: existing.length,
    });
    refresh();
    return { ok: true, message: d.allGuests ? "Etkinlik eklendi; tüm misafirler davetli." : "Etkinlik eklendi. Davetlileri Misafir Listesi › Etkinlik davetleri bölümünden seçin." };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteWeddingEvent(fd: FormData) {
  const ctx = await assertCouple("guests", { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  await db.delete(s.weddingEvents).where(and(eq(s.weddingEvents.id, id), eq(s.weddingEvents.projectId, ctx.projectId)));
  refresh();
}

/**
 * Davet matrisini kaydeder: form "inv:<misafir>:<etkinlik>" onay kutuları ve sayfadaki
 * tüm çiftleri listeleyen "cells" alanı gönderir. Yanıtlar korunur; yalnızca davet bilgisi değişir.
 */
export async function saveEventInvites(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const cells = String(fd.get("cells") ?? "")
      .split(",")
      .filter(Boolean)
      .slice(0, 5000)
      .map((c) => c.split(":"));
    const uuid = z.string().uuid();
    if (cells.some((c) => c.length !== 2 || !uuid.safeParse(c[0]).success || !uuid.safeParse(c[1]).success)) return { error: "Geçersiz form." };
    const guestIds = [...new Set(cells.map((c) => c[0]))];
    const eventIds = [...new Set(cells.map((c) => c[1]))];
    if (!guestIds.length) return { ok: true };
    // Yalnızca bu projenin misafirleri ve etkinlikleri
    const [gs, es] = await Promise.all([
      db.select({ id: s.guests.id }).from(s.guests).where(and(inArray(s.guests.id, guestIds), eq(s.guests.projectId, ctx.projectId))),
      db.select({ id: s.weddingEvents.id }).from(s.weddingEvents).where(and(inArray(s.weddingEvents.id, eventIds), eq(s.weddingEvents.projectId, ctx.projectId))),
    ]);
    const okG = new Set(gs.map((g) => g.id));
    const okE = new Set(es.map((e) => e.id));
    const rows = cells
      .filter(([g, e]) => okG.has(g) && okE.has(e))
      .map(([guestId, eventId]) => ({ guestId, eventId, invited: fd.get(`inv:${guestId}:${eventId}`) === "on" }));
    await db.transaction(async (tx) => {
      for (const r of rows)
        await tx
          .insert(s.guestEventRsvps)
          .values(r)
          .onConflictDoUpdate({ target: [s.guestEventRsvps.guestId, s.guestEventRsvps.eventId], set: { invited: r.invited } });
    });
    refresh();
    return { ok: true, message: "Davetler kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Misafir deneyimi: masa, anı defteri, hediye ─────────────

const experienceSchema = z.object({
  showTableToGuests: z.literal("on").optional(),
  guestbookEnabled: z.literal("on").optional(),
  giftEnabled: z.literal("on").optional(),
  giftMessage: z.string().trim().max(600).optional(),
  giftIban: z.string().trim().max(40).optional(),
  giftAccountName: z.string().trim().max(120).optional(),
});

export async function saveGuestExperience(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    if (ctx.role !== "partner") return { error: "Hediye ve IBAN bilgilerini yalnızca eşler değiştirebilir." };
    const parsed = experienceSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const iban = d.giftIban ? compactIban(d.giftIban) : "";
    if (iban && !isValidTrIban(iban)) return { fieldErrors: { giftIban: "Geçerli bir TR IBAN girin (TR ile başlayan 26 karakter)." } };
    if (d.giftEnabled && iban && !d.giftAccountName) return { fieldErrors: { giftAccountName: "Hesap sahibinin adını yazın; misafirler doğru hesaba gönderdiğinden emin olsun." } };
    const res = await db
      .update(s.invitations)
      .set({
        showTableToGuests: !!d.showTableToGuests,
        guestbookEnabled: !!d.guestbookEnabled,
        giftEnabled: !!d.giftEnabled,
        giftMessage: d.giftMessage || null,
        giftIban: iban || null,
        giftAccountName: d.giftAccountName || null,
        updatedAt: new Date(),
      })
      .where(eq(s.invitations.projectId, ctx.projectId))
      .returning({ id: s.invitations.id });
    if (!res.length) return { error: "Önce düğün sitenizi oluşturun." };
    refresh();
    return { ok: true, message: "Kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

// ───────────── Anı defteri ─────────────

const gbSchema = z.object({
  slug: z.string().max(80),
  token: z.string().max(64),
  authorName: z.string().trim().min(2, "Adınızı yazın.").max(120),
  message: z.string().trim().min(2, "Bir mesaj yazın.").max(500, "Mesaj en fazla 500 karakter olabilir."),
});

/** Yalnızca kişiye özel bağlantısı olan misafir yazabilir; mesaj çift onaylayana kadar görünmez. */
export async function submitGuestbook(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = gbSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
  const d = parsed.data;
  const { ip } = await requestMeta();
  if (!(await rateLimit(`gb:${ip}`, 20, 3600)) || !(await rateLimit(`gb-t:${d.token}`, 5, 86400))) return { error: "Çok fazla mesaj gönderildi. Lütfen daha sonra tekrar deneyin." };
  const row = await loadGuestInvite(d.slug, d.token);
  if (!row || !row.invitation.guestbookEnabled) return { error: "Anı defteri şu an kapalı." };
  await db.insert(s.guestbookEntries).values({ invitationId: row.invitation.id, guestId: row.guest.id, authorName: d.authorName, message: d.message });
  revalidatePath("/panel/dugun-sitesi");
  return { ok: true, message: "Mesajınız çifte iletildi. Onaylandığında anı defterinde görünecek." };
}

export async function moderateGuestbook(fd: FormData) {
  const ctx = await assertCouple("guests", { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  const op = z.enum(["approved", "hidden", "delete"]).parse(fd.get("op"));
  const [inv] = await db.select({ id: s.invitations.id, slug: s.invitations.slug }).from(s.invitations).where(eq(s.invitations.projectId, ctx.projectId));
  if (!inv) return;
  const where = and(eq(s.guestbookEntries.id, id), eq(s.guestbookEntries.invitationId, inv.id));
  if (op === "delete") await db.delete(s.guestbookEntries).where(where);
  else await db.update(s.guestbookEntries).set({ status: op }).where(where);
  revalidatePath("/panel/dugun-sitesi");
  revalidatePath(`/dugun/${inv.slug}`);
}
