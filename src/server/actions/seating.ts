"use server";
import { revalidatePath } from "next/cache";
import { and, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { zodFieldErrors } from "@/lib/action";
import { TABLE_SHAPES, autoArrange, nextTableName } from "@/lib/seating";
import { AuthzError, assertCouple } from "@/server/authz";
import { loadSeatingData } from "@/server/queries/seating";

function fail(e: unknown): ActionState {
  if (e instanceof AuthzError) return { error: e.message };
  throw e;
}
const refresh = () => {
  revalidatePath("/panel/salon-tasarimi");
  revalidatePath("/panel/misafirler");
};
const MAX_TABLES = 150;

const tableSchema = z.object({
  name: z.string().trim().max(40).optional(),
  shape: z.enum(Object.keys(TABLE_SHAPES) as [keyof typeof TABLE_SHAPES, ...(keyof typeof TABLE_SHAPES)[]]).default("round"),
  capacity: z.coerce.number().int().min(1, "En az 1 kişi.").max(60, "En fazla 60 kişi."),
  count: z.coerce.number().int().min(1).max(50, "Tek seferde en fazla 50 masa.").default(1),
});

/** Bir veya birden çok masa ekler ("Masa 1", "Masa 2"… otomatik adlandırılır). */
export async function addTables(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const parsed = tableSchema.safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const existing = await db.select({ name: s.seatingTables.name, sortOrder: s.seatingTables.sortOrder }).from(s.seatingTables).where(eq(s.seatingTables.projectId, ctx.projectId));
    if (existing.length + d.count > MAX_TABLES) return { error: `Bir planda en fazla ${MAX_TABLES} masa olabilir.` };
    const names = existing.map((e) => e.name);
    let order = existing.reduce((m, e) => Math.max(m, e.sortOrder), 0);
    const rows = [];
    for (let i = 0; i < d.count; i++) {
      const name = d.count === 1 && d.name ? d.name : nextTableName(names);
      if (names.some((n) => n.toLocaleLowerCase("tr") === name.toLocaleLowerCase("tr"))) return { fieldErrors: { name: "Bu adda bir masa zaten var." } };
      names.push(name);
      rows.push({ projectId: ctx.projectId, name, shape: d.shape, capacity: d.capacity, sortOrder: d.shape === "head" ? -1 : ++order });
    }
    await db.insert(s.seatingTables).values(rows);
    refresh();
    return { ok: true, message: d.count === 1 ? "Masa eklendi." : `${d.count} masa eklendi.` };
  } catch (e) {
    return fail(e);
  }
}

export async function updateTable(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const parsed = z
      .object({ id: z.string().uuid(), name: z.string().trim().min(1, "Ad girin.").max(40), capacity: z.coerce.number().int().min(1).max(60) })
      .safeParse(Object.fromEntries(fd));
    if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
    const d = parsed.data;
    const clash = await db
      .select({ id: s.seatingTables.id })
      .from(s.seatingTables)
      .where(and(eq(s.seatingTables.projectId, ctx.projectId), sql`lower(${s.seatingTables.name}) = lower(${d.name})`, sql`${s.seatingTables.id} <> ${d.id}`));
    if (clash.length) return { fieldErrors: { name: "Bu adda bir masa zaten var." } };
    await db.update(s.seatingTables).set({ name: d.name, capacity: d.capacity }).where(and(eq(s.seatingTables.id, d.id), eq(s.seatingTables.projectId, ctx.projectId)));
    await db.update(s.guests).set({ tableLabel: d.name.slice(0, 32) }).where(and(eq(s.guests.seatingTableId, d.id), eq(s.guests.projectId, ctx.projectId)));
    refresh();
    return { ok: true, message: "Kaydedildi." };
  } catch (e) {
    return fail(e);
  }
}

export async function deleteTable(fd: FormData) {
  const ctx = await assertCouple("guests", { edit: true });
  const id = z.string().uuid().parse(fd.get("id"));
  await db.transaction(async (tx) => {
    await tx.update(s.guests).set({ seatingTableId: null, tableLabel: null }).where(and(eq(s.guests.seatingTableId, id), eq(s.guests.projectId, ctx.projectId)));
    await tx.delete(s.seatingTables).where(and(eq(s.seatingTables.id, id), eq(s.seatingTables.projectId, ctx.projectId)));
  });
  refresh();
}

/**
 * Misafiri masaya yerleştirir (tableId boşsa masadan kaldırır). Sürükle-bırak ve seçim kutusu
 * aynı eylemi kullanır. Masa ve misafir aynı projeye ait olmalıdır.
 */
export async function assignGuestToTable(guestId: string, tableId: string | null): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const gid = z.string().uuid().parse(guestId);
    const tid = tableId ? z.string().uuid().parse(tableId) : null;
    let label: string | null = null;
    if (tid) {
      const [t] = await db.select({ name: s.seatingTables.name }).from(s.seatingTables).where(and(eq(s.seatingTables.id, tid), eq(s.seatingTables.projectId, ctx.projectId)));
      if (!t) return { error: "Masa bulunamadı." };
      label = t.name.slice(0, 32);
    }
    const res = await db
      .update(s.guests)
      .set({ seatingTableId: tid, tableLabel: label })
      .where(and(eq(s.guests.id, gid), eq(s.guests.projectId, ctx.projectId)))
      .returning({ id: s.guests.id });
    if (!res.length) return { error: "Misafir bulunamadı." };
    refresh();
    return { ok: true };
  } catch (e) {
    return fail(e);
  }
}

export async function assignGuestForm(fd: FormData) {
  const r = await assignGuestToTable(String(fd.get("guestId") ?? ""), (fd.get("tableId") as string) || null);
  if (r?.error) throw new Error(r.error);
}

/** Yerleşmemiş misafirleri taraf ve gruplarına göre boş masalara dağıtır. */
export async function autoArrangeSeating(): Promise<ActionState> {
  try {
    const ctx = await assertCouple("guests", { edit: true });
    const { tables, guests } = await loadSeatingData(ctx.projectId);
    const plan = autoArrange(tables, guests);
    if (!plan.size) return { error: "Yerleştirilecek misafir yok ya da masalarda boş yer kalmadı." };
    const names = new Map(tables.map((t) => [t.id, t.name]));
    await db.transaction(async (tx) => {
      const byTable = new Map<string, string[]>();
      for (const [g, t] of plan) byTable.set(t, [...(byTable.get(t) ?? []), g]);
      for (const [t, ids] of byTable)
        await tx
          .update(s.guests)
          .set({ seatingTableId: t, tableLabel: names.get(t)!.slice(0, 32) })
          .where(and(inArray(s.guests.id, ids), eq(s.guests.projectId, ctx.projectId)));
    });
    refresh();
    const left = guests.filter((g) => !g.seatingTableId && g.rsvpStatus !== "no").length - plan.size;
    return { ok: true, message: `${plan.size} misafir yerleştirildi.${left > 0 ? ` ${left} misafir için yer kalmadı; masa ekleyin.` : ""}` };
  } catch (e) {
    return fail(e);
  }
}

/** Tüm yerleşimi sıfırlar (masalar kalır). */
export async function clearSeating(fd: FormData) {
  const ctx = await assertCouple("guests", { edit: true });
  if (fd.get("confirm") !== "1") return;
  await db.update(s.guests).set({ seatingTableId: null, tableLabel: null }).where(eq(s.guests.projectId, ctx.projectId));
  refresh();
}
