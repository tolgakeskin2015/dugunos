/**
 * Cloudflare Worker giriş noktası: OpenNext'in ürettiği Next.js işleyicisinin önüne
 * oturumsuz ziyaretçiler için kenar önbelleği koyar (ayrıntı: ./edge-cache.ts).
 */
// .open-next/worker.js derlemede (opennextjs-cloudflare build) üretilir; tür tanımı yoktur.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import handler from "../.open-next/worker.js";
import { signedCronRequest, signedErrorRequest } from "./cron";
import { receiveEmail, type IncomingEmail } from "./email";
import { shrinkImage } from "./image-codec";
import { signedVariantRequest } from "./media-variants";
import { canonicalHostRedirect, warmPages, withDeadline, withEdgeCache, withMediaCache, type EdgeCache } from "./edge-cache";

type Ctx = { waitUntil(p: Promise<unknown>): void; passThroughOnException?(): void };
type NextHandler = { fetch(req: Request, env: unknown, ctx: Ctx): Promise<Response> };

/** Süre sınırına takılan sayfayı hata kayıtlarına ekler (src/app/api/v1/hata). */
async function reportTimeout(h: NextHandler, req: Request, env: unknown, ctx: Ctx): Promise<void> {
  const { DATA_ENCRYPTION_KEY: secret, APP_URL } = env as { DATA_ENCRYPTION_KEY?: string; APP_URL?: string };
  if (!secret) return;
  try {
    await h.fetch(await signedErrorRequest(APP_URL ?? "https://dugunos.com", secret, new URL(req.url).pathname), env, ctx);
  } catch {
    console.error("[hata-kaydi] süre aşımı kaydedilemedi");
  }
}

const worker = {
  async fetch(req: Request, env: unknown, ctx: Ctx): Promise<Response> {
    const redirect = canonicalHostRedirect(req);
    if (redirect) return redirect;
    const h = handler as NextHandler;
    // Takılan istek beyaz ekran bırakmasın: sayfalar için süre sınırı (ayrıntı: edge-cache.ts withDeadline).
    const next: NextHandler = { fetch: (r, e, c) => withDeadline(r, (rr) => h.fetch(rr, e, c), undefined, () => c.waitUntil(reportTimeout(h, r, e, c))) };
    const cache = (globalThis as unknown as { caches?: { default?: EdgeCache } }).caches?.default;
    if (!cache) return next.fetch(req, env, ctx);
    const media = await withMediaCache(req, ctx, cache, (r) => next.fetch(r, env, ctx), {
      shrink: shrinkImage,
      save: async (url, id, w, body) => {
        const secret = (env as { DATA_ENCRYPTION_KEY?: string }).DATA_ENCRYPTION_KEY;
        if (!secret) return;
        const saved = await next.fetch(await signedVariantRequest(url, id, w, body, secret), env, ctx);
        if (!saved.ok) console.error(`[kopya] kayıt ${saved.status}: ${id} w=${w}`);
      },
    });
    if (media) return media;
    return withEdgeCache(req, ctx, cache, (r) => next.fetch(r, env, ctx), Date.now(), (env as { CF_VERSION_METADATA?: { id?: string } }).CF_VERSION_METADATA?.id);
  },

  /** Zamanlanmış görev (wrangler.jsonc → triggers.crons): sık açılan sayfaları hazır tutar, Sosyal Medya Merkezi'nin paylaşım sırasını yürütür. */
  async scheduled(_event: unknown, env: { DATA_ENCRYPTION_KEY?: string; APP_URL?: string }, ctx: Ctx): Promise<void> {
    ctx.waitUntil(warmPages(env.APP_URL ?? "https://dugunos.com", (url) => fetch(url)));
    if (!env.DATA_ENCRYPTION_KEY) return;
    const req = await signedCronRequest(env.APP_URL ?? "https://dugunos.com", env.DATA_ENCRYPTION_KEY);
    const res = await (handler as NextHandler).fetch(req, env, ctx);
    const body = await res.text();
    if (!res.ok) console.error(`[sosyal-cron] ${res.status}`);
    else if (!/^\{"added":0,"planned":0,"published":0,"reminded":0\}$/.test(body)) console.log(`[sosyal-cron] ${body}`);
  },

  /** Kurumsal adrese gelen e-posta (Cloudflare Email Routing): yönetim panelindeki E-posta Merkezi'ne kaydedilir. */
  async email(message: IncomingEmail, env: { DATA_ENCRYPTION_KEY?: string; APP_URL?: string }, ctx: Ctx): Promise<void> {
    if (!env.DATA_ENCRYPTION_KEY) throw new Error("DATA_ENCRYPTION_KEY tanımlı değil");
    await receiveEmail(message, { origin: env.APP_URL ?? "https://dugunos.com", secret: env.DATA_ENCRYPTION_KEY, fetch: (r) => (handler as NextHandler).fetch(r, env, ctx) });
  },
};

export default worker;
