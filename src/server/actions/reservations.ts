"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import type { ActionState } from "@/lib/action";
import { RESERVATION_STATUSES } from "@/lib/reservation-flow";
import { AuthzError, assertAdmin, assertCouple } from "@/server/authz";
import { transitionReservation } from "@/server/reservations";

const schema = z.object({ id: z.string().uuid(), status: z.enum(RESERVATION_STATUSES), note: z.string().trim().max(1000).optional() });

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}

/** Çift: rezervasyonu iptal eder veya anlaşmazlık bildirir. Yalnızca eşler ya da düzenleme yetkili üyeler. */
export async function coupleReservationAction(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("reservations", { edit: true });
    const p = schema.safeParse(Object.fromEntries(fd));
    if (!p.success || (p.data.status !== "cancelled" && p.data.status !== "disputed")) return { error: "Geçersiz istek." };
    const r = await transitionReservation({ reservationId: p.data.id, actor: "couple", actorUserId: ctx.viewer.id, to: p.data.status, note: p.data.note, scope: { coupleId: ctx.coupleId } });
    if (!r.ok) return { error: r.error };
    revalidatePath("/panel", "layout");
    return { ok: true, message: p.data.status === "disputed" ? "Bildiriminiz DüğünOS ekibine iletildi." : "Rezervasyon iptal edildi; firma bilgilendirildi." };
  } catch (e) {
    return fail(e);
  }
}

/** Yönetici: anlaşmazlığı sonuçlandırır veya rezervasyonu iptal eder. */
export async function adminReservationAction(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.support.manage");
    const p = schema.safeParse(Object.fromEntries(fd));
    if (!p.success) return { error: "Geçersiz istek." };
    const r = await transitionReservation({ reservationId: p.data.id, actor: "admin", actorUserId: viewer.id, to: p.data.status, note: p.data.note, scope: {} });
    if (!r.ok) return { error: r.error };
    revalidatePath("/yonetim", "layout");
    return { ok: true, message: "Karar kaydedildi; taraflar bilgilendirildi." };
  } catch (e) {
    return fail(e);
  }
}
