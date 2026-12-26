import Link from "next/link";
import { and, count, desc, eq, ilike, or, type SQL } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Pager, likeOf, pageOf } from "@/components/ui/pager";
import { formatDate } from "@/lib/dates";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "İşletme Yönetimi" };
const STATUS = { pending: ["Onay bekliyor", "warning"], approved: ["Onaylı", "success"], rejected: ["Reddedildi", "neutral"], suspended: ["Askıda", "danger"] } as const;

const SIZE = 50;

export default async function BusinessesAdmin({ searchParams }: { searchParams: Promise<{ durum?: string; q?: string; sayfa?: string }> }) {
  await requireAdmin("admin.businesses.manage");
  const { durum, q, sayfa } = await searchParams;
  const page = pageOf(sayfa);
  const where: SQL[] = [];
  if (durum && durum in STATUS) where.push(eq(s.businesses.status, durum as keyof typeof STATUS));
  if (q?.trim()) where.push(or(ilike(s.businesses.displayName, likeOf(q)), ilike(s.businesses.legalName, likeOf(q)), ilike(s.businesses.email, likeOf(q)), eq(s.businesses.taxNumber, q.trim()))!);
  const cond = where.length ? and(...where) : undefined;
  const [{ n: total }] = await db.select({ n: count() }).from(s.businesses).where(cond);
  const list = await db
    .select({ b: s.businesses, city: s.cities.name, category: s.categories.name })
    .from(s.businesses)
    .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
    .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
    .where(cond)
    .orderBy(desc(s.businesses.createdAt), s.businesses.id)
    .limit(SIZE)
    .offset((page - 1) * SIZE);
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">İşletme Yönetimi</h1>
      <form className="flex flex-wrap gap-2">
        <input name="q" defaultValue={q} placeholder="Ad, unvan, e-posta veya vergi no" aria-label="Firma ara" className="h-10 w-72 rounded-full border border-line bg-white px-4 text-sm" />
        <select name="durum" aria-label="Durum" defaultValue={durum ?? ""} className="h-10 rounded-full border border-line bg-white px-4 text-sm">
          <option value="">Tüm durumlar</option>
          {Object.entries(STATUS).map(([k, [l]]) => <option key={k} value={k}>{l}</option>)}
        </select>
        <button className="h-10 rounded-full bg-plum px-5 text-sm font-semibold text-white">Filtrele</button>
      </form>
      <Card>
        {list.length === 0 ? <EmptyState icon="Store" title="Kayıt bulunamadı" /> : (
          <div className="overflow-x-auto p-5">
            <table className="card-table w-full min-w-[860px] text-sm">
              <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">İşletme</th><th className="font-medium">Kategori</th><th className="font-medium">İl</th><th className="font-medium">Kayıt</th><th className="font-medium">Durum</th><th /></tr></thead>
              <tbody>
                {list.map(({ b, city, category }) => {
                  const [l, t] = STATUS[b.status];
                  return (
                    <tr key={b.id} className="border-b border-line/60">
                      <td className="py-2.5"><Link href={`/yonetim/isletmeler/${b.id}`} className="font-medium hover:text-brand">{b.displayName}</Link> {b.isDemo && <DemoBadge />}<span className="block text-xs text-muted">{b.legalName}</span></td>
                      <td data-label="Kategori">{category}</td>
                      <td data-label="İl">{city}</td>
                      <td data-label="Kayıt">{formatDate(b.createdAt, { day: "numeric", month: "short", year: "numeric" })}</td>
                      <td data-label="Durum"><Badge tone={t}>{l}</Badge>{b.rejectionReason && (b.status === "rejected" || b.status === "suspended") && <span className="block max-w-56 text-xs text-muted">{b.rejectionReason}</span>}</td>
                      <td className="text-right">
                        <Link href={b.status === "pending" ? "/yonetim/isletme-onaylari" : `/yonetim/isletmeler/${b.id}`} className="rounded-full bg-powder-50 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-brand hover:bg-powder">{b.status === "pending" ? "İncele" : "Yönet"}</Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <Pager page={page} size={SIZE} total={total} params={{ q, durum }} />
    </div>
  );
}
