import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import { readFirmLinks } from "@/lib/firm-links";
import type { BusinessContext } from "@/server/authz";
import { professionOf } from "@/server/queries/profession";

export type SetupStep = { key: string; label: string; text: string; href: string; done: boolean };

/** Yeni firmanın profilini yayına hazırlayan adımlar. Hepsi firmanın gerçek kayıtlarından hesaplanır. */
export async function businessSetup(ctx: BusinessContext): Promise<SetupStep[]> {
  const id = ctx.businessId;
  const b = ctx.business;
  const [prof, [r]] = await Promise.all([
    professionOf(b),
    db.execute<Record<string, number>>(sql`
      select
        (select count(*) from documents where business_id = ${id})::int as docs,
        (select count(*) from media_assets where business_id = ${id} and purpose = 'gallery' and deleted_at is null)::int as gallery,
        (select count(*) from services where business_id = ${id})::int + (select count(*) from packages where owner_business_id = ${id})::int + (select count(*) from products where business_id = ${id})::int as catalog,
        (select count(*) from bookable_resources where business_id = ${id} and is_active)::int as resources`),
  ]);
  const n = (k: string) => Number(r?.[k] ?? 0);
  return [
    { key: "docs", label: "Belgenizi yükleyin", text: "Vergi levhası ya da faaliyet belgesi. Onay için gereklidir.", href: "/isletme/belgeler", done: n("docs") > 0 },
    { key: "logo", label: "Logonuzu ekleyin", text: "Arama sonuçlarında ve tekliflerinizde görünür.", href: "/isletme/ayarlar", done: !!b.logoAssetId },
    { key: "gallery", label: "En az 4 fotoğraf yükleyin", text: "Kendi işlerinizden fotoğraflar profilinizin en çok bakılan yeridir.", href: "/isletme/ayarlar#galeri", done: n("gallery") >= 4 },
    { key: "about", label: "Kendinizi tanıtın", text: "Ne sunduğunuzu birkaç cümleyle anlatın.", href: "/isletme/ayarlar", done: (b.description?.length ?? 0) >= 120 },
    { key: "links", label: "Sosyal medyanızı ekleyin", text: "Instagram, Google yorumları ve web siteniz profilinizde görünsün.", href: "/isletme/ayarlar#baglantilar", done: readFirmLinks(b).length > 0 },
    { key: "catalog", label: "Hizmet ya da paket ekleyin", text: "Fiyatı görünen firmalar daha kolay karşılaştırılır.", href: "/isletme/urunler", done: n("catalog") > 0 },
    { key: "resources", label: `${prof.resourceLabel} bilgisini girin`, text: "Takvim aynı tarihe iki iş almanızı bununla engeller.", href: "/isletme/takvim#kaynaklar", done: n("resources") > 0 },
    { key: "autoreply", label: "Otomatik karşılamayı açın", text: "Talep gelince çifte sizin adınıza hemen yanıt gider.", href: "/isletme/mesajlar#otomatik-karsilama", done: b.autoReplyEnabled },
  ];
}
