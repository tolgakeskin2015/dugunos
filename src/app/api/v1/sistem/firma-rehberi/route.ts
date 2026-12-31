import { batchSchema, finishImport, importDirectory, releaseSchema } from "@/server/directory";
import { DIRECTORY_WORKFLOW, verifyWorkflowToken } from "@/server/sistem/github-oidc";

export const dynamic = "force-dynamic";

/** Firma rehberini yeniler. Yalnızca main'deki firma-rehberi.yml iş akışı çağırabilir; kalıcı şifre yoktur. */
export async function POST(req: Request) {
  const token = /^Bearer (\S+)$/.exec(req.headers.get("authorization") ?? "")?.[1];
  if (!token || !(await verifyWorkflowToken(token, DIRECTORY_WORKFLOW))) return new Response("Bulunamadı", { status: 404 });
  const body: unknown = await req.json().catch(() => null);
  const finish = releaseSchema.safeParse((body as { finish?: unknown } | null)?.finish);
  if (finish.success) return Response.json(await finishImport(finish.data));
  const parsed = batchSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: parsed.error.issues.slice(0, 5).map((i) => `${i.path.join(".")}: ${i.message}`) }, { status: 400 });
  return Response.json(await importDirectory(parsed.data));
}
