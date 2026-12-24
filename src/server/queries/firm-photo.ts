import "server-only";
import { sql, type SQL, type SQLWrapper } from "drizzle-orm";

/**
 * Firmanın kendi yüklediği fotoğraf (media_assets.id): seçtiği kapak, yoksa ilk galeri fotoğrafı, o da yoksa null.
 * Hazır (stok) görsel yalnızca bu da boşsa kullanılır. Firma profilindeki kapak seçimiyle aynı kural.
 */
export function firmPhotoSql(businessId: SQLWrapper): SQL<string | null> {
  return sql<string | null>`(select fm.id::text from media_assets fm join businesses fb on fb.id = fm.business_id
    where fm.business_id = ${businessId} and fm.purpose = 'gallery' and fm.access_level = 'public' and fm.deleted_at is null
    order by (fm.id = fb.cover_asset_id) desc nulls last, fm.created_at, fm.id limit 1)`;
}

/** Firmanın kendisini temsil eden görsel: kapak/galeri, yoksa yayındaki bir paketinin ya da modelinin ilk fotoğrafı. */
export function firmImageSql(businessId: SQLWrapper): SQL<string | null> {
  return sql<string | null>`coalesce(${firmPhotoSql(businessId)},
    (select pk.details #>> '{photos,0,id}' from packages pk where pk.owner_business_id = ${businessId} and pk.status = 'active' and pk.details #>> '{photos,0,id}' is not null order by pk.updated_at desc limit 1),
    (select pr.attributes #>> '{photos,0,id}' from products pr where pr.business_id = ${businessId} and pr.status = 'active' and pr.attributes #>> '{photos,0,id}' is not null order by pr.updated_at desc limit 1))`;
}
