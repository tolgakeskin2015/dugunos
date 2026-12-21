import { NextResponse, type NextRequest } from "next/server";
import { asc } from "drizzle-orm";
import { db } from "@/db";
import { districts } from "@/db/schema";
import { parseSentence } from "@/lib/sentence-search";
import { searchHref } from "@/lib/search";
import { getCategoryTree, getCities } from "@/server/queries/public";

/** Cümleyle arama: serbest metni filtrelere çevirip arama sayfasına yönlendirir (ücretsiz, kural tabanlı). */
export async function GET(req: NextRequest) {
  const text = (req.nextUrl.searchParams.get("s") ?? "").trim().slice(0, 300);
  const to = (path: string) => NextResponse.redirect(new URL(path, req.nextUrl.origin), 303);
  if (!text) return to("/ara");
  const [tree, cities, ds] = await Promise.all([
    getCategoryTree(),
    getCities(),
    db.select({ id: districts.id, name: districts.name, cityId: districts.cityId }).from(districts).orderBy(asc(districts.id)),
  ]);
  const categories = tree.flatMap((p) => [{ slug: p.slug, name: p.name }, ...p.children.map((c) => ({ slug: c.slug, name: c.name }))]);
  const r = parseSentence(text, { categories, cities, districts: ds });
  const cumle = `cumle=${encodeURIComponent(text)}`;
  if (!r.understood.length && !r.stil) return to(`${searchHref({ q: text.slice(0, 80) })}&${cumle}`);
  const href = searchHref({ kategori: r.kategori, il: r.il, ilce: r.ilce, misafir: r.misafir, fiyat: r.fiyat, stil: r.stil, tarih: r.tarih, sirala: "onerilen", sayfa: 1 });
  return to(`${href}${href.includes("?") ? "&" : "?"}${cumle}`);
}
