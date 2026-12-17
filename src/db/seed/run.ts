import { LEGAL_PAGES } from "./legal";
/**
 * Temel (üretim için güvenli) başlangıç verileri: il/ilçe, kategoriler, roller/izinler,
 * abonelik paketleri (ücretlendirme kapalı) ve varsayılan site içerikleri.
 * Tekrar çalıştırılabilir (idempotent). Demo veri İÇERMEZ.
 */
import { eq, sql } from "drizzle-orm";
import { scriptDb } from "./client";
import * as s from "../schema";
import cities from "./cities.json";
import { CATEGORY_TREE } from "./categories";
import { CATEGORY_GUIDES } from "./guides";
import { DEFAULT_SITE_CONTENT } from "./site-content";
import { ADMIN_PERMISSIONS, ADMIN_ROLES } from "../../lib/permissions";

async function main() {
  const { db, close } = scriptDb();

  // İller ve ilçeler
  for (const c of cities as { id: number; name: string; slug: string; region: string | null; districts: { name: string; slug: string }[] }[]) {
    await db.insert(s.cities).values({ id: c.id, name: c.name, slug: c.slug, region: c.region }).onConflictDoUpdate({ target: s.cities.id, set: { name: c.name, region: c.region } });
    if (c.districts.length) {
      await db
        .insert(s.districts)
        .values(c.districts.map((d) => ({ cityId: c.id, name: d.name, slug: d.slug })))
        .onConflictDoNothing();
    }
  }
  console.log(`✓ ${cities.length} il ve ilçeleri`);

  // Kategoriler
  let order = 0;
  for (const g of CATEGORY_TREE) {
    const [parent] = await db
      .insert(s.categories)
      .values({ slug: g.slug, name: g.name, icon: g.icon, moduleKey: g.moduleKey, imageUrl: g.image, showOnHome: g.showOnHome ?? false, requiresLicense: g.requiresLicense ?? false, sortOrder: order++ })
      .onConflictDoUpdate({ target: s.categories.slug, set: { moduleKey: g.moduleKey, imageUrl: sql`coalesce(${s.categories.imageUrl}, excluded.image_url)` } })
      .returning({ id: s.categories.id });
    let childOrder = 0;
    for (const ch of g.children) {
      await db
        .insert(s.categories)
        .values({ slug: ch.slug, name: ch.name, parentId: parent.id, moduleKey: g.moduleKey, imageUrl: ch.image, attributeSchema: ch.attributes ?? [], requiresLicense: ch.requiresLicense ?? false, sortOrder: childOrder++ })
        // Yönetimden değiştirilmiş görsel korunur; yalnızca boşsa doldurulur
        .onConflictDoUpdate({ target: s.categories.slug, set: { imageUrl: sql`coalesce(${s.categories.imageUrl}, excluded.image_url)` } });
    }
  }
  for (const [slug, guide] of Object.entries(CATEGORY_GUIDES)) {
    await db.update(s.categories).set({ seoGuide: guide }).where(sql`${s.categories.slug} = ${slug} and ${s.categories.seoGuide} is null`);
  }
  console.log("✓ kategoriler ve seçim rehberleri");

  // Yönetici izinleri ve rolleri
  for (const [key, description] of Object.entries(ADMIN_PERMISSIONS)) {
    await db.insert(s.permissions).values({ key, description }).onConflictDoUpdate({ target: s.permissions.key, set: { description } });
  }
  const allPerms = await db.select().from(s.permissions);
  for (const [key, role] of Object.entries(ADMIN_ROLES)) {
    const [r] = await db
      .insert(s.roles)
      .values({ key, scope: "platform", name: role.name })
      .onConflictDoUpdate({ target: s.roles.key, set: { name: role.name } })
      .returning({ id: s.roles.id });
    await db.delete(s.rolePermissions).where(eq(s.rolePermissions.roleId, r.id));
    const keys = role.permissions === "all" ? allPerms.map((p) => p.key) : role.permissions;
    const ids = allPerms.filter((p) => keys.includes(p.key as never)).map((p) => ({ roleId: r.id, permissionId: p.id }));
    if (ids.length) await db.insert(s.rolePermissions).values(ids);
  }
  console.log("✓ roller ve izinler");

  // Abonelik paketleri — hepsinde ücretlendirme KAPALI (Bölüm 26)
  const plans = [
    { key: "ucretsiz", name: "Ücretsiz İşletme", sortOrder: 0 },
    { key: "profesyonel", name: "Profesyonel İşletme", sortOrder: 1 },
    { key: "premium", name: "Premium İşletme", sortOrder: 2 },
    { key: "kurumsal", name: "Kurumsal İşletme", sortOrder: 3 },
    { key: "cok_subeli", name: "Çok Şubeli İşletme", sortOrder: 4 },
    { key: "ai_paketi", name: "Yapay Zekâ Kullanım Paketi", sortOrder: 5 },
  ];
  for (const p of plans) {
    await db.insert(s.subscriptionPlans).values({ ...p, isActive: p.key === "ucretsiz" }).onConflictDoNothing();
  }
  console.log("✓ abonelik paketleri (ücretlendirme kapalı)");

  for (const [key, value] of Object.entries(DEFAULT_SITE_CONTENT)) {
    await db.insert(s.siteContent).values({ key, value }).onConflictDoNothing();
  }
  console.log("✓ site içerikleri");

  for (const page of LEGAL_PAGES) {
    await db.insert(s.contentPages).values({ ...page, section: "yasal", isPublished: true, publishedAt: new Date() }).onConflictDoNothing();
  }
  console.log("✓ yasal metin taslakları");

  await db.execute(sql`select 1`);
  await close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
