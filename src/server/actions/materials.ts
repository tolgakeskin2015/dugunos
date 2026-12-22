"use server";
import { revalidatePath } from "next/cache";
import { and, eq, gt, isNull, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { type ActionState, zodFieldErrors } from "@/lib/action";
import { audit } from "@/lib/audit";
import { todayISO } from "@/lib/dates";
import { getJobSheet } from "@/lib/job-sheets";
import { AuthzError, assertBusiness } from "@/server/authz";
import { markStep } from "@/server/photo-proofs";
import { professionOf } from "@/server/queries/profession";

const uuid = z.string().uuid();
function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  if (e instanceof Stop) return { error: e.message };
  throw e;
}
/** İşlemi geri alıp kullanıcıya nedenini gösterir */
class Stop extends Error {}

async function own(id: unknown) {
  const ctx = await assertBusiness(["owner", "manager", "staff"]);
  const p = uuid.safeParse(id);
  const [r] = p.success ? await db.select({ id: s.reservations.id, status: s.reservations.status, title: s.reservations.title }).from(s.reservations).where(and(eq(s.reservations.id, p.data), eq(s.reservations.businessId, ctx.businessId))) : [];
  const materials = getJobSheet((await professionOf(ctx.business)).key)?.materials;
  return { ctx, r: materials ? r : undefined, materials };
}

export async function planMaterial(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { ctx, r } = await own(fd.get("reservationId"));
    if (!r) return { error: "İş bulunamadı." };
    if (r.status === "cancelled") return { error: "İptal edilen işe malzeme ayrılamaz." };
    const p = z.object({ itemId: uuid, planned: z.coerce.number({ message: "Miktar girin." }).int("Tam sayı girin.").min(1, "En az 1 yazın.").max(1_000_000, "Miktar çok büyük.") }).safeParse({ itemId: fd.get("itemId"), planned: fd.get("planned") });
    if (!p.success) return { fieldErrors: zodFieldErrors(p.error) };
    const [item] = await db.select({ id: s.stockItems.id, name: s.stockItems.name }).from(s.stockItems).where(and(eq(s.stockItems.id, p.data.itemId), eq(s.stockItems.businessId, ctx.businessId)));
    if (!item) return { fieldErrors: { itemId: "Malzeme seçin." } };
    await db.transaction(async (tx) => {
      // Aynı kalem iki kez eklenirse satır çoğalmasın
      await tx.select({ id: s.reservations.id }).from(s.reservations).where(eq(s.reservations.id, r.id)).for("update");
      const done = await tx.update(s.reservationItems).set({ planned: p.data.planned }).where(and(eq(s.reservationItems.reservationId, r.id), eq(s.reservationItems.itemId, item.id), eq(s.reservationItems.loaded, 0))).returning({ id: s.reservationItems.id });
      if (!done.length) await tx.insert(s.reservationItems).values({ businessId: ctx.businessId, reservationId: r.id, itemId: item.id, planned: p.data.planned });
    });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: `${item.name} listeye eklendi.` };
  } catch (e) {
    return fail(e);
  }
}

export async function removeMaterial(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager", "staff"]);
  const id = uuid.safeParse(fd.get("id"));
  if (!id.success) return;
  await db.delete(s.reservationItems).where(and(eq(s.reservationItems.id, id.data), eq(s.reservationItems.businessId, ctx.businessId), eq(s.reservationItems.loaded, 0)));
  revalidatePath("/isletme", "layout");
}

