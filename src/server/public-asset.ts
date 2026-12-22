import "server-only";

type CfContext = { env: { ASSETS?: { fetch: (r: Request) => Promise<Response> } } };
const cfContextSymbol = Symbol.for("__cloudflare-context__");

/**
 * public/ altındaki bir dosyayı sunucuda okur. Cloudflare Workers'ta ASSETS bağlamasından,
 * Node.js'te diskten okunur (Worker kendi alan adına istek atamaz).
 */
export async function readPublicAsset(path: string): Promise<ArrayBuffer> {
  const cf = (globalThis as Record<symbol, CfContext | undefined>)[cfContextSymbol];
  if (cf?.env.ASSETS) {
    const res = await cf.env.ASSETS.fetch(new Request(`https://assets.local${path}`));
    if (!res.ok) throw new Error(`Varlık bulunamadı: ${path}`);
    return res.arrayBuffer();
  }
  const { readFile } = await import("node:fs/promises");
  const buf = await readFile(`${process.cwd()}/public${path}`);
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
}
