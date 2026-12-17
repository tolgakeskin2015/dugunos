import "server-only";
import { db, type Tx } from "@/db";
import { auditLogs } from "@/db/schema";
import { requestMeta } from "@/lib/request";

export async function audit(
  entry: { actorUserId: string | null; action: string; entityType: string; entityId?: string | null; sensitive?: boolean; metadata?: Record<string, unknown> },
  tx?: Tx,
) {
  let ip: string | null = null;
  try {
    ip = (await requestMeta()).ip;
  } catch {
    ip = null; // istek bağlamı dışında (betikler)
  }
  await (tx ?? db).insert(auditLogs).values({
    actorUserId: entry.actorUserId,
    action: entry.action,
    entityType: entry.entityType,
    entityId: entry.entityId ?? null,
    sensitive: entry.sensitive ?? false,
    metadata: entry.metadata ?? {},
    ip,
  });
}