/** Listedeki yüklenmemiş malzemeyi stoktan düşer. Bir kalem bile yetmezse hiçbiri düşmez. */
export async function loadMaterials(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { ctx, r, materials } = await own(fd.get("reservationId"));
    if (!r) return { error: "İş bulunamadı." };
    if (r.status === "cancelled") return { error: "İptal edilen iş için yükleme yapılamaz." };
    const n = await db.transaction(async (tx) => {
      const rows = await tx.select().from(s.reservationItems).where(and(eq(s.reservationItems.reservationId, r.id), eq(s.reservationItems.loaded, 0))).orderBy(s.reservationItems.itemId).for("update");
      if (!rows.length) throw new Stop("Yüklenecek malzeme yok.");
      for (const x of rows) {
        const [item] = await tx.update(s.stockItems).set({ quantity: sql`${s.stockItems.quantity} - ${x.planned}` }).where(and(eq(s.stockItems.id, x.itemId), sql`${s.stockItems.quantity} >= ${x.planned}`)).returning();
        if (!item) {
          const [i] = await tx.select().from(s.stockItems).where(eq(s.stockItems.id, x.itemId));
          throw new Stop(`${i.name}: depoda ${i.quantity} ${i.unit} var, listede ${x.planned} yazıyor. Miktarı düzeltip yeniden deneyin.`);
        }
        await tx.update(s.reservationItems).set({ loaded: x.planned, unitCost: item.unitCost, loadedAt: new Date(), closedAt: item.kind === "equipment" ? null : new Date() }).where(eq(s.reservationItems.id, x.id));
        await tx.insert(s.stockMovements).values({ businessId: ctx.businessId, itemId: x.itemId, direction: "out", quantity: -x.planned, unitCost: item.unitCost, reservationId: r.id, movedOn: todayISO(), note: "Araca yüklendi", recordedBy: ctx.viewer.id });
      }
      if (materials?.load) await markStep(tx, { reservationId: r.id, businessId: ctx.businessId }, materials.load, true);
      return rows.length;
    });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: `${n} kalem yüklendi ve stoktan düşüldü.` };
  } catch (e) {
    return fail(e);
  }
}

/** Dönen sağlam miktar stoğa girer; aradaki fark kırık veya eksik olarak kalır. */
export async function returnMaterials(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { ctx, r, materials } = await own(fd.get("reservationId"));
    if (!r) return { error: "İş bulunamadı." };
    const res = await db.transaction(async (tx): Promise<{ fieldErrors: Record<string, string> } | { n: number; lost: number }> => {
      const rows = await tx.select().from(s.reservationItems).where(and(eq(s.reservationItems.reservationId, r.id), gt(s.reservationItems.loaded, 0), isNull(s.reservationItems.closedAt))).orderBy(s.reservationItems.itemId).for("update");
      if (!rows.length) throw new Stop("Dönüşü beklenen malzeme yok.");
      const parsed = rows.map((x) => {
        const v = String(fd.get(`ret_${x.id}`) ?? "").trim();
        return { x, ok: /^\d{1,7}$/.test(v) && Number(v) <= x.loaded, back: Number(v), note: String(fd.get(`note_${x.id}`) ?? "").trim().slice(0, 200) || null };
      });
      const bad = parsed.filter((p) => !p.ok);
      if (bad.length) return { fieldErrors: Object.fromEntries(bad.map((p) => [`ret_${p.x.id}`, `0 ile ${p.x.loaded} arasında yazın.`])) };
      for (const { x, back, note } of parsed) {
        await tx.update(s.reservationItems).set({ returned: back, note, closedAt: new Date() }).where(eq(s.reservationItems.id, x.id));
        if (!back) continue;
        await tx.update(s.stockItems).set({ quantity: sql`${s.stockItems.quantity} + ${back}` }).where(eq(s.stockItems.id, x.itemId));
        await tx.insert(s.stockMovements).values({ businessId: ctx.businessId, itemId: x.itemId, direction: "return", quantity: back, unitCost: x.unitCost, reservationId: r.id, movedOn: todayISO(), note: back < x.loaded ? `${x.loaded - back} kırık veya eksik` : null, recordedBy: ctx.viewer.id });
      }
      if (materials?.back) await markStep(tx, { reservationId: r.id, businessId: ctx.businessId }, materials.back, true);
      return { n: rows.length, lost: parsed.reduce((a, p) => a + p.x.loaded - p.back, 0) };
    });
    if ("fieldErrors" in res) return { fieldErrors: res.fieldErrors };
    if (res.lost) await audit({ actorUserId: ctx.viewer.id, action: "materials.lost", entityType: "reservation", entityId: r.id, metadata: { lost: res.lost } });
    revalidatePath("/isletme", "layout");
    return { ok: true, message: "Dönüş kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}
