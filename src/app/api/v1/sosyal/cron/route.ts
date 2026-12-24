import { createHmac } from "node:crypto";
import { safeEqual } from "@/lib/crypto";
import { env } from "@/lib/env";
import { runAccountingCron } from "@/server/accounting";
import { purgeOldMail } from "@/server/mailbox/purge";
import { runReminders } from "@/server/hatirlatma";
import { runDailyReport } from "@/server/otomatik/rapor";
import { runAutoInvites } from "@/server/auto-invite";
import { runSocialCron } from "@/server/social";
import { supportCron } from "@/server/support/chat";
import { remindSocialStock } from "@/server/social/stock";
import { purgeOldErrors } from "@/server/sistem/errors";

export const dynamic = "force-dynamic";

/**
 * Beş dakikalık zamanlayıcı: muhasebe (düzenli giderler, kesilmekte olan faturalar), sosyal medya sırası, sabah özeti ve e-posta çöp kutusu temizliği. Yalnızca Worker'ın kendi zamanlanmış görevi çağırır (cloudflare/worker.ts);
 * istek, DATA_ENCRYPTION_KEY ile imzalanmış dakikalık bir damga taşır, bu yüzden ayrıca gizli anahtar gerekmez.
 */
export async function POST(req: Request) {
  const at = req.headers.get("x-cron-at") ?? "";
  const sig = req.headers.get("x-cron-signature") ?? "";
  const expected = createHmac("sha256", env.DATA_ENCRYPTION_KEY).update(`sosyal-cron:${at}`).digest("hex");
  if (!/^\d{13}$/.test(at) || Math.abs(Date.now() - Number(at)) > 5 * 60_000 || !safeEqual(sig, expected)) return new Response("Bulunamadı", { status: 404 });
  await purgeOldMail().catch(() => console.error("[eposta] çöp kutusu temizlenemedi"));
  // Özetten önce: bugün düşen düzenli giderler özette görünsün
  await runAccountingCron().catch(() => console.error("[muhasebe] zamanlanmış işler tamamlanamadı"));
  await supportCron().catch(() => console.error("[destek] zamanlanmış görev çalışmadı"));
  await runDailyReport().catch((e) => console.error("[ozet] sabah özeti hazırlanamadı", e instanceof Error ? e.message : e));
  await runReminders().catch((e) => console.error("[hatirlatma] günlük hatırlatmalar gönderilemedi", e instanceof Error ? e.message : e));
  await purgeOldErrors().catch(() => console.error("[hata-kaydi] eski kayıtlar temizlenemedi"));
  const social = await runSocialCron();
  await remindSocialStock().catch(() => console.error("[sosyal] stok uyarısı gönderilemedi"));
  const invites = await runAutoInvites().catch(() => (console.error("[davet] sıra çalışmadı"), 0));
  return Response.json(invites ? { ...social, invites } : social, { headers: { "Cache-Control": "no-store" } });
}
