"use server";
import { revalidatePath } from "next/cache";
import { and, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { randomToken } from "@/lib/crypto";
import { todayISO } from "@/lib/dates";
import { getJobSheet } from "@/lib/job-sheets";
import { parseTRYToKurus } from "@/lib/money";
import { KARATS } from "@/lib/order-options";
import { AuthzError, assertBusiness } from "@/server/authz";
import { professionOf } from "@/server/queries/profession";

/** Kuyumcunun elle girdiği güncel gram fiyatları. */
export async function saveGoldPrices(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const prices: Record<string, number> = {};
    for (const [i, k] of KARATS.entries()) {
      const raw = String(fd.get(`p${i}`) ?? "").trim();
      if (!raw) continue;
      const v = parseTRYToKurus(raw);
      if (!v || v > 100_000_000) return { fieldErrors: { [`p${i}`]: "Geçerli bir fiyat yazın (ör. 6.250)." } };
      prices[k] = v;
    }
    await db.update(s.businesses).set({ settings: sql`${s.businesses.settings} || ${JSON.stringify({ goldPrices: { prices, updatedOn: todayISO() } })}::jsonb` }).where(eq(s.businesses.id, ctx.businessId));
    await audit({ actorUserId: ctx.viewer.id, action: "gold_prices.save", entityType: "business", entityId: ctx.businessId, metadata: { count: Object.keys(prices).length } });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Gram fiyatları kaydedildi." };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}

/** create: bağlantı üretir. close | open: kapatır/açar. renew: eski bağlantıyı geçersiz kılar. */
export async function controlSheetLink(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager", "staff"]);
  const id = z.string().uuid().safeParse(fd.get("reservationId"));
  const op = z.enum(["create", "close", "open", "renew"]).safeParse(fd.get("op"));
  if (!id.success || !op.success || !getJobSheet((await professionOf(ctx.business)).key)?.share) return;
  if (op.data === "create") {
    const [r] = await db.select({ id: s.reservations.id }).from(s.reservations).where(and(eq(s.reservations.id, id.data), eq(s.reservations.businessId, ctx.businessId)));
    if (r) await db.insert(s.sheetLinks).values({ reservationId: r.id, businessId: ctx.businessId, token: randomToken(24) }).onConflictDoNothing();
  } else {
    await db
      .update(s.sheetLinks)
      .set(op.data === "renew" ? { token: randomToken(24), isActive: true } : { isActive: op.data === "open" })
      .where(and(eq(s.sheetLinks.reservationId, id.data), eq(s.sheetLinks.businessId, ctx.businessId)));
  }
  revalidatePath(`/isletme/rezervasyonlar/${id.data}`, "layout");
}
