import "server-only";
import { and, eq, isNull, or, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { REMOVED_KEEP_DAYS, isDirectorySlug } from "@/lib/directory";
import { slugify } from "@/lib/slug";
import { normalizePhone } from "@/lib/vendor-invite";

/** Bir istekte aktarılacak en çok kayıt (scripts/firma-rehberi/aktar.py ile aynı). */
export const DIRECTORY_BATCH = 400;
export const releaseSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}\.\d+$/);

const row = z.object({
  key: z.string().regex(/^[0-9a-f]{64}$/),
  sourceId: z.string().regex(/^[0-9a-zA-Z-]{8,64}$/),
  name: z.string().min(3).max(120),
  category: z.string().max(80),
  city: z.number().int().min(1).max(81),
  district: z.string().max(80),
  address: z.string().max(255).nullable(),
  // Cep telefonu burada da reddedilir
  phone: z.string().regex(/^(0[234]\d{9}|0850\d{7}|444\d{4})$/).nullable(),
  website: z.url({ protocol: /^https?$/ }).max(255).nullable(),
  email: z.email().max(254).nullable(),
  score: z.number().int().min(0).max(600),
  sources: z.array(z.string().max(40)).max(8),
});
export const batchSchema = z.object({ release: releaseSchema, rows: z.array(row).min(1).max(DIRECTORY_BATCH) });

/**
 * Kayıtları ekler ya da tazeler. Kaldırılmış kayda dokunmaz ve adı değişmiş hâliyle geri getirmez.
 * Aynı ilçede aynı adla onaylı üye varsa rehbere ikinci kez yazılmaz.
 */
export async function importDirectory(d: z.infer<typeof batchSchema>) {
  const cats = new Map((await db.select({ id: s.categories.id, slug: s.categories.slug }).from(s.categories)).map((c) => [c.slug, c.id]));
  const dist = new Map((await db.select({ id: s.districts.id, slug: s.districts.slug, cityId: s.districts.cityId }).from(s.districts)).map((x) => [`${x.cityId}/${x.slug}`, x.id]));
  const removed = new Set(
    [...(await db.execute<{ source_id: string }>(sql`select source_id from directory_firms where status = 'removed' and source_id in (${sql.join(d.rows.map((r) => sql`${r.sourceId}`), sql`, `)})`))].map((r) => r.source_id),
  );
  const members = new Set((await db.select({ name: s.businesses.displayName, d: s.businesses.districtId }).from(s.businesses).where(eq(s.businesses.status, "approved"))).map((b) => `${b.d}/${slugify(b.name)}`));
  const values = d.rows.flatMap((r) => {
    const categoryId = cats.get(r.category);
    const districtId = dist.get(`${r.city}/${r.district}`);
    if (!categoryId || !districtId || removed.has(r.sourceId) || members.has(`${districtId}/${slugify(r.name)}`)) return [];
    const { category: _c, city, district, ...rest } = r;
    void _c;
    return [{ ...rest, slug: `${slugify(`${r.name}-${district}`).slice(0, 180)}-${r.key.slice(0, 8)}`, categoryId, cityId: city, districtId, release: d.release }];
  });
  if (!values.length) return { written: 0, skipped: d.rows.length };
  const x = (c: string) => sql.raw(`excluded.${c}`);
  const written = await db
    .insert(s.directoryFirms)
    .values(values)
    .onConflictDoUpdate({
      target: s.directoryFirms.key,
      set: { sourceId: x("source_id"), name: x("name"), categoryId: x("category_id"), address: x("address"), phone: x("phone"), website: x("website"), email: x("email"), sources: x("sources"), score: x("score"), release: x("release") },
      setWhere: eq(s.directoryFirms.status, "listed"),
    })
    .returning({ id: s.directoryFirms.id });
  return { written: written.length, skipped: d.rows.length - written.length };
}

/**
 * Aktarma bitti: kaynakta artık olmayan kayıtlar silinir. Yarım kalmış aktarma rehberi boşaltmasın diye
 * yeni sürüm, yayındaki kaydın en az %70'ini taşımıyorsa hiçbir şey silinmez. Çiftin teklif istediği firma da silinmez.
 */
