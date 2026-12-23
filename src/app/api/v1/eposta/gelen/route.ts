import { createHash, createHmac } from "node:crypto";
import { safeEqual } from "@/lib/crypto";
import { env } from "@/lib/env";
import { ingestMail } from "@/server/mailbox/ingest";
import { autoDraft } from "@/server/support/mail-draft";

export const dynamic = "force-dynamic";

/** Gelen e-posta. Yalnızca Worker'ın email işleyicisi çağırır (cloudflare/email.ts); içerik özeti de imzaya dahildir. */
export async function POST(req: Request) {
  const h = (k: string) => req.headers.get(k) ?? "";
  const at = h("x-mail-at");
  const notFound = () => new Response("Bulunamadı", { status: 404 });
  if (!/^\d{13}$/.test(at) || Math.abs(Date.now() - Number(at)) > 5 * 60_000 || !/^[0-9a-f]{64}$/.test(h("x-mail-signature"))) return notFound();
  const raw = Buffer.from(await req.arrayBuffer());
  const digest = createHash("sha256").update(raw).digest("hex");
  const expected = createHmac("sha256", env.DATA_ENCRYPTION_KEY).update(`eposta:${at}:${h("x-mail-from")}:${h("x-mail-to")}:${digest}`).digest("hex");
  if (!safeEqual(h("x-mail-signature"), expected)) return notFound();
  const r = await ingestMail(raw, { from: decodeURIComponent(h("x-mail-from")), to: decodeURIComponent(h("x-mail-to")) });
  // İleti kaydedildi; taslak hazırlanamazsa da teslim başarılı sayılır
  if (r.question) await autoDraft(r.threadId).catch(() => console.error("[destek] e-posta taslağı hazırlanamadı"));
  return Response.json(r, { headers: { "Cache-Control": "no-store" } });
}
