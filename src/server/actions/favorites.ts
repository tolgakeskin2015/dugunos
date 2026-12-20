"use server";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { AuthzError, getViewer } from "@/server/authz";

/** Çiftin işletmeyi favorilere eklemesi / çıkarması. shared=true ise eşiyle ortak listeye düşer. */
export async function toggleFavorite(fd: FormData) {
  const viewer = await getViewer();
  if (!viewer || viewer.accountType !== "couple") throw new AuthzError("Favoriler için çift hesabıyla giriş yapın.");
  const businessId = z.string().uuid().parse(fd.get("businessId"));
  const [b] = await db.select({ id: s.businesses.id }).from(s.businesses).where(and(eq(s.businesses.id, businessId), eq(s.businesses.status, "approved")));
  if (!b) throw new AuthzError("İşletme bulunamadı.");
  const where = and(eq(s.favorites.userId, viewer.id), eq(s.favorites.targetType, "business"), eq(s.favorites.targetId, businessId));
  const [existing] = await db.select().from(s.favorites).where(where);
  if (existing) await db.delete(s.favorites).where(eq(s.favorites.id, existing.id));
  else await db.insert(s.favorites).values({ userId: viewer.id, targetType: "business", targetId: businessId, isShared: true }).onConflictDoNothing();
  revalidatePath("/", "layout");
}

export async function setFavoriteShared(fd: FormData) {
  const viewer = await getViewer();
  if (!viewer) throw new AuthzError("Oturum açın.");
  const id = z.string().uuid().parse(fd.get("id"));
  await db.update(s.favorites).set({ isShared: fd.get("shared") === "true" }).where(and(eq(s.favorites.id, id), eq(s.favorites.userId, viewer.id)));
  revalidatePath("/panel", "layout");
}
