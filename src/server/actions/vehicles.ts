"use server";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { VEHICLE_DATES } from "@/lib/vehicle";
import { AuthzError, assertBusiness } from "@/server/authz";

export async function saveVehicleDates(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertBusiness(["owner", "manager"]);
    const id = z.string().uuid().safeParse(fd.get("id"));
    const details: Record<string, string> = {};
    for (const d of VEHICLE_DATES) {
      const v = String(fd.get(d.key) ?? "");
      if (!v) continue;
      if (!/^20\d{2}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(v))) return { fieldErrors: { [d.key]: "Tarih seçin." } };
      details[d.key] = v;
    }
    const done = id.success ? await db.update(s.bookableResources).set({ details }).where(and(eq(s.bookableResources.id, id.data), eq(s.bookableResources.businessId, ctx.businessId), eq(s.bookableResources.kind, "vehicle"))).returning({ id: s.bookableResources.id }) : [];
    if (!done.length) return { error: "Araç bulunamadı." };
    revalidatePath("/isletme/isler");
    revalidatePath("/isletme/bugun");
    return { ok: true, message: "Tarihler kaydedildi." };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}
