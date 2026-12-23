import { rateLimit } from "@/lib/rate-limit";
import { requestMeta } from "@/lib/request";
import { recordVisit } from "@/server/otomatik/traffic";

/** Ziyaret sayacı: günlük toplamı bir artırır, ziyaretçi hakkında kayıt tutmaz. Yanıt her durumda aynıdır. */
export async function POST(req: Request) {
  const done = () => new Response(null, { status: 204 });
  // Başka sitelerden sayı şişirilmesin
  const site = req.headers.get("sec-fetch-site");
  if (site && site !== "same-origin") return done();
  const body = await req.text();
  if (body.length > 2000) return done();
  const { ip } = await requestMeta();
  if (!(await rateLimit(`ziyaret:${ip}`, 60, 3600))) return done();
  try {
    await recordVisit(JSON.parse(body));
  } catch (e) {
    if (!(e instanceof SyntaxError)) console.error("[ziyaret] sayılamadı", e instanceof Error ? e.message : e);
  }
  return done();
}
