import "server-only";
import { and, eq, inArray, lt } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { deleteStored } from "@/server/storage";

/** Yazışmaları ekleriyle birlikte kalıcı siler. */
export async function deleteThreads(ids: string[]) {
  if (!ids.length) return 0;
  const files = await db.select({ key: s.mailAttachments.storageKey }).from(s.mailAttachments).innerJoin(s.mailMessages, eq(s.mailMessages.id, s.mailAttachments.messageId)).where(inArray(s.mailMessages.threadId, ids));
  const gone = await db.delete(s.mailThreads).where(inArray(s.mailThreads.id, ids)).returning({ id: s.mailThreads.id });
  await Promise.all(files.map((f) => deleteStored(f.key).catch(() => undefined)));
  return gone.length;
}

/** Çöp kutusu ve istenmeyen klasöründe 30 günü dolan yazışmaları siler (zamanlanmış görev). */
export async function purgeOldMail(now = new Date()) {
  const old = await db.select({ id: s.mailThreads.id }).from(s.mailThreads).where(and(inArray(s.mailThreads.folder, ["trash", "spam"]), lt(s.mailThreads.removedAt, new Date(now.getTime() - 30 * 864e5)))).limit(20);
  return deleteThreads(old.map((x) => x.id));
}
