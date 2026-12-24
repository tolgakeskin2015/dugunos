import { createHmac } from "node:crypto";
import { safeEqual } from "@/lib/crypto";
import { env } from "@/lib/env";
import { runCron } from "@/server/sistem/cron";

export const dynamic = "force-dynamic";

/**
 * Beş dakikalık zamanlayıcı; işlerin listesi src/server/sistem/cron.ts içindedir. Yalnızca Worker'ın kendi zamanlanmış görevi çağırır (cloudflare/worker.ts);
 * istek, DATA_ENCRYPTION_KEY ile imzalanmış dakikalık bir damga taşır, bu yüzden ayrıca gizli anahtar gerekmez.
 */
export async function POST(req: Request) {
  const at = req.headers.get("x-cron-at") ?? "";
  const sig = req.headers.get("x-cron-signature") ?? "";
  const expected = createHmac("sha256", env.DATA_ENCRYPTION_KEY).update(`sosyal-cron:${at}`).digest("hex");
  if (!/^\d{13}$/.test(at) || Math.abs(Date.now() - Number(at)) > 5 * 60_000 || !safeEqual(sig, expected)) return new Response("Bulunamadı", { status: 404 });
  const { results, failed } = await runCron();
  return Response.json({ ...(results.sosyal as object | undefined), ...(results.davet ? { invites: results.davet } : {}), ...(failed.length ? { failed: failed.map((f) => f.key) } : {}) }, { headers: { "Cache-Control": "no-store" } });
}
