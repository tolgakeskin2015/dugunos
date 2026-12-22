import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siteContent } from "@/db/schema";
import { DEFAULT_MAIL_SETTINGS, MAIL_SETTINGS_KEY, type MailSettings } from "@/lib/mail-center";

export async function getMailSettings(): Promise<MailSettings> {
  const [row] = await db.select({ value: siteContent.value }).from(siteContent).where(eq(siteContent.key, MAIL_SETTINGS_KEY)).limit(1);
  return { ...DEFAULT_MAIL_SETTINGS, ...((row?.value as Partial<MailSettings> | undefined) ?? {}) };
}
