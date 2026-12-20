import Link from "next/link";
import { and, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate } from "@/lib/dates";
import { setBusinessStatus } from "@/server/actions/admin";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "İşletme Yönetimi" };
const STATUS = { pending: ["Onay bekliyor", "warning"], approved: ["Onaylı", "success"], rejected: ["Reddedildi", "neutral"], suspended: ["Askıda", "danger"] } as const;

export default async function BusinessesAdmin({ searchParams }: { searchParams: Promise<{ durum?: string; q?: string }> }) {
  await requireAdmin("admin.businesses.manage");
  const { durum, q } = await searchParams;
  const where: SQL[] = [];
  if (durum && durum in STATUS) where.push(eq(s.businesses.status, durum as keyof typeof STATUS));
  if (q?.trim()) where.push(or(ilike(s.businesses.displayName, `%${q.trim()}%`), ilike(s.businesses.legalName, `%${q.trim()}%`), eq(s.businesses.taxNumber, q.trim()))!);
  const list = await db
    .select({ b: s.businesses, city: s.cities.name, category: s.categories.name })
    .from(s.businesses)
    .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
    .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
    .where(where.length ? and(...where) : undefined)
    .orderBy(desc(s.businesses.createdAt))
    .limit(200);
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">İşletme Yönetimi</h1>
      <form className="flex flex-wrap gap-2">
        <input name="q" defaultValue={q} placeholder="Ad, unvan veya vergi no" className="h-10 w-72 rounded-full border border-line bg-white px-4 text-sm" />
        <select name="durum" defaultValue={durum ?? ""} className="h-10 rounded-full border border-line bg-white px-4 text-sm">
          <option value="">Tüm durumlar</option>
          {Object.entries(STATUS).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}
        </select>
        <button className="h-10 rounded-full bg-plum px-5 text-sm font-semibold text-white">Filtrele</button>
      </form>
      <Card>
        {list.length === 0 ? <EmptyState icon="Store" title="Kayıt bulunamadı" /> : (
          <div className="overflow-x-auto p-5">
            <table className="w-full min-w-[860px] text-sm">
              <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">İşletme</th><th className="font-medium">Kategori</th><th className="font-medium">İl</th><th className="font-medium">Kayıt</th><th className="font-medium">Durum</th><th /></tr></thead>
              <tbody>
                {list.map(({ b, city, category }) => {
                  const [l, t] = STATUS[b.status];
                  return (
                    <tr key={b.id} className="border-b border-line/60">
                      <td className="py-2.5"><span className="font-medium">{b.displayName}</span> {b.isDemo && <DemoBadge />}<span className="block text-xs text-muted">{b.legalName}</span></td>
                      <td>{category}</td>
                      <td>{city}</td>
                      <td>{formatDate(b.createdAt, { day: "numeric", month: "short", year: "numeric" })}</td>
                      <td><Badge tone={t}>{l}</Badge>{b.rejectionReason && b.status === "rejected" && <span className="block max-w-56 text-xs text-muted">{b.rejectionReason}</span>}</td>
                      <td className="text-right">
                        {b.status === "approved" && <form action={setBusinessStatus}><input type="hidden" name="id" value={b.id} /><button name="status" value="suspended" className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-100">Askıya al</button></form>}
                        {b.status === "suspended" && <form action={setBusinessStatus}><input type="hidden" name="id" value={b.id} /><button name="status" value="approved" className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-success hover:bg-green-100">Yeniden yayınla</button></form>}
                        {b.status === "pending" && <Link href="/yonetim/isletme-onaylari" className="text-xs font-semibold text-brand">İncele</Link>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
