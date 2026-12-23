import "server-only";
import { cache } from "react";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { siteContent } from "@/db/schema";
import { DEFAULT_SUPPORT_SETTINGS, SUPPORT_MODELS, SUPPORT_SETTINGS_KEY, type SupportSettings } from "@/lib/support";

export async function readSupportSettings(): Promise<SupportSettings> {
  const [row] = await db.select({ value: siteContent.value }).from(siteContent).where(eq(siteContent.key, SUPPORT_SETTINGS_KEY)).limit(1);
  const v = { ...DEFAULT_SUPPORT_SETTINGS, ...((row?.value as Partial<SupportSettings> | undefined) ?? {}) };
  return SUPPORT_MODELS[v.model] ? v : { ...v, model: DEFAULT_SUPPORT_SETTINGS.model };
}
/** Sayfa düzenlerinde istek başına bir kez okunur. */
export const getSupportSettings = cache(readSupportSettings);
