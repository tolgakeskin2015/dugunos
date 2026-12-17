import { z } from "zod";
import { db } from "@/db";
import { consentRecords } from "@/db/schema";
import { getViewer } from "@/server/authz";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";

const COOKIE_POLICY_VERSION = "2026-12-taslak";

/** Çerez tercihlerinin kanıtı olarak rıza kaydı tutar (oturum açıksa kullanıcıyla ilişkilendirilir). */
export async function POST(req: Request) {
  const { ip } = await requestMeta();
  if (!(await rateLimit(`cookie-consent:${ip}`, 30, 3600))) return new Response(null, { status: 429 });
  const parsed = z.object({ analytics: z.boolean(), marketing: z.boolean() }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new Response(null, { status: 400 });
  const viewer = await getViewer();
  await db.insert(consentRecords).values([
    { userId: viewer?.id ?? null, consentType: "cerez_analitik", version: COOKIE_POLICY_VERSION, granted: parsed.data.analytics, ip },
    { userId: viewer?.id ?? null, consentType: "cerez_pazarlama", version: COOKIE_POLICY_VERSION, granted: parsed.data.marketing, ip },
  ]);
  return new Response(null, { status: 204 });
}
