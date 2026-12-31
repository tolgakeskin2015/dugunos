import type { Metadata } from "next";
import Link from "next/link";
import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Icon } from "@/components/ui/icon";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { inputClass } from "@/components/ui/form";
import { CityDistrictFields } from "@/components/home/district-select";
import { Breadcrumbs } from "@/components/public/listing";
import { DirectorySection } from "@/components/public/directory";
import { countDirectory, listDirectory } from "@/server/queries/directory";
import { FeaturedStrip } from "@/components/public/featured-firms";
import { ResultCard } from "@/components/search/result-card";
import { formatDate } from "@/lib/dates";
import { parseSearchParams, searchHref } from "@/lib/search";
import { GELINLIK_ATTRIBUTES, GELINLIK_SLUGS, STYLE_TAGS, type StyleTag } from "@/lib/styles";
import { getViewer } from "@/server/authz";
import { getCategoryTree, getCities } from "@/server/queries/public";
import { PAGE_SIZE, searchBusinesses } from "@/server/queries/search";

export const metadata: Metadata = { title: "İşletme Ara", robots: { index: false, follow: true }, alternates: { canonical: "/kategoriler" } };

type SP = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function SearchPage({ searchParams }: SP) {
  const rawSp = await searchParams;
  const f = parseSearchParams(rawSp);
  const cumle = typeof rawSp.cumle === "string" ? rawSp.cumle.slice(0, 300) : undefined;
  const [tree, cities, viewer] = await Promise.all([getCategoryTree(), getCities(), getViewer()]);
  const parent = tree.find((p) => p.slug === f.kategori);
  const child = tree.flatMap((p) => p.children).find((c) => c.slug === f.kategori);
  const categoryIds = parent ? [parent.id, ...parent.children.map((c) => c.id)] : child ? [child.id] : undefined;
  const city = f.il ? cities.find((c) => String(c.id) === f.il || c.slug === f.il) : undefined;
  const { items, total } = await searchBusinesses(f, { categoryIds, cityId: city?.id });
  // Üye olmayan firmalar: yalnızca bilinen bilgiye (yer, hizmet, ad) göre aranırken; tarih, fiyat ve kapasiteleri bilinmez
  const dirFilter = (f.q || categoryIds || city) && f.sayfa === 1 && !(f.tarih || f.misafir || f.fiyat || f.puan || f.stil || f.yaka || f.etek || f.kol || f.tarz) ? { q: f.q, categoryIds, cityId: city?.id, districtId: city ? f.ilce : undefined } : null;
  const [dirItems, dirTotal] = dirFilter ? await Promise.all([listDirectory(dirFilter), countDirectory(dirFilter)]) : [[], 0];
  const isCouple = viewer?.accountType === "couple";
  const favs = isCouple && items.length
    ? new Set((await db.select({ id: s.favorites.targetId }).from(s.favorites).where(and(eq(s.favorites.userId, viewer!.id), eq(s.favorites.targetType, "business"), inArray(s.favorites.targetId, items.map((i) => i.id))))).map((x) => x.id))
    : new Set<string>();
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const here = searchHref(f);
  const loginHref = `/giris?next=${encodeURIComponent(here)}`;
  const catName = (parent ?? child)?.name;
  const isGelinlik = !!f.kategori && (GELINLIK_SLUGS.includes(f.kategori) || f.kategori === "gelinlik-ve-damatlik");
  const attrChips = (["yaka", "etek", "kol", "tarz"] as const).flatMap((g) => {
    const v = f[g];
    if (!v) return [];
    const opts = GELINLIK_ATTRIBUTES[g].options as Record<string, string>;
    return [{ label: opts[v], key: g }];
  });
  const chips = [
    catName && { label: catName, key: "kategori" },
    city && { label: city.name, key: "il" },
    f.tarih && { label: formatDate(f.tarih), key: "tarih" },
    f.misafir && { label: `${f.misafir} kişi`, key: "misafir" },
    f.fiyat && { label: `≤ ${(f.fiyat / 100).toLocaleString("tr-TR")} ₺`, key: "fiyat" },
    f.puan && { label: `${f.puan}+ puan`, key: "puan" },
    f.q && { label: `“${f.q}”`, key: "q" },
    f.stil && { label: STYLE_TAGS[f.stil as StyleTag], key: "stil" },
    ...attrChips,
  ].filter(Boolean) as { label: string; key: keyof typeof f }[];

  return (
    <div className="mx-auto max-w-[1400px] space-y-6 px-4 py-8 sm:px-6 lg:px-10">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "İşletme ara" }]} />
      <h1 className="font-display text-4xl font-semibold text-plum">{catName ?? "Düğün hizmetleri"}{city ? ` · ${city.name}` : ""}</h1>
      <Card className="p-4 sm:p-5">
        <form action="/ara/cumle" method="get" className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="cumle-s" className="sr-only">Ne aradığınızı bir cümleyle yazın</label>
          <input id="cumle-s" name="s" defaultValue={cumle ?? ""} maxLength={300} className={`${inputClass} flex-1`} placeholder="Örn. Kadıköy'de 150 kişilik bahçeli mekân, kişi başı 900 TL" />
          <button className="brand-gradient h-11 shrink-0 rounded-full px-6 font-semibold text-white">Akıllı ara</button>
        </form>
        <p className="mt-2 text-xs text-muted">
          {cumle ? <>“{cumle}” cümlesinden anladıklarımız aşağıdaki filtrelere işlendi. Yanlış anladığımız bir filtreyi × ile kaldırabilirsiniz.</> : "Yeri, hizmeti, kişi sayısını, bütçeyi, tarihi ve tarzı tek cümleyle yazın; filtreleri sizin için dolduralım."}
        </p>
      </Card>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <Card className="h-fit p-5 max-lg:p-3">
          {/* Telefonda sonuçlar aşağıda kalmasın: filtreler düğmeyle açılır (JavaScript gerekmez) */}
          <input type="checkbox" id="filtre-ac" className="peer sr-only" aria-label="Filtreleri göster" />
          <label htmlFor="filtre-ac" className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-powder-50 text-sm font-semibold text-brand peer-focus-visible:ring-2 peer-focus-visible:ring-brand lg:hidden">
            <Icon name="Filter" className="size-4" /> Filtrele ve sırala{chips.length > 0 && ` (${chips.length})`}
          </label>
          <form action="/ara" method="get" className="hidden space-y-4 text-sm peer-checked:block max-lg:px-2 max-lg:pt-4 max-lg:pb-2 lg:block">
            <div>
              <label htmlFor="q" className="mb-1.5 block font-medium">Firma adı</label>
              <input id="q" name="q" defaultValue={f.q ?? ""} className={inputClass} placeholder="Örn. Kristal" />
            </div>
            <div>
              <label htmlFor="kategori" className="mb-1.5 block font-medium">Hizmet</label>
              <select id="kategori" name="kategori" defaultValue={f.kategori ?? ""} className={inputClass}>
                <option value="">Tüm hizmetler</option>
                {tree.map((p) => (
                  <optgroup key={p.id} label={p.name}>
                    <option value={p.slug}>{p.children.length ? `${p.name} (tümü)` : p.name}</option>
                    {p.children.map((c) => <option key={c.id} value={c.slug}>{c.name}</option>)}
                  </optgroup>
                ))}
              </select>
            </div>
            <CityDistrictFields
              cities={cities}
              cityName="il"
              districtName="ilce"
              defaultCity={city?.id}
              defaultDistrict={f.ilce}
              selectClass={inputClass}
              cityLabel={<label htmlFor="il" className="mb-1.5 block font-medium">İl</label>}
              districtLabel={<label htmlFor="ilce" className="mb-1.5 block font-medium">İlçe</label>}
            />
            <div>
              <label htmlFor="tarih" className="mb-1.5 block font-medium">Tarih (müsaitlik)</label>
              <input id="tarih" name="tarih" type="date" min={new Date().toISOString().slice(0, 10)} defaultValue={f.tarih ?? ""} className={inputClass} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="misafir" className="mb-1.5 block font-medium">Misafir</label>
                <input id="misafir" name="misafir" type="number" min={1} max={20000} defaultValue={f.misafir ?? ""} className={inputClass} />
              </div>
              <div>
                <label htmlFor="fiyat" className="mb-1.5 block font-medium">En fazla ₺</label>
                <input id="fiyat" name="fiyat" inputMode="numeric" defaultValue={f.fiyat ? String(f.fiyat / 100) : ""} className={inputClass} />
              </div>
            </div>
            <div>
              <label htmlFor="puan" className="mb-1.5 block font-medium">En az puan</label>
              <select id="puan" name="puan" defaultValue={f.puan ? String(f.puan) : ""} className={inputClass}>
                <option value="">Fark etmez</option>
                {[4, 3].map((p) => <option key={p} value={p}>{p} ve üzeri</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="stil" className="mb-1.5 block font-medium">Tarz</label>
              <select id="stil" name="stil" defaultValue={f.stil ?? ""} className={inputClass}>
                <option value="">Fark etmez</option>
                {Object.entries(STYLE_TAGS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
              <Link href="/stil-testi" className="mt-1 inline-block text-xs font-medium text-brand hover:underline">Tarzınızdan emin değil misiniz? Stil testi</Link>
            </div>
            {isGelinlik && (
              <fieldset className="space-y-3 rounded-xl bg-powder-50/60 p-3">
                <legend className="px-1 text-xs font-semibold uppercase tracking-wide text-muted">Gelinlik özellikleri</legend>
                {(["yaka", "etek", "kol", "tarz"] as const).map((g) => (
                  <div key={g}>
                    <label htmlFor={g} className="mb-1.5 block font-medium">{GELINLIK_ATTRIBUTES[g].label}</label>
                    <select id={g} name={g} defaultValue={f[g] ?? ""} className={inputClass}>
                      <option value="">Fark etmez</option>
                      {Object.entries(GELINLIK_ATTRIBUTES[g].options).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                  </div>
                ))}
              </fieldset>
            )}
            <div>
              <label htmlFor="sirala" className="mb-1.5 block font-medium">Sırala</label>
              <select id="sirala" name="sirala" defaultValue={f.sirala} className={inputClass}>
                <option value="onerilen">Önerilen</option>
                <option value="puan">En yüksek puan</option>
                <option value="fiyat">En düşük başlangıç fiyatı</option>
                <option value="yeni">En yeni</option>
              </select>
            </div>
            <button className="brand-gradient h-11 w-full rounded-full font-semibold text-white">Sonuçları göster</button>
            <p className="text-xs leading-5 text-muted">Sıralamada ücretli öne çıkarma yoktur. &quot;Önerilen&quot;; doğrulanmış yorum puanı, yorum sayısı ve yanıt hızına göre hesaplanır. Müsaitlik, işletmenin DüğünOS takvimine göre gösterilir.</p>
          </form>
        </Card>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold">{total.toLocaleString("tr-TR")} işletme</span>
            {chips.map((c) => (
              <Link key={c.key} href={searchHref(f, { [c.key]: undefined, ...(c.key === "il" ? { ilce: undefined } : {}), sayfa: 1 })} className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 ring-1 ring-line hover:text-brand">
                {c.label} <span aria-hidden>×</span><span className="sr-only">filtresini kaldır</span>
              </Link>
            ))}
            {(f.stil || attrChips.length > 0) && <span className="text-xs text-muted">Tarz ve model bilgisi işletmenin kendi beyanıdır.</span>}
            {(f.misafir || f.fiyat) && <span className="text-xs text-muted">Kapasite veya fiyat bilgisini girmemiş işletmeler bu filtrelerde gösterilmez.</span>}
          </div>
          {city && f.sayfa === 1 && !f.q && <FeaturedStrip city={city} total={total} categoryIds={categoryIds} />}
          {items.length === 0 && dirItems.length > 0 ? (
            <p className="rounded-2xl bg-powder-50 px-4 py-3 text-sm text-plum">Bu aramada henüz üye firma yok. Aşağıda bölgedeki firmaların adres ve iletişim bilgilerini bulabilirsiniz.</p>
          ) : items.length === 0 ? (
            <EmptyState icon="Search" title="Bu kriterlere uyan işletme bulunamadı" text="Filtreleri azaltmayı ya da yakın ilçeleri denemeyi öneririz. Dilerseniz talebinizi yazın, bölgedeki işletmeler size teklif göndersin." action={<Link href="/panel/teklifler" className="text-sm font-semibold text-brand">Teklif talebi oluştur</Link>} />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {items.map((r) => <ResultCard key={r.id} r={r} date={f.tarih} fav={favs.has(r.id)} canFav={isCouple} loginHref={loginHref} />)}
            </div>
          )}
          {pages > 1 && (
            <nav className="flex items-center justify-center gap-2 pt-2 text-sm" aria-label="Sayfalar">
              {f.sayfa > 1 && <Link href={searchHref(f, { sayfa: f.sayfa - 1 })} className="rounded-full px-4 py-2 ring-1 ring-line">Önceki</Link>}
              <span className="text-muted">{f.sayfa} / {pages}</span>
              {f.sayfa < pages && <Link href={searchHref(f, { sayfa: f.sayfa + 1 })} className="rounded-full px-4 py-2 ring-1 ring-line">Sonraki</Link>}
            </nav>
          )}
          <DirectorySection title="Henüz üye olmayan firmalar" items={dirItems} total={dirTotal} more={city && f.kategori && !f.q && dirTotal > dirItems.length ? { href: `/${city.slug}${f.ilce && dirItems[0] ? `/${dirItems[0].districtSlug}` : ""}/${f.kategori}`, label: "Tümünü gör" } : undefined} />
        </div>
      </div>
    </div>
  );
}
