import { asc, count, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card } from "@/components/ui/card";
import { setCityFlags } from "@/server/actions/admin";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "İl ve İlçe Yönetimi" };

function Toggle({ id, field, value, label }: { id: number; field: string; value: boolean; label: string }) {
  return (
    <form action={setCityFlags}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="field" value={field} />
      <input type="hidden" name="value" value={value ? "false" : "true"} />
      <button aria-label={`${label}: ${value ? "açık" : "kapalı"}`} className={`rounded-full px-3 py-1 text-xs font-semibold ${value ? "bg-green-50 text-success" : "bg-stone-100 text-stone-500"}`}>{value ? "Açık" : "Kapalı"}</button>
    </form>
  );
}

export default async function CitiesAdmin() {
  await requireAdmin("admin.geo.manage");
  const [cities, dist, biz] = await Promise.all([
    db.select().from(s.cities).orderBy(asc(s.cities.id)),
    db.select({ id: s.districts.cityId, n: count() }).from(s.districts).groupBy(s.districts.cityId),
    db.select({ id: s.businesses.cityId, n: count() }).from(s.businesses).where(eq(s.businesses.status, "approved")).groupBy(s.businesses.cityId),
  ]);
  const d = new Map(dist.map((x) => [x.id, x.n]));
  const b = new Map(biz.map((x) => [x.id, x.n]));
  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <h1 className="font-serif text-3xl font-semibold text-plum">İl ve İlçe Yönetimi</h1>
      <p className="text-sm text-muted">81 il ve {dist.reduce((a, x) => a + x.n, 0)} ilçe sistemde tanımlı. <strong>SEO yayını</strong> açık olmayan illerin sayfaları arama motorlarına kapalıdır (noindex); içerik ve işletme oluştuktan sonra açın.</p>
      <Card className="overflow-x-auto p-5">
        <table className="w-full min-w-[620px] text-sm">
          <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Plaka</th><th className="font-medium">İl</th><th className="font-medium">İlçe</th><th className="font-medium">Onaylı işletme</th><th className="font-medium">Aktif</th><th className="font-medium">SEO yayını</th></tr></thead>
          <tbody>
            {cities.map((c) => (
              <tr key={c.id} className="border-b border-line/60">
                <td className="py-2">{String(c.id).padStart(2, "0")}</td>
                <td className="font-medium">{c.name}</td>
                <td>{d.get(c.id) ?? 0}</td>
                <td>{b.get(c.id) ?? 0}</td>
                <td><Toggle id={c.id} field="isActive" value={c.isActive} label={`${c.name} aktif`} /></td>
                <td><Toggle id={c.id} field="seoEnabled" value={c.seoEnabled} label={`${c.name} SEO`} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
