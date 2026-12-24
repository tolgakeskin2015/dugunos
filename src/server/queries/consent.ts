import "server-only";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { consentRecords } from "@/db/schema";

/** Kişinin kampanya iletisi iznindeki son kararı; hiç sorulmadıysa izin yok sayılır. */
export async function marketingConsent(userId: string) {
  const [c] = await db
    .select({ granted: consentRecords.granted })
    .from(consentRecords)
    .where(and(eq(consentRecords.userId, userId), eq(consentRecords.consentType, "ticari_ileti")))
    .orderBy(desc(consentRecords.createdAt))
    .limit(1);
  return c?.granted ?? false;
}
