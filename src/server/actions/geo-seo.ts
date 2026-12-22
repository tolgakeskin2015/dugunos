"use server";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { AuthzError, assertAdmin } from "@/server/authz";

const bool = (v: FormDataEntryValue | null) => v === "on" || v === "true";

/** Toplu SEO yayını: tüm Türkiye ya da bir ilin tüm ilçeleri. */
export async function setGeoSeoBulk(fd: FormData) {
  const { viewer } = await assertAdmin("admin.geo.manage");
  const scope = z.enum(["all", "city"]).parse(fd.get("scope"));
  const value = bool(fd.get("value"));
  if (scope === "all") {
    await db.transaction(async (tx) => {
      await tx.update(s.cities).set({ seoEnabled: value });
      await tx.update(s.districts).set({ seoEnabled: value });
    });
    await audit({ actorUserId: viewer.id, action: "geo.seo.bulk", entityType: "city", entityId: "all", metadata: { seoEnabled: value } });
  } else {
    const id = z.coerce.number().int().min(1).max(81).parse(fd.get("id"));
    await db.transaction(async (tx) => {
      if (value) await tx.update(s.cities).set({ seoEnabled: true }).where(eq(s.cities.id, id));
      await tx.update(s.districts).set({ seoEnabled: value }).where(eq(s.districts.cityId, id));
    });
    await audit({ actorUserId: viewer.id, action: "geo.seo.city_districts", entityType: "city", entityId: String(id), metadata: { seoEnabled: value } });
  }
  revalidatePath("/", "layout");
}

export async function setDistrictSeo(fd: FormData) {
  const { viewer } = await assertAdmin("admin.geo.manage");
  const id = z.coerce.number().int().positive().parse(fd.get("id"));
  const value = bool(fd.get("value"));
  await db.update(s.districts).set({ seoEnabled: value }).where(eq(s.districts.id, id));
  await audit({ actorUserId: viewer.id, action: "district.update", entityType: "district", entityId: String(id), metadata: { seoEnabled: value } });
  revalidatePath("/", "layout");
}

export async function saveGeoSeoSettings(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.geo.manage");
    const r = z.coerce.number().int().min(3, "En az 3 olmalı (3 firmadan az listeleme sayfası indekslenmez).").max(50).safeParse(fd.get("minFirms"));
    if (!r.success) return { fieldErrors: { minFirms: r.error.issues[0].message } };
    const value = { minFirms: r.data };
    await db.insert(s.siteContent).values({ key: "seo.geo", value, updatedBy: viewer.id }).onConflictDoUpdate({ target: s.siteContent.key, set: { value, updatedBy: viewer.id, updatedAt: new Date() } });
    await audit({ actorUserId: viewer.id, action: "content.update", entityType: "site_content", entityId: "seo.geo", metadata: value });
    revalidatePath("/", "layout");
    return { ok: true, message: "Ayar kaydedildi." };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}

const slugPart = z.string().regex(/^[a-z0-9-]{1,96}$/);

/** Yol gerçekten var olan bir il / ilçe / kategori sayfasını göstermeli. */
async function validatePath(path: string): Promise<string | null> {
  const parts = path.split("/");
  if (parts.length < 1 || parts.length > 3 || !parts.every((p) => slugPart.safeParse(p).success)) return "Adres il[/ilçe][/kategori] biçiminde olmalı.";
  const [city] = await db.select({ id: s.cities.id }).from(s.cities).where(eq(s.cities.slug, parts[0])).limit(1);
  if (!city) return "İl bulunamadı.";
  const district = async (slug: string) => (await db.select({ id: s.districts.id }).from(s.districts).where(and(eq(s.districts.cityId, city.id), eq(s.districts.slug, slug))).limit(1))[0];
  const category = async (slug: string) => (await db.select({ id: s.categories.id }).from(s.categories).where(and(eq(s.categories.slug, slug), eq(s.categories.isActive, true))).limit(1))[0];
  if (parts.length === 2 && !(await category(parts[1])) && !(await district(parts[1]))) return "İkinci parça bir ilçe ya da kategori olmalı.";
  if (parts.length === 3) {
    if (!(await district(parts[1]))) return "İlçe bulunamadı.";
    if (!(await category(parts[2]))) return "Kategori bulunamadı.";
  }
  return null;
}

export async function saveSeoText(_: ActionState, fd: FormData): Promise<ActionState> {
  try {
    const { viewer } = await assertAdmin("admin.content.manage");
    const parsed = z
      .object({
        path: z.string().trim().toLowerCase().min(2, "Adres girin.").max(300),
        title: z.string().trim().max(200),
        metaDescription: z.string().trim().max(320),
        intro: z.string().max(20_000),
      })
      .safeParse({ path: fd.get("path") ?? "", title: fd.get("title") ?? "", metaDescription: fd.get("metaDescription") ?? "", intro: fd.get("intro") ?? "" });
    if (!parsed.success) return { error: parsed.error.issues[0].message };
    const d = { ...parsed.data, path: parsed.data.path.replace(/^\/+|\/+$/g, "") };
    const bad = await validatePath(d.path);
    if (bad) return { fieldErrors: { path: bad } };
    if (!d.title && !d.metaDescription && !d.intro.trim()) {
      await db.delete(s.seoTexts).where(eq(s.seoTexts.path, d.path));
      await audit({ actorUserId: viewer.id, action: "seo_text.delete", entityType: "seo_text", entityId: d.path });
      revalidatePath("/", "layout");
      return { ok: true, message: "Yerel metin kaldırıldı; sayfa otomatik içerikle gösterilecek." };
    }
    const values = { title: d.title || null, metaDescription: d.metaDescription || null, intro: d.intro, updatedBy: viewer.id };
    await db.insert(s.seoTexts).values({ path: d.path, ...values }).onConflictDoUpdate({ target: s.seoTexts.path, set: { ...values, updatedAt: new Date() } });
    await audit({ actorUserId: viewer.id, action: "seo_text.save", entityType: "seo_text", entityId: d.path });
    revalidatePath("/", "layout");
    return { ok: true, message: "Yerel metin kaydedildi." };
  } catch (e) {
    if (e instanceof AuthzError) return { error: e.message };
    throw e;
  }
}
