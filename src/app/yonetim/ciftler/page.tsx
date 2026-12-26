import { count, desc, eq, ilike } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { DemoBadge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Pager, likeOf, pageOf } from "@/components/ui/pager";
import { formatDate } from "@/lib/dates";
import { requireAdmin } from "@/server/authz";
import { maskName } from "@/server/queries/admin";

export const metadata = { title: "Çift Yönetimi" };

const SIZE = 50;

export default async function CouplesAdmin({ searchParams }: { searchParams: Promise<{ q?: string; sayfa?: string }> }) {
  await requireAdmin("admin.couples.view");
  const { q, sayfa } = await searchParams;
  const page = pageOf(sayfa);
  const cond = q?.trim() ? ilike(s.couples.displayName, likeOf(q)) : undefined;
  const [{ n: total }] = await db.select({ n: count() }).from(s.couples).where(cond);
  const list = await db
    .select({ c: s.couples, members: count(s.coupleMembers.id), weddingDate: s.weddingProjects.weddingDate, city: s.cities.name })
    .from(s.couples)
    .leftJoin(s.coupleMembers, eq(s.coupleMembers.coupleId, s.couples.id))
    .leftJoin(s.weddingProjects, eq(s.weddingProjects.coupleId, s.couples.id))
    .leftJoin(s.cities, eq(s.cities.id, s.weddingProjects.cityId))
    .where(cond)
    .groupBy(s.couples.id, s.weddingProjects.weddingDate, s.cities.name)
    .orderBy(desc(s.couples.createdAt), s.couples.id)
    .limit(SIZE)
    .offset((page - 1) * SIZE);
  return (
    <div className="mx-auto max-w-[1200px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Çift Yönetimi</h1>
      <p className="rounded-xl bg-powder-50 px-4 py-3 text-sm">Çiftlerin kişisel verileri KVKK gereği maskelenmiştir. Bütçe, notlar, misafir listesi ve özel harcamalar yönetim panelinde gösterilmez. Bir uyuşmazlık veya KVKK talebi için hassas veri erişimi ayrı yetki gerektirir ve kayıt altına alınır.</p>
      <form className="flex flex-wrap gap-2">
        <input name="q" defaultValue={q} placeholder="Çift adı" aria-label="Çift ara" className="h-10 w-72 rounded-full border border-line bg-white px-4 text-sm" />
        <button className="h-10 rounded-full bg-plum px-5 text-sm font-semibold text-white">Ara</button>
      </form>
      <Card>
        {list.length === 0 ? <EmptyState icon="Heart" title={q ? "Kayıt bulunamadı" : "Henüz çift hesabı yok"} /> : (
          <div className="overflow-x-auto p-5">
            <table className="card-table w-full min-w-[640px] text-sm">
              <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Çift</th><th className="font-medium">Üye</th><th className="font-medium">Düğün tarihi</th><th className="font-medium">İl</th><th className="font-medium">Kayıt</th></tr></thead>
              <tbody>
                {list.map(({ c, members, weddingDate, city }) => (
                  <tr key={c.id} className="border-b border-line/60">
                    <td className="py-2.5 font-medium">{maskName(c.displayName)} {c.isDemo && <DemoBadge />}</td>
                    <td data-label="Üye">{members}</td>
                    <td data-label="Düğün tarihi">{weddingDate ? formatDate(weddingDate, { month: "long", year: "numeric" }) : "—"}</td>
                    <td data-label="İl">{city ?? "—"}</td>
                    <td data-label="Kayıt">{formatDate(c.createdAt, { day: "numeric", month: "short", year: "numeric" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <Pager page={page} size={SIZE} total={total} params={{ q }} />
    </div>
  );
}
