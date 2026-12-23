import { z } from "zod";
import { sealFor, verifyReportToken } from "@/server/sistem/github-oidc";
import { weeklyReport } from "@/server/sistem/report";

export const dynamic = "force-dynamic";

const schema = z.object({ publicKey: z.string().regex(/^[A-Za-z0-9+/=]{300,1200}$/) });

/** Haftalık bakım özeti. Yalnızca main'deki haftalik-rapor.yml iş akışı alabilir; cevap isteyenin anahtarıyla kapalıdır. */
export async function POST(req: Request) {
  const token = /^Bearer (\S+)$/.exec(req.headers.get("authorization") ?? "")?.[1];
  if (!token || !(await verifyReportToken(token))) return new Response("Bulunamadı", { status: 404 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new Response(null, { status: 400 });
  return Response.json(await sealFor(parsed.data.publicKey, await weeklyReport()), { headers: { "Cache-Control": "no-store" } });
}
