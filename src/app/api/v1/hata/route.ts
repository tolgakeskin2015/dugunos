import { createHmac } from "node:crypto";
import { z } from "zod";
import { safeEqual } from "@/lib/crypto";
import { env } from "@/lib/env";
import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { recordError } from "@/server/sistem/errors";

export const dynamic = "force-dynamic";

const schema = z.object({ path: z.string().max(500), message: z.string().min(1).max(2000) });

/** Tarayıcıda oluşan hatalar ve Worker'ın süre sınırına takılan sayfaları (imzalı). */
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new Response(null, { status: 400 });
  const at = req.headers.get("x-hata-at") ?? "";
  const expected = createHmac("sha256", env.DATA_ENCRYPTION_KEY).update(`hata:${at}`).digest("hex");
  const internal = /^\d{13}$/.test(at) && Math.abs(Date.now() - Number(at)) < 5 * 60_000 && safeEqual(req.headers.get("x-hata-signature") ?? "", expected);
  if (!internal) {
    const { ip } = await requestMeta();
    if (!(await rateLimit(`hata:${ip}`, 20, 3600))) return new Response(null, { status: 429 });
  }
  await recordError(internal ? "timeout" : "client", parsed.data.path, parsed.data.message);
  return new Response(null, { status: 204 });
}
