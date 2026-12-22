"use server";
import { revalidatePath } from "next/cache";
import { and, eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { randomToken } from "@/lib/crypto";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { SONG_FIELDS } from "@/lib/songs";
import { assertBusiness } from "@/server/authz";
import { notify } from "@/server/notify";
import { markStep } from "@/server/photo-proofs";
import { professionOf } from "@/server/queries/profession";
import { songListOf, songsByToken } from "@/server/songs";

/** open: bağlantı üretir. lock | unlock: çiftin değişikliğini kapatır/açar. renew: eski bağlantıyı geçersiz kılar. */
export async function controlSongs(fd: FormData) {
  const ctx = await assertBusiness(["owner", "manager", "staff"]);
  const id = z.string().uuid().safeParse(fd.get("reservationId"));
  const op = z.enum(["open", "lock", "unlock", "renew"]).safeParse(fd.get("op"));
  if (!id.success || !op.success || (await professionOf(ctx.business)).key !== "muzik") return;
  if (op.data === "open") {
    const [r] = await db.select({ id: s.reservations.id }).from(s.reservations).where(and(eq(s.reservations.id, id.data), eq(s.reservations.businessId, ctx.businessId)));
    if (r) await db.insert(s.songLists).values({ reservationId: r.id, businessId: ctx.businessId, token: randomToken(24) }).onConflictDoNothing();
  } else if (await songListOf(ctx.businessId, id.data)) {
    await db.update(s.songLists).set(op.data === "renew" ? { token: randomToken(24) } : { isLocked: op.data === "lock" }).where(eq(s.songLists.reservationId, id.data));
  }
  revalidatePath(`/isletme/rezervasyonlar/${id.data}`, "layout");
}

/** Çiftin bağlantısı: oturum gerekmez. Firma kapatana kadar yeniden gönderilebilir. */
export async function submitSongs(_: ActionState, fd: FormData): Promise<ActionState> {
  const { ip } = await requestMeta();
  if (!(await rateLimit(`songs:${ip}`, 60, 3600))) return { error: "Çok fazla işlem yapıldı. Biraz sonra yeniden deneyin." };
  const v = await songsByToken(String(fd.get("token") ?? ""));
  if (!v) return { error: "Bu bağlantı artık açık değil. Müzik ekibinizden yeni bağlantı isteyin." };
  const data: Record<string, string> = {};
  for (const f of SONG_FIELDS) {
    const t = String(fd.get(f.key) ?? "").replace(/\r\n/g, "\n").trim();
    const max = f.long ? 3000 : 300;
    if (t.length > max) return { fieldErrors: { [f.key]: `En fazla ${max} karakter yazabilirsiniz.` } };
    if (t) data[f.key] = t;
  }
  if (!Object.keys(data).length) return { error: "En az bir şarkı yazın." };
  const saved = await db.transaction(async (tx) => {
    const [row] = await tx.update(s.songLists).set({ data, submittedAt: new Date() }).where(and(eq(s.songLists.reservationId, v.list.reservationId), eq(s.songLists.isLocked, false))).returning({ id: s.songLists.reservationId });
    if (row) await markStep(tx, v.list, "sarki", true);
    return !!row;
  });
  if (!saved) return { error: "Liste kesinleşti, artık değiştirilemez. Değişiklik için müzik ekibinize yazın." };
  // Çift arka arkaya düzeltme yaparken firmaya her seferinde bildirim gitmesin
  if (await rateLimit(`songs-n:${v.list.reservationId}`, 1, 900)) {
    const ms = await db.select({ userId: s.businessMembers.userId }).from(s.businessMembers).where(and(eq(s.businessMembers.businessId, v.list.businessId), inArray(s.businessMembers.role, ["owner", "manager"])));
    for (const m of ms) await notify(m.userId, { type: "song_list", title: `Şarkı listesi ${v.list.submittedAt ? "güncellendi" : "geldi"}: ${v.title}`, link: `/isletme/rezervasyonlar/${v.list.reservationId}/sarki` }).catch(() => undefined);
  }
  revalidatePath(`/sarki/${v.list.token}`);
  return { ok: true, message: "Listeniz müzik ekibinize iletildi." };
}
