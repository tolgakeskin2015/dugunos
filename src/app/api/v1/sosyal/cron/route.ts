import { createHmac } from "node:crypto";
import { safeEqual } from "@/lib/crypto";
import { env } from "@/lib/env";
import { runSocialCron } from "@/server/social";

export const dynamic = "force-dynamic";

/**
 * Sosyal medya zamanlayıcısı. Yalnızca Worker'ın kendi zamanlanmış görevi çağırır (cloudflare/worker.ts);
 * istek, DATA_ENCRYPTION_KEY ile imzalanmış dakikalık bir damga taşır, bu yüzden ayrıca gizli anahtar gerekmez.
 */
export async function POST(req: Request) {
  const at = req.headers.get("x-cron-at") ?? "";
  const sig = req.headers.get("x-cron-signature") ?? "";
  const expected = createHmac("sha256", env.DATA_ENCRYPTION_KEY).update(`sosyal-cron:${at}`).digest("hex");
  if (!/^\d{13}$/.test(at) || Math.abs(Date.now() - Number(at)) > 5 * 60_000 || !safeEqual(sig, expected)) return new Response("Bulunamadı", { status: 404 });
  return Response.json(await runSocialCron(), { headers: { "Cache-Control": "no-store" } });
}
