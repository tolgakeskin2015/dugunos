/**
 * Cloudflare Worker giriş noktası: OpenNext'in ürettiği Next.js işleyicisinin önüne
 * oturumsuz ziyaretçiler için kenar önbelleği koyar (ayrıntı: ./edge-cache.ts).
 */
// .open-next/worker.js derlemede (opennextjs-cloudflare build) üretilir; tür tanımı yoktur.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import handler from "../.open-next/worker.js";
import { canonicalHostRedirect, withDeadline, withEdgeCache, withMediaCache, type EdgeCache } from "./edge-cache";

type Ctx = { waitUntil(p: Promise<unknown>): void; passThroughOnException?(): void };
type NextHandler = { fetch(req: Request, env: unknown, ctx: Ctx): Promise<Response> };

const worker = {
  async fetch(req: Request, env: unknown, ctx: Ctx): Promise<Response> {
    const redirect = canonicalHostRedirect(req);
    if (redirect) return redirect;
    const h = handler as NextHandler;
    // Takılan istek beyaz ekran bırakmasın: sayfalar için süre sınırı (ayrıntı: edge-cache.ts withDeadline).
    const next: NextHandler = { fetch: (r, e, c) => withDeadline(r, (rr) => h.fetch(rr, e, c)) };
    const cache = (globalThis as unknown as { caches?: { default?: EdgeCache } }).caches?.default;
    if (!cache) return next.fetch(req, env, ctx);
    const media = await withMediaCache(req, ctx, cache, (r) => next.fetch(r, env, ctx));
    if (media) return media;
    return withEdgeCache(req, ctx, cache, (r) => next.fetch(r, env, ctx));
  },
};

export default worker;
