import { sql } from "drizzle-orm";
import { db } from "@/db";

export const dynamic = "force-dynamic";

/** Hata nesnesinden yalnızca tanı bilgisi çıkarır (bağlantı adresi veya parola içermez). */
function describe(e: unknown, depth = 0): Record<string, unknown> {
  if (!(e instanceof Error) || depth > 3) return { value: String(e).slice(0, 200) };
  const any = e as Error & { code?: unknown; errno?: unknown; severity?: unknown; cause?: unknown };
  const out: Record<string, unknown> = {
    name: e.name,
    message: e.message.replace(/postgres(ql)?:\/\/[^\s"']+/gi, "[url]").slice(0, 300),
  };
  if (any.code !== undefined) out.code = any.code;
  if (any.errno !== undefined) out.errno = any.errno;
  if (any.severity !== undefined) out.severity = any.severity;
  if (any.cause !== undefined) out.cause = describe(any.cause, depth + 1);
  return out;
}

/** Çalışma kontrolü (izleme servisleri için). Ayrıntı veya sürüm bilgisi döndürmez; hata ayrıntısı yalnızca sunucu günlüğüne yazılır. */
export async function GET() {
  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    console.error("[health] veritabanı kontrolü başarısız", JSON.stringify(describe(e)));
    return Response.json({ ok: false }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
