import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { AUTO_INVITE_KEY, parseAutoInviteSettings } from "@/lib/auto-invite";

export async function getAutoInviteSettings() {
  const [row] = await db.select({ v: s.siteContent.value }).from(s.siteContent).where(eq(s.siteContent.key, AUTO_INVITE_KEY)).limit(1);
  return parseAutoInviteSettings(row?.v);
}
