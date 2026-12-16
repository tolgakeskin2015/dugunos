"use server";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { GIFT_KINDS, GOLD_TYPES } from "@/lib/gifts";
import { parseTRYToKurus } from "@/lib/money";
import { AuthzError, assertCouple } from "@/server/authz";

const PATH = "/panel/hediye-defteri";
const MAX_RECORDS = 3000;

/** Defter mahremdir: yalnızca çiftin kendisi (partner) görür ve düzenler. */
async function assertPartner() {
  const ctx = await assertCouple(undefined, { edit: true });
  if (ctx.role !== "partner") throw new AuthzError("Hediye defterini yalnızca çift görebilir.");
  return ctx;
}

const schema = z
  .object({
    id: z.string().uuid().optional().or(z.literal("").transform(() => undefined)),
    giverName: z.string().trim().min(2, "Kimden olduğunu yazın.").max(160),
    kind: z.enum(Object.keys(GIFT_KINDS) as [string, ...string[]]),
    goldType: z.enum(Object.keys(GOLD_TYPES) as [string, ...string[]]).optional().or(z.literal("").transform(() => undefined)),
    quantity: z.coerce.number().int().min(1).max(500).optional().or(z.literal("").transform(() => undefined)),
    amount: z.string().trim().max(30).optional(),
    currency: z.enum(["TRY", "EUR", "USD", "GBP"]).default("TRY"),
    description: z.string().trim().max(300).optional(),
    guestId: z.string().uuid().optional().or(z.literal("").transform(() => undefined)),
    eventId: z.string().uuid().optional().or(z.literal("").transform(() => undefined)),
  })
  .superRefine((d, ctx) => {
    if (d.kind === "altin" && !d.goldType) ctx.addIssue({ code: "custom", path: ["goldType"], message: "Takı türünü seçin." });
    if (d.kind === "para" && !d.amount) ctx.addIssue({ code: "custom", path: ["amount"], message: "Tutarı yazın." });
    if ((d.kind === "hediye" || d.kind === "diger") && !d.description) ctx.addIssue({ code: "custom", path: ["description"], message: "Hediyeyi kısaca yazın." });
  });

export async function saveGift(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertPartner();
    const parsed = schema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const amount = d.kind === "para" && d.amount ? parseTRYToKurus(d.amount) : null;
    if (d.kind === "para" && (amount === null || amount <= 0)) return { fieldErrors: { amount: "Rakamla yazın (ör. 2.500)." } };
    // Misafir ve etkinlik bu projeye ait olmalı
    if (d.guestId) {
      const [g] = await db.select({ id: s.guests.id }).from(s.guests).where(and(eq(s.guests.id, d.guestId), eq(s.guests.projectId, ctx.projectId)));
      if (!g) return { error: "Misafir bulunamadı." };
    }
    if (d.eventId) {
      const [e] = await db.select({ id: s.weddingEvents.id }).from(s.weddingEvents).where(and(eq(s.weddingEvents.id, d.eventId), eq(s.weddingEvents.projectId, ctx.projectId)));
      if (!e) return { error: "Etkinlik bulunamadı." };
    }
    const values = {
      giverName: d.giverName,
      kind: d.kind,
      goldType: d.kind === "altin" ? (d.goldType ?? null) : null,
      quantity: d.kind === "altin" ? (d.quantity ?? 1) : null,
      amount,
      currency: d.kind === "para" ? d.currency : "TRY",
      description: d.description || null,
      guestId: d.guestId ?? null,
      eventId: d.eventId ?? null,
    };
    if (d.id) {
      const res = await db.update(s.giftRecords).set(values).where(and(eq(s.giftRecords.id, d.id), eq(s.giftRecords.projectId, ctx.projectId))).returning({ id: s.giftRecords.id });
      if (!res.length) return { error: "Kayıt bulunamadı." };
    } else {
      const n = await db.$count(s.giftRecords, eq(s.giftRecords.projectId, ctx.projectId));
      if (n >= MAX_RECORDS) return { error: "Defter kapasitesi doldu." };
      await db.insert(s.giftRecords).values({ projectId: ctx.projectId, createdBy: ctx.viewer.id, ...values });
    }
    revalidatePath(PATH);
    return { ok: true, message: d.id ? "Kayıt güncellendi." : "Deftere eklendi." };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}

export async function giftAction(fd: FormData) {
  const ctx = await assertPartner();
  const id = z.string().uuid().parse(fd.get("id"));
  const op = z.enum(["thanked", "unthanked", "delete"]).parse(fd.get("op"));
  const where = and(eq(s.giftRecords.id, id), eq(s.giftRecords.projectId, ctx.projectId));
  if (op === "delete") await db.delete(s.giftRecords).where(where);
  else await db.update(s.giftRecords).set({ thankedAt: op === "thanked" ? new Date() : null }).where(where);
  revalidatePath(PATH);
}
