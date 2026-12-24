import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { ModelEditor } from "@/components/business/model-editor";
import { LISTING_STATUS } from "@/lib/catalog";
import { CATALOG_CATEGORIES, MAX_MODELS, isCatalogCategory, offerLabel, readAttributes, sizeRange, type CatalogCategory } from "@/lib/model-catalog";
import { styleGroups, styleLabel, type StyleGroup } from "@/lib/model-styles";
import { formatTRY } from "@/lib/money";
import { setModelStatus } from "@/server/actions/models";
import { directUploadsEnabled } from "@/server/storage";
import { mediaImg } from "@/lib/media-variants";

const tl = (k: number | null | undefined) => (k === null || k === undefined ? "" : String(k / 100).replace(".", ","));
const BACK = "/isletme/urunler?sekme=modeller";

function Btn({ id, op, label, tone = "brand" }: { id: string; op: string; label: string; tone?: "brand" | "danger" }) {
  return (
    <form action={setModelStatus}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="op" value={op} />
      {tone === "danger" ? (
        <button className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700" aria-label={label} title={label}><Icon name="Trash2" className="size-4" /></button>
      ) : (
        <button className="rounded-full px-3 py-1 text-xs font-semibold text-brand ring-1 ring-brand/30 hover:bg-brand-50">{label}</button>
      )}
    </form>
  );
}

/** İşletme panelindeki gelinlik/damatlık model kataloğu sekmesi. */
export async function ModelsTab({ businessId, categories, canManage, canPublish, edit }: { businessId: string; categories: { id: string; name: string; slug: string }[]; canManage: boolean; canPublish: boolean; edit?: string }) {
  const rows = await db.select().from(s.products).where(eq(s.products.businessId, businessId)).orderBy(desc(s.products.updatedAt));
  const styles: Record<string, StyleGroup[]> = Object.fromEntries(categories.filter((c) => isCatalogCategory(c.slug)).map((c) => [c.slug, styleGroups(c.slug as CatalogCategory)]));

  if (canManage && edit) {
    const row = edit === "yeni" ? null : rows.find((r) => r.id === edit);
    if (edit === "yeni" || row) {
      return (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-plum text-white"><Icon name="Shirt" className="size-5" /></span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-brand uppercase">Model kataloğu</p>
                <h2 className="font-display text-xl font-semibold text-ink">{row ? `Modeli düzenle: ${row.name}` : "Yeni model"}</h2>
              </div>
            </div>
            <Link href={BACK} className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink"><Icon name="ChevronLeft" className="size-4" />Modellere dön</Link>
          </div>
          <ModelEditor
            categories={categories}
            styles={styles}
            canPublish={canPublish}
            direct={directUploadsEnabled()}
            backHref={BACK}
            d={row ? { id: row.id, name: row.name, categoryId: row.categoryId, description: row.description, brand: row.brand, model: row.model, isForSale: row.isForSale, isForRent: row.isForRent, price: tl(row.price), rentalPrice: tl(row.rentalPrice), deposit: tl(row.depositAmount), status: row.status, attrs: readAttributes(row.attributes) } : {}}
          />
        </div>
      );
    }
  }

  const active = rows.filter((r) => r.status === "active").length;
  return (
    <div className="space-y-4">
      <Card className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="max-w-2xl">
          <h2 className="font-display text-lg font-semibold text-ink">Model Kataloğu</h2>
          <p className="text-sm text-muted">Her modelinizi fotoğraf, fiyat, beden ve satış/kiralama bilgisiyle ekleyin. Yayındaki modeller <Link href="/modeller" className="text-brand hover:underline">model kataloğunda</Link>, firma profilinizde ve seçtiğiniz stilin rehber sayfasında görünür; çiftler beğendiklerini favorilerine ekler.</p>
          <p className="mt-1 text-xs text-muted">{active} yayında · {rows.length - active} taslak/durdurulmuş · en fazla {MAX_MODELS} model</p>
        </div>
        {canManage && rows.length < MAX_MODELS && <Link href={`${BACK}&model=yeni`} className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"><Icon name="Plus" className="size-4" />Yeni model ekle</Link>}
      </Card>
      {rows.length === 0 ? (
        <Card><EmptyState icon="Shirt" title="Henüz model eklemediniz" text="İlk modelinizi ekleyin: mankende önden ve arkadan birer fotoğraf, beden aralığı ve satış ya da kiralama fiyatı çiftlerin karar vermesi için yeterli." /></Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((r) => {
            const a = readAttributes(r.attributes);
            const st = LISTING_STATUS[r.status] ?? LISTING_STATUS.draft;
            const cover = a.photos[0]?.id;
            return (
              <Card key={r.id} className="flex flex-col overflow-hidden">
                {cover ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img {...mediaImg(cover, "(min-width: 1024px) 280px, 50vw")} alt="" className="aspect-[3/4] w-full object-cover" />
                ) : (
                  <span className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-2 bg-powder-50 text-xs text-muted"><Icon name="ImagePlus" className="size-6 text-brand" />Fotoğraf eklenmemiş</span>
                )}
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold tracking-wide text-brand uppercase">{CATALOG_CATEGORIES[a.catalog].label} · {offerLabel(r)}</p>
                      <h3 className="font-semibold text-ink">{r.name}</h3>
                    </div>
                    <Badge tone={st.tone}>{st.label}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted">{[a.styles.slice(0, 2).map((x) => styleLabel(a.catalog, x)).filter(Boolean).join(", "), sizeRange(a.sizes) && `Beden ${sizeRange(a.sizes)}`].filter(Boolean).join(" · ") || "Stil ve beden seçilmemiş"}</p>
                  <p className="mt-2 text-lg font-bold text-plum">
                    {r.isForSale && r.price ? formatTRY(r.price) : null}
                    {r.isForSale && r.price && r.isForRent && r.rentalPrice ? <span className="text-sm font-normal text-muted"> · </span> : null}
                    {r.isForRent && r.rentalPrice ? <span>{formatTRY(r.rentalPrice)}<span className="text-sm font-normal text-muted"> kiralama</span></span> : null}
                    {!(r.isForSale && r.price) && !(r.isForRent && r.rentalPrice) ? "Teklifle" : null}
                  </p>
                  {canManage && (
                    <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-3">
                      <Link href={`${BACK}&model=${r.id}`} className="inline-flex items-center gap-1 rounded-full bg-plum px-3 py-1 text-xs font-semibold text-white hover:bg-plum-800"><Icon name="Pencil" className="size-3.5" />Düzenle</Link>
                      {r.status === "active" ? <Btn id={r.id} op="paused" label="Yayından kaldır" /> : canPublish && <Btn id={r.id} op="active" label="Yayına al" />}
                      {r.status === "active" && <Link href={`/modeller/${r.id}`} className="inline-flex items-center gap-1 text-xs font-medium text-brand hover:underline"><Icon name="ExternalLink" className="size-3.5" />Önizle</Link>}
                      <span className="ml-auto"><Btn id={r.id} op="delete" label="Modeli sil" tone="danger" /></span>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
