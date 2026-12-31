import Link from "next/link";
import { and, count, desc, eq, ilike, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { SubmitButton } from "@/components/ui/form";
import { Pager, likeOf, pageOf } from "@/components/ui/pager";
import { formatDate } from "@/lib/dates";
import { REMOVED_KEEP_DAYS, directoryHref, formatDirectoryPhone } from "@/lib/directory";
import { setDirectoryStatus } from "@/server/actions/directory";
import { requireAdmin } from "@/server/authz";
import { getCategoryTree, getCities } from "@/server/queries/public";

export const metadata = { title: "Firma Rehberi" };
const SIZE = 50;

export default async function DirectoryAdmin({ searchParams }: { searchParams: Promise<{ durum?: string; q?: string; il?: string; kategori?: string; sayfa?: string }> }) {
  await requireAdmin("admin.businesses.manage");
  const { durum, q, il, kategori, sayfa } = await searchParams;
  const page = pageOf(sayfa);
  const status = durum === "removed" ? "removed" : "listed";
  const where: SQL[] = [eq(s.directoryFirms.status, status)];
  if (q?.trim()) where.push(ilike(s.directoryFirms.name, likeOf(q)));
  if (/^\d{1,2}$/.test(il ?? "")) where.push(eq(s.directoryFirms.cityId, Number(il)));
  if (kategori) where.push(eq(s.categories.slug, kategori));
  const base = () => and(...where);
  const [[sums], [{ n: total }], list, cities, tree] = await Promise.all([
    db.select({ listed: sql<number>`count(*) filter (where ${s.directoryFirms.status} = 'listed')::int`, removed: sql<number>`count(*) filter (where ${s.directoryFirms.status} = 'removed')::int`, claimed: sql<number>`count(${s.directoryFirms.businessId})::int`, release: sql<string | null>`max(${s.directoryFirms.release})` }).from(s.directoryFirms),
    db.select({ n: count() }).from(s.directoryFirms).innerJoin(s.categories, eq(s.categories.id, s.directoryFirms.categoryId)).where(base()),
    db
      .select({ f: s.directoryFirms, city: s.cities.name, district: s.districts.name, category: s.categories.name })
      .from(s.directoryFirms)
      .innerJoin(s.cities, eq(s.cities.id, s.directoryFirms.cityId))
      .innerJoin(s.districts, eq(s.districts.id, s.directoryFirms.districtId))
      .innerJoin(s.categories, eq(s.categories.id, s.directoryFirms.categoryId))
      .where(base())
      .orderBy(desc(s.directoryFirms.removedAt), desc(s.directoryFirms.score), s.directoryFirms.id)
      .limit(SIZE)
      .offset((page - 1) * SIZE),
    getCities(),
    getCategoryTree(),
  ]);
  const n = (v: number) => v.toLocaleString("tr-TR");
  const select = "h-10 rounded-full border border-line bg-white px-4 text-sm";
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Firma Rehberi</h1>
        <p className="mt-1 max-w-3xl text-sm text-muted">Üye olmayan gerçek firmalar. Sitede “Henüz DüğünOS üyesi değil” etiketiyle görünür, çift teklif isterse talep firma üye olana kadar bekler. Firma hesabını açıp onaylanınca kaydı buradan otomatik çıkar.</p>
        <p className="mt-2 text-sm"><Link href="/yonetim/firma-rehberi/talepler" className="font-semibold text-brand hover:underline">Teklif bekleyen firmalar</Link></p>
        <p className="mt-2 text-sm">Yayında <strong>{n(sums.listed)}</strong>, kaldırılan <strong>{n(sums.removed)}</strong>, sahiplenilen <strong>{n(sums.claimed)}</strong>{sums.release ? `, veri sürümü ${sums.release.slice(0, 10)}` : ""}.</p>
      </div>
      <form className="flex flex-wrap gap-2">
        <input name="q" defaultValue={q} placeholder="Firma adı" aria-label="Firma ara" className={`${select} w-56`} />
        <select name="il" aria-label="İl" defaultValue={il ?? ""} className={select}><option value="">Tüm iller</option>{cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <select name="kategori" aria-label="Kategori" defaultValue={kategori ?? ""} className={select}><option value="">Tüm kategoriler</option>{tree.flatMap((p) => (p.children.length ? p.children : [p])).map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}</select>
        <select name="durum" aria-label="Durum" defaultValue={status} className={select}><option value="listed">Yayında</option><option value="removed">Kaldırılan</option></select>
        <button className="h-10 rounded-full bg-plum px-5 text-sm font-semibold text-white">Filtrele</button>
      </form>
      {status === "removed" && <p className="text-sm text-muted">Kaldırılan kayıt {REMOVED_KEEP_DAYS} gün içinde geri alınabilir. Sonra adı ve iletişim bilgileri silinir.</p>}
      <Card>
        {list.length === 0 ? <EmptyState icon="Store" title="Kayıt bulunamadı" /> : (
          <div className="overflow-x-auto p-5">
            <table className="card-table w-full min-w-[860px] text-sm">
              <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Firma</th><th className="font-medium">Kategori</th><th className="font-medium">Yer</th><th className="font-medium">İletişim</th><th /></tr></thead>
              <tbody>
                {list.map(({ f, city, district, category }) => (
                  <tr key={f.id} className="border-b border-line/60">
                    <td className="py-2.5">{f.status === "listed" ? <Link href={directoryHref(f.slug)} className="font-medium hover:text-brand">{f.name}</Link> : <span className="font-medium">{f.name}</span>} {f.businessId && <Badge tone="success">Sahiplenildi</Badge>}{f.removedAt && <span className="block text-xs text-muted">Kaldırıldı: {formatDate(f.removedAt)}</span>}</td>
                    <td data-label="Kategori">{category}</td>
                    <td data-label="Yer">{district}, {city}</td>
                    <td data-label="İletişim">{f.phone ? formatDirectoryPhone(f.phone) : "Telefon yok"}{f.email && <span className="block text-xs text-muted">{f.email}</span>}</td>
                    <td className="text-right">
                      {!(f.status === "removed" && f.name === "Kaldırıldı") && (
                        <form action={setDirectoryStatus}>
                          <input type="hidden" name="id" value={f.id} />
                          <input type="hidden" name="status" value={f.status === "listed" ? "removed" : "listed"} />
                          <SubmitButton size="sm" variant="outline">{f.status === "listed" ? "Kaldır" : "Geri al"}</SubmitButton>
                        </form>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <Pager page={page} size={SIZE} total={total} params={{ q, durum, il, kategori }} />
    </div>
  );
}
