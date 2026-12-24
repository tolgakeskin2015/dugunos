import { z } from "zod";
import { db } from "@/db";
import { pushDevices } from "@/db/schema";
import { renewSession } from "@/lib/auth/session";
import { parseNativeApp } from "@/lib/native-app";
import { rateLimit } from "@/lib/rate-limit";
import { getViewer } from "@/server/authz";

export const dynamic = "force-dynamic";

const schema = z.object({ platform: z.enum(["android", "ios"]), version: z.string().max(20), token: z.string().min(20).max(4096).optional() });

/** Telefon uygulaması panel açılınca çağırır: oturumu uzatır ve izin verildiyse telefonu bildirim listesine yazar. */
export async function POST(req: Request) {
  if (!parseNativeApp(req.headers.get("user-agent")) || !req.headers.get("content-type")?.startsWith("application/json")) return new Response(null, { status: 400 });
  const viewer = await getViewer();
  if (!viewer) return new Response(null, { status: 401 });
  const p = schema.safeParse(await req.json().catch(() => null));
  if (!p.success) return new Response(null, { status: 400 });
  if (!(await rateLimit(`cihaz:${viewer.id}`, 60, 3600))) return new Response(null, { status: 429 });
  await renewSession(viewer.sessionId);
  if (p.data.token) {
    const row = { userId: viewer.id, sessionId: viewer.sessionId, platform: p.data.platform, appVersion: p.data.version, lastSeenAt: new Date() };
    // Aynı telefonda hesap değişirse bildirimler yeni hesaba geçer
    await db.insert(pushDevices).values({ token: p.data.token, ...row }).onConflictDoUpdate({ target: pushDevices.token, set: row });
  }
  return new Response(null, { status: 204 });
}