export async function finishImport(release: string) {
  const [c] = await db.execute<{ total: number; fresh: number }>(sql`select count(*)::int as total, count(*) filter (where release = ${release})::int as fresh from directory_firms where status = 'listed'`);
  const total = Number(c.total);
  const fresh = Number(c.fresh);
  const ok = fresh > 0 && fresh >= total * 0.7;
  const gone = ok ? await db.delete(s.directoryFirms).where(and(eq(s.directoryFirms.status, "listed"), isNull(s.directoryFirms.businessId), sql`${s.directoryFirms.release} <> ${release}`, sql`not exists (select 1 from directory_requests dr where dr.firm_id = directory_firms.id)`)).returning({ id: s.directoryFirms.id }) : [];
  await purgeRemovedDirectory();
  return { ok, listed: fresh, deleted: gone.length };
}

/** Kaldırılan kayıtların adı ve iletişim bilgileri süre sonunda silinir; yalnızca geri gelmesini önleyen özet kalır. */
export async function purgeRemovedDirectory(now = Date.now()) {
  await db
    .update(s.directoryFirms)
    .set({ name: "Kaldırıldı", slug: sql`'kaldirildi-' || ${s.directoryFirms.key}`, address: null, phone: null, website: null, email: null })
    .where(and(eq(s.directoryFirms.status, "removed"), sql`${s.directoryFirms.removedAt} < ${new Date(now - REMOVED_KEEP_DAYS * 864e5).toISOString()}::timestamptz`, sql`${s.directoryFirms.name} <> 'Kaldırıldı'`));
}

/**
 * Rehber kaydından gelen firma başvurusu kayda bağlanır. Kayıt, başvuru onaylanana kadar yayında kalır;
 * böylece başkasının adına yapılan başvuru firmayı rehberden düşüremez. Onaylı üyeye bağlı kayıt değişmez.
 */
export async function linkDirectoryFirm(slug: unknown, businessId: string) {
  if (!isDirectorySlug(slug)) return;
  await db
    .update(s.directoryFirms)
    .set({ businessId })
    .where(and(eq(s.directoryFirms.slug, slug), sql`(${s.directoryFirms.businessId} is null or not exists (select 1 from businesses b where b.id = ${s.directoryFirms.businessId} and b.status = 'approved'))`));
}

/**
 * Rehber sayfasından geçmeden kaydolan firmanın kaydı: önce davet bağlantısından, yoksa aynı ildeki tek eşleşen
 * telefon ya da e-postadan bulunur. Böylece bekleyen teklif talepleri kaybolmaz ve firma iki kez listelenmez.
 */
export async function matchDirectoryFirm(businessId: string, inviteCode: string | null) {
  const f = s.directoryFirms;
  const [has] = await db.select({ id: f.id }).from(f).where(eq(f.businessId, businessId)).limit(1);
  if (has) return;
  const [inv] = inviteCode ? await db.select({ firmId: s.vendorInvites.directoryFirmId }).from(s.vendorInvites).where(eq(s.vendorInvites.code, inviteCode)) : [];
  let firmId = inv?.firmId ?? null;
  if (!firmId) {
    const [b] = await db.select({ phone: s.businesses.phone, email: s.businesses.email, cityId: s.businesses.cityId }).from(s.businesses).where(eq(s.businesses.id, businessId));
    if (!b) return;
    const local = normalizePhone(b.phone)?.slice(2);
    const found = await db
      .select({ id: f.id })
      .from(f)
      .where(and(eq(f.cityId, b.cityId), eq(f.status, "listed"), isNull(f.businessId), or(eq(f.email, b.email.toLowerCase()), local ? eq(f.phone, `0${local}`) : undefined)))
      .limit(2);
    if (found.length !== 1) return;
    firmId = found[0].id;
  }
  await db.update(f).set({ businessId }).where(and(eq(f.id, firmId), isNull(f.businessId)));
}
