import Link from "next/link";
import { and, count, desc, eq, ilike, inArray, or, type SQL } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Pager, likeOf, pageOf } from "@/components/ui/pager";
import { AUDIT_ENTITIES, actionsMatching, auditLabel, entityLabel } from "@/lib/audit-labels";
import { formatDate, formatTime } from "@/lib/dates";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "Sistem ve Denetim Kayıtları" };

const SIZE = 100;

export default async function AuditAdmin({ searchParams }: { searchParams: Promise<{ hassas?: string; tur?: string; q?: string; sayfa?: string }> }) {
  await requireAdmin("admin.audit.view");
  const { hassas, tur, q, sayfa } = await searchParams;
  const page = pageOf(sayfa);
  const where: SQL[] = [];
  if (hassas) where.push(eq(s.auditLogs.sensitive, true));
  if (tur) where.push(eq(s.auditLogs.entityType, tur));
  if (q?.trim()) {
    const named = actionsMatching(q.trim());
    where.push(or(ilike(s.users.email, likeOf(q)), ilike(s.auditLogs.action, likeOf(q)), ...(named.length ? [inArray(s.auditLogs.action, named)] : []), ...(/^[0-9a-f-]{8,36}$/i.test(q.trim()) ? [ilike(s.auditLogs.entityId, `${q.trim()}%`)] : []))!);
  }
  const cond = where.length ? and(...where) : undefined;
  const [{ n: total }] = await db.select({ n: count() }).from(s.auditLogs).leftJoin(s.users, eq(s.users.id, s.auditLogs.actorUserId)).where(cond);
  const logs = await db
    .select({ l: s.auditLogs, email: s.users.email })
    .from(s.auditLogs)
    .leftJoin(s.users, eq(s.users.id, s.auditLogs.actorUserId))
    .where(cond)
    .orderBy(desc(s.auditLogs.createdAt), desc(s.auditLogs.id))
    .limit(SIZE)
    .offset((page - 1) * SIZE);
  return (
    <div className="mx-auto max-w-[1300px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Sistem ve Denetim Kayıtları</h1>
      <div className="flex gap-2 text-sm">
        <a href="?" className={`rounded-full px-3 py-1.5 font-semibold ${!hassas ? "brand-gradient text-white" : "bg-white ring-1 ring-line"}`}>Tümü</a>
        <a href="?hassas=1" className={`rounded-full px-3 py-1.5 font-semibold ${hassas ? "brand-gradient text-white" : "bg-white ring-1 ring-line"}`}>Hassas veri erişimleri</a>
      </div>
      <form className="flex flex-wrap gap-2">
        {hassas && <input type="hidden" name="hassas" value="1" />}
        <input name="q" defaultValue={q} placeholder="E-posta, işlem adı veya kayıt no" aria-label="Kayıtlarda ara" className="h-10 w-72 rounded-full border border-line bg-white px-4 text-sm" />
        <select name="tur" aria-label="Kayıt türü" defaultValue={tur ?? ""} className="h-10 rounded-full border border-line bg-white px-4 text-sm">
          <option value="">Tüm kayıtlar</option>
          {AUDIT_ENTITIES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
        <button className="h-10 rounded-full bg-plum px-5 text-sm font-semibold text-white">Ara</button>
      </form>
      {logs.length === 0 && <Card><EmptyState icon="Activity" title="Kayıt bulunamadı" /></Card>}
      {logs.length > 0 && <Card className="overflow-x-auto p-5">
        <table className="card-table w-full min-w-[900px] text-sm">
          <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Zaman</th><th className="font-medium">Kişi</th><th className="font-medium">İşlem</th><th className="font-medium">Kayıt</th><th className="font-medium">IP</th><th className="font-medium">Ayrıntı</th></tr></thead>
          <tbody>
            {logs.map(({ l, email }) => (
              <tr key={l.id} className={`border-b border-line/60 ${l.sensitive ? "bg-amber-50/50" : ""}`}>
                <td className="py-2 whitespace-nowrap">{formatDate(l.createdAt, { day: "2-digit", month: "2-digit", year: "numeric" })} {formatTime(l.createdAt)}</td>
                <td data-label="Kişi">{email ?? "sistem"}</td>
                <td data-label="İşlem"><span title={l.action}>{auditLabel(l.action)}</span></td>
                <td data-label="Kayıt"><Link href={`?tur=${l.entityType}`} className="text-brand">{entityLabel(l.entityType)}</Link> <span className="text-xs text-muted">{l.entityId?.slice(0, 8)}</span></td>
                <td data-label="IP" className="text-xs">{l.ip ?? "—"}</td>
                <td data-label="Ayrıntı" className="max-w-72 truncate text-xs text-muted">{Object.keys(l.metadata).length ? JSON.stringify(l.metadata) : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>}
      <Pager page={page} size={SIZE} total={total} params={{ hassas, tur, q }} />
      <p className="text-xs text-muted">Kayıtlar değiştirilemez; yalnızca görüntülenebilir. Saklama süresi KVKK saklama politikasına göre belirlenir.</p>
    </div>
  );
}
