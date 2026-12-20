import { and, desc, eq, type SQL } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card } from "@/components/ui/card";
import { formatDate, formatTime } from "@/lib/dates";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "Sistem ve Denetim Kayıtları" };

export default async function AuditAdmin({ searchParams }: { searchParams: Promise<{ hassas?: string; tur?: string }> }) {
  await requireAdmin("admin.audit.view");
  const { hassas, tur } = await searchParams;
  const where: SQL[] = [];
  if (hassas) where.push(eq(s.auditLogs.sensitive, true));
  if (tur) where.push(eq(s.auditLogs.entityType, tur));
  const logs = await db
    .select({ l: s.auditLogs, email: s.users.email })
    .from(s.auditLogs)
    .leftJoin(s.users, eq(s.users.id, s.auditLogs.actorUserId))
    .where(where.length ? and(...where) : undefined)
    .orderBy(desc(s.auditLogs.createdAt))
    .limit(300);
  return (
    <div className="mx-auto max-w-[1300px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Sistem ve Denetim Kayıtları</h1>
      <div className="flex gap-2 text-sm">
        <a href="?" className={`rounded-full px-3 py-1.5 font-semibold ${!hassas ? "brand-gradient text-white" : "bg-white ring-1 ring-line"}`}>Tümü</a>
        <a href="?hassas=1" className={`rounded-full px-3 py-1.5 font-semibold ${hassas ? "brand-gradient text-white" : "bg-white ring-1 ring-line"}`}>Hassas veri erişimleri</a>
      </div>
      <Card className="overflow-x-auto p-5">
        <table className="w-full min-w-[900px] text-sm">
          <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Zaman</th><th className="font-medium">Kişi</th><th className="font-medium">İşlem</th><th className="font-medium">Kayıt</th><th className="font-medium">IP</th><th className="font-medium">Ayrıntı</th></tr></thead>
          <tbody>
            {logs.map(({ l, email }) => (
              <tr key={l.id} className={`border-b border-line/60 ${l.sensitive ? "bg-amber-50/50" : ""}`}>
                <td className="py-2 whitespace-nowrap">{formatDate(l.createdAt, { day: "2-digit", month: "2-digit", year: "numeric" })} {formatTime(l.createdAt)}</td>
                <td>{email ?? "sistem"}</td>
                <td><code className="text-xs">{l.action}</code></td>
                <td><a href={`?tur=${l.entityType}`} className="text-brand">{l.entityType}</a> <span className="text-xs text-muted">{l.entityId?.slice(0, 8)}</span></td>
                <td className="text-xs">{l.ip ?? "—"}</td>
                <td className="max-w-72 truncate text-xs text-muted">{Object.keys(l.metadata).length ? JSON.stringify(l.metadata) : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <p className="text-xs text-muted">Kayıtlar değiştirilemez; yalnızca görüntülenebilir. Saklama süresi KVKK saklama politikasına göre belirlenir.</p>
    </div>
  );
}
