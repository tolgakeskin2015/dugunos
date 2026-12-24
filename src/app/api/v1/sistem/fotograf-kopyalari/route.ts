import { and, asc, eq, isNull, like, ne } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { mediaAssets } from "@/db/schema";
import { MAX_VARIANT_BYTES, variantWidth } from "@/lib/media-variants";
import { PHOTO_WORKFLOW, verifyWorkflowToken } from "@/server/sistem/github-oidc";
import { storeVariant } from "@/server/storage";

export const dynamic = "force-dynamic";

/** Bir çalışmada işlenecek en çok fotoğraf; kalanlar sonraki çalışmaya kalır. */
const BATCH = 100;
const NOT_FOUND = () => new Response("Bulunamadı", { status: 404 });
const publicPhoto = and(eq(mediaAssets.accessLevel, "public"), like(mediaAssets.mimeType, "image/%"), ne(mediaAssets.purpose, "social"), isNull(mediaAssets.deletedAt));

/** Yalnızca main'deki fotograf-kopyalari.yml iş akışı (scripts/fotograf-kopyalari.mjs). */
async function allowed(req: Request) {
  const token = /^Bearer (\S+)$/.exec(req.headers.get("authorization") ?? "")?.[1];
  return Boolean(token && (await verifyWorkflowToken(token, PHOTO_WORKFLOW)));
}

/** Küçük kopyası hazır olmayan, herkese açık fotoğraflar (width: null = henüz işlenmedi). */
export async function GET(req: Request) {
  if (!(await allowed(req))) return NOT_FOUND();
  const rows = await db.select({ id: mediaAssets.id }).from(mediaAssets).where(and(publicPhoto, isNull(mediaAssets.width))).orderBy(asc(mediaAssets.createdAt)).limit(BATCH);
  return Response.json({ ids: rows.map((r) => r.id) }, { headers: { "Cache-Control": "no-store" } });
}

/** Tek kopyayı aslının yanına yazar (?id=&w=). */
export async function PUT(req: Request) {
  if (!(await allowed(req))) return NOT_FOUND();
  const q = new URL(req.url).searchParams;
  const id = z.uuid().safeParse(q.get("id"));
  const w = variantWidth(q);
  if (!id.success || !w || Number(req.headers.get("content-length") ?? 0) > MAX_VARIANT_BYTES) return new Response(null, { status: 400 });
  const [asset] = await db.select({ key: mediaAssets.storageKey }).from(mediaAssets).where(and(publicPhoto, eq(mediaAssets.id, id.data))).limit(1);
  if (!asset) return NOT_FOUND();
  const body = Buffer.from(await req.arrayBuffer());
  if (!body.length || body.length > MAX_VARIANT_BYTES) return new Response(null, { status: 400 });
  return new Response(null, { status: (await storeVariant(asset.key, w, body)) ? 204 : 400 });
}

const doneSchema = z.object({ id: z.uuid(), width: z.number().int().min(0).max(100_000), height: z.number().int().min(0).max(100_000) });

/** Fotoğrafın bütün kopyaları yazıldı: aslının boyutu kaydedilir ve kopyalar sunulmaya başlar. 0 = işlenemeyen dosya, aslı gösterilir. */
export async function POST(req: Request) {
  if (!(await allowed(req))) return NOT_FOUND();
  const d = doneSchema.safeParse(await req.json().catch(() => null));
  if (!d.success) return new Response(null, { status: 400 });
  await db.update(mediaAssets).set({ width: d.data.width, height: d.data.height }).where(and(publicPhoto, eq(mediaAssets.id, d.data.id)));
  return new Response(null, { status: 204 });
}
