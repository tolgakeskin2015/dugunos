import Link from "next/link";
import { and, eq, inArray, or } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { DemoBadge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { FavoriteButton } from "@/components/search/result-card";
import { formatDate } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { PRICE_UNIT_LABEL } from "@/lib/search";
import { requireCouple } from "@/server/authz";
import { compareBusinesses } from "@/server/queries/search";
import { listPublicModels } from "@/server/queries/models";
import { ModelCard } from "@/components/public/model-card";
import { mediaImg } from "@/lib/media-variants";

export const metadata = { title: "Favorilerim" };

type SP = { searchParams: Promise<{ k?: string | string[] }> };

export default async function FavoritesPage({ searchParams }: SP) {
  const ctx = await requireCouple();
  const members = await db.select({ userId: s.coupleMembers.userId }).from(s.coupleMembers).where(and(eq(s.coupleMembers.coupleId, ctx.coupleId), eq(s.coupleMembers.role, "partner")));
  const partnerIds = members.map((m) => m.userId).filter((id) => id !== ctx.viewer.id);
  // Kendi favorilerim + eşimin ortak listeye eklediği favoriler
  const favs = await db
    .select({ f: s.favorites, first: s.userProfiles.firstName })
    .from(s.favorites)
    .leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.favorites.userId))
    .where(and(eq(s.favorites.targetType, "business"), or(eq(s.favorites.userId, ctx.viewer.id), partnerIds.length ? and(inArray(s.favorites.userId, partnerIds), eq(s.favorites.isShared, true)) : undefined)));
  const ids = [...new Set(favs.map((x) => x.f.targetId))];
  // Favori gelinlik/damatlık modelleri (kendi + eşin paylaştığı)
  const modelFavs = await db
    .select({ f: s.favorites })
    .from(s.favorites)
    .where(and(eq(s.favorites.targetType, "product"), or(eq(s.favorites.userId, ctx.viewer.id), partnerIds.length ? and(inArray(s.favorites.userId, partnerIds), eq(s.favorites.isShared, true)) : undefined)));
  const models = await listPublicModels({ ids: [...new Set(modelFavs.map((x) => x.f.targetId))], limit: 60 });
  const myModels = new Set(modelFavs.filter((x) => x.f.userId === ctx.viewer.id).map((x) => x.f.targetId));
  const [project] = ctx.projectId ? await db.select().from(s.weddingProjects).where(eq(s.weddingProjects.id, ctx.projectId)) : [];
  const rows = await compareBusinesses(ids, project?.weddingDate);
  const k = (await searchParams).k;
  const selected = (Array.isArray(k) ? k : k ? [k] : []).filter((x) => ids.includes(x)).slice(0, 4);
  const compare = selected.length >= 2 ? rows.filter((r) => selected.includes(r.id)) : [];
  const mine = new Set(favs.filter((x) => x.f.userId === ctx.viewer.id).map((x) => x.f.targetId));
  const addedBy = new Map(favs.map((x) => [x.f.targetId, x.f.userId === ctx.viewer.id ? "Siz" : (x.first ?? "Eşiniz")]));

  const row = (label: string, fn: (r: (typeof rows)[number]) => React.ReactNode) => (
    <tr className="border-b border-line/60">
      <th className="py-2.5 pr-4 text-left font-medium text-muted">{label}</th>
      {compare.map((r) => <td key={r.id} className="px-3 py-2.5">{fn(r)}</td>)}
    </tr>
  );

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Favorilerim</h1>
        <p className="text-muted">Beğendiğiniz işletmeler ve modeller eşinizle ortak listede görünür. 2–4 işletme seçip yan yana karşılaştırın.</p>
      </div>
      {models.length > 0 && (
        <Card>
          <CardHeader title={`Favori modeller (${models.length})`} icon="Shirt" action={{ label: "Model kataloğu", href: "/modeller" }} />
          <div className="grid grid-cols-2 gap-3 px-5 pb-5 sm:grid-cols-3 lg:grid-cols-4">{models.map((m) => <ModelCard key={m.id} m={m} fav={myModels.has(m.id)} canFav loginHref="/giris" />)}</div>
        </Card>
      )}
      {rows.length === 0 ? (
        <EmptyState icon="Heart" title={models.length ? "Henüz favori işletmeniz yok" : "Henüz favoriniz yok"} text="İşletme aramasında, profillerde veya model kataloğunda kalp simgesine dokunarak ekleyebilirsiniz." action={<span className="flex gap-4"><Link href="/ara" className="text-sm font-semibold text-brand">İşletme ara</Link><Link href="/modeller" className="text-sm font-semibold text-brand">Modellere göz at</Link></span>} />
      ) : (
        <>
          <div className="space-y-3">
            <Card className="divide-y divide-line">
              {rows.map((r) => (
                <div key={r.id} className="flex flex-wrap items-center gap-3 p-4">
                  <input type="checkbox" form="karsilastir" name="k" value={r.id} defaultChecked={selected.includes(r.id)} className="size-4 accent-brand" aria-label={`${r.name} karşılaştır`} />
                  <span aria-hidden className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-powder font-display text-lg font-semibold text-brand">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {r.thumbId ? <img {...mediaImg(r.thumbId, "48px")} alt="" loading="lazy" className="size-full object-cover" /> : r.name.charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <Link href={`/firma/${r.slug}`} className="font-semibold hover:text-brand">{r.name}</Link> {r.isDemo && <DemoBadge />}
                    <p className="text-sm text-muted">{r.category} · {r.city} · Ekleyen: {addedBy.get(r.id)}</p>
                  </div>
                  {mine.has(r.id) && <FavoriteButton businessId={r.id} active canUse loginHref="/giris" />}
                </div>
              ))}
            </Card>
            {/* İç içe form olmaması için seçim kutuları bu forma "form" özniteliğiyle bağlıdır */}
            <form id="karsilastir" method="get"><button className="brand-gradient rounded-full px-5 py-2.5 text-sm font-semibold text-white">Seçilenleri karşılaştır</button></form>
          </div>
          {selected.length === 1 && <p className="text-sm text-muted">Karşılaştırmak için en az iki işletme seçin.</p>}
          {compare.length >= 2 && (
            <Card>
              <CardHeader title="Karşılaştırma" icon="Scale" />
              <div className="overflow-x-auto px-5 pb-5">
                <table className="w-full min-w-[640px] text-sm">
                  <thead>
                    <tr className="border-b border-line"><th />{compare.map((r) => <th key={r.id} className="px-3 py-2 text-left"><Link href={`/firma/${r.slug}`} className="hover:text-brand">{r.name}</Link></th>)}</tr>
                  </thead>
                  <tbody>
                    {row("Puan", (r) => (r.rating !== null ? `★ ${r.rating.toLocaleString("tr-TR")} (${r.reviewCount})` : "Henüz yok"))}
                    {row("Tavsiye oranı", (r) => (r.recommendPct !== null ? `%${r.recommendPct}` : "—"))}
                    {row("Başlayan fiyat", (r) => (r.priceFrom !== null ? `${formatTRY(r.priceFrom)}${r.priceUnit ? ` (${PRICE_UNIT_LABEL[r.priceUnit] ?? r.priceUnit})` : ""}` : "Teklifle"))}
                    {row("Kapasite", (r) => (r.capacity !== null ? `${r.capacity.toLocaleString("tr-TR")} kişi` : "—"))}
                    {row("Yanıt süresi", (r) => (r.responseHours !== null ? `~${r.responseHours} saat` : "Yeterli veri yok"))}
                    {project?.weddingDate && row(`${formatDate(project.weddingDate)} takvimi`, (r) => (!r.hasCalendar ? "Teklifle sorun" : r.freeOnDate ? <span className="font-semibold text-success">Boş</span> : <span className="text-red-700">Dolu</span>))}
                    {row("", (r) => <Link href={`/firma/${r.slug}#teklif-al`} className="brand-gradient inline-block rounded-full px-4 py-1.5 text-xs font-semibold text-white">Teklif iste</Link>)}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}
