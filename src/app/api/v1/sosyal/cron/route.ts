import { createHmac } from "node:crypto";
import { safeEqual } from "@/lib/crypto";
import { env } from "@/lib/env";
import { purgeOldMail } from "@/server/mailbox/purge";
import { runDailyReport } from "@/server/otomatik/rapor";
import { runSocialCron } from "@/server/social";

export const dynamic = "force-dynamic";

/**
 * Beş dakikalık zamanlayıcı: sosyal medya sırası, sabah özeti ve e-posta çöp kutusu temizliği. Yalnızca Worker'ın kendi zamanlanmış görevi çağırır (cloudflare/worker.ts);
 * istek, DATA_ENCRYPTION_KEY ile imzalanmış dakikalık bir damga taşır, bu yüzden ayrıca gizli anahtar gerekmez.
 */
export async function POST(req: Request) {
  const at = req.headers.get("x-cron-at") ?? "";
  const sig = req.headers.get("x-cron-signature") ?? "";
  const expected = createHmac("sha256", env.DATA_ENCRYPTION_KEY).update(`sosyal-cron:${at}`).digest("hex");
  if (!/^\d{13}$/.test(at) || Math.abs(Date.now() - Number(at)) > 5 * 60_000 || !safeEqual(sig, expected)) return new Response("Bulunamadı", { status: 404 });
  await purgeOldMail().catch(() => console.error("[eposta] çöp kutusu temizlenemedi"));
  await runDailyReport().catch((e) => console.error("[ozet] sabah özeti hazırlanamadı", e instanceof Error ? e.message : e));
  return Response.json(await runSocialCron(), { headers: { "Cache-Control": "no-store" } });
}
