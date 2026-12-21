import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/public/listing";
import { LaunchEmpty } from "@/components/public/launch-empty";
import { ModelCard } from "@/components/public/model-card";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { inputClass } from "@/components/ui/form";
import { ALL_SIZES, CATALOG_CATEGORIES, isCatalogCategory, type CatalogCategory } from "@/lib/model-catalog";
import { styleGroups, styleLabel } from "@/lib/model-styles";
import { parseTRYToKurus } from "@/lib/money";
import { getViewer } from "@/server/authz";
import { getCities } from "@/server/queries/public";
import { catalogStoreCount, favoriteModelIds, listPublicModels } from "@/server/queries/models";

type SP = { searchParams: Promise<{ kategori?: string; stil?: string; kullanim?: string; beden?: string; il?: string; fiyat?: string }> };

export async function generateMetadata({ searchParams }: SP): Promise<Metadata> {
  const sp = await searchParams;
  const cat = isCatalogCategory(sp.kategori) ? sp.kategori : null;
  const filtered = Boolean(sp.stil || sp.kullanim || sp.beden || sp.il || sp.fiyat);
  const stores = await catalogStoreCount(cat ?? undefined);
  const title = cat ? `${CATALOG_CATEGORIES[cat].plural} – fiyat, beden, satılık ve kiralık` : "Gelinlik ve Damatlık Modelleri";
  return {
    title,
    description: "Doğrulanmış mağazaların gelinlik, damatlık, nişanlık ve abiye modelleri: fotoğraf, fiyat, beden ve satış/kiralama bilgisiyle. Beğendiklerinizi favorilerinize ekleyin.",
    alternates: { canonical: cat ? `/modeller?kategori=${cat}` : "/modeller" },
    // Yeterli gerçek mağaza yokken ve filtreli görünümlerde dizine eklenmez
    robots: stores < 3 || filtered ? { index: false, follow: true } : undefined,
  };
}

const chip = (on: boolean) => `inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium ${on ? "bg-plum text-white" : "bg-white ring-1 ring-line hover:bg-powder-50"}`;

export default async function ModelsPage({ searchParams }: SP) {
  const sp = await searchParams;
  const cat: CatalogCategory | undefined = isCatalogCategory(sp.kategori) ? sp.kategori : undefined;
  const groups = cat ? styleGroups(cat) : [];
  const style = cat && sp.stil && styleLabel(cat, sp.stil) ? sp.stil : undefined;
  const offer = sp.kullanim === "satilik" || sp.kullanim === "kiralik" ? sp.kullanim : undefined;
  const size = sp.beden && ALL_SIZES.includes(sp.beden) ? sp.beden : undefined;
  const cityId = sp.il && /^\d{1,2}$/.test(sp.il) ? Number(sp.il) : undefined;
  const maxPrice = sp.fiyat ? (parseTRYToKurus(sp.fiyat) ?? undefined) : undefined;
  const viewer = await getViewer();
  const [models, all, cities, favs] = await Promise.all([
    listPublicModels({ catalog: cat, style, offer, size, cityId, maxPrice, limit: 96 }),
    listPublicModels({ limit: 1 }),
    getCities(),
    viewer?.accountType === "couple" ? favoriteModelIds([viewer.id]) : Promise.resolve(new Set<string>()),
  ]);
  const loginHref = "/giris?next=/modeller";
  const canFav = viewer?.accountType === "couple";
  const q = (patch: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const cur: Record<string, string | undefined> = { kategori: cat, stil: style, kullanim: offer, beden: size, il: cityId ? String(cityId) : undefined, fiyat: sp.fiyat };
    for (const [k, v] of Object.entries({ ...cur, ...patch })) if (v) p.set(k, v);
    const s = p.toString();
    return s ? `/modeller?${s}` : "/modeller";
  };

  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Model Kataloğu", href: cat ? "/modeller" : undefined }, ...(cat ? [{ label: CATALOG_CATEGORIES[cat].plural }] : [])]} />
      <header className="max-w-3xl space-y-2">
        <h1 className="font-display text-4xl font-semibold text-plum">{cat ? CATALOG_CATEGORIES[cat].plural : "Gelinlik ve Damatlık Modelleri"}</h1>
        <p className="text-muted">Modeller, doğrulanmış mağazaların kendi yüklediği fotoğraf, fiyat ve beden bilgileriyle listelenir. Beğendiğiniz modeli favorilerinize ekleyin, mağazadan prova randevusu ve teklif isteyin.</p>
      </header>

      {all.length === 0 ? (
        <LaunchEmpty
          icon="Shirt"
          title="Mağazalar modellerini yüklemeye başladığında burada listelenir"
          text="Uydurma ürün veya fiyat göstermiyoruz. Bu sırada stil rehberimizle size yakışan siluet ve yaka tipini keşfedebilir, gelinlik mağazalarını inceleyebilirsiniz."
          actions={<><ButtonLink href="/stil/gelinlik">Gelinlik stil rehberi</ButtonLink><ButtonLink href="/kayit/isletme" variant="outline">Modellerimi yüklemek istiyorum</ButtonLink></>}
        />
      ) : (
        <>
          <nav aria-label="Kategoriler" className="flex flex-wrap gap-2">
            <Link href={q({ kategori: undefined, stil: undefined })} className={chip(!cat)}>Tümü</Link>
            {(Object.keys(CATALOG_CATEGORIES) as CatalogCategory[]).map((k) => (
              <Link key={k} href={q({ kategori: k, stil: undefined })} className={chip(cat === k)}>{CATALOG_CATEGORIES[k].label}</Link>
            ))}
          </nav>

          <form method="get" action="/modeller" className="grid gap-3 rounded-2xl border border-line bg-white p-4 sm:grid-cols-2 lg:grid-cols-6">
            {cat && <input type="hidden" name="kategori" value={cat} />}
            {cat && groups.length > 0 && (
              <label className="text-sm lg:col-span-2">
                <span className="mb-1 block font-medium text-ink">Stil</span>
                <select name="stil" defaultValue={style ?? ""} className={inputClass}>
                  <option value="">Tüm stiller</option>
                  {groups.map((g) => <optgroup key={g.title} label={g.title}>{g.options.map((o) => <option key={o.slug} value={o.slug}>{o.label}</option>)}</optgroup>)}
                </select>
              </label>
            )}
            <label className="text-sm">
              <span className="mb-1 block font-medium text-ink">Satış / kiralama</span>
              <select name="kullanim" defaultValue={offer ?? ""} className={inputClass}>
                <option value="">Hepsi</option><option value="satilik">Satılık</option><option value="kiralik">Kiralık</option>
              </select>
            </label>
            <label className="text-sm">
              <span className="mb-1 block font-medium text-ink">Beden</span>
              <select name="beden" defaultValue={size ?? ""} className={inputClass}>
                <option value="">Tüm bedenler</option>
                {ALL_SIZES.map((x) => <option key={x}>{x}</option>)}
              </select>
            </label>
            <label className="text-sm">
              <span className="mb-1 block font-medium text-ink">Şehir</span>
              <select name="il" defaultValue={cityId ? String(cityId) : ""} className={inputClass}>
                <option value="">Tüm Türkiye</option>
                {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </label>
            <label className="text-sm">
              <span className="mb-1 block font-medium text-ink">En çok fiyat (₺)</span>
              <input name="fiyat" inputMode="decimal" defaultValue={sp.fiyat ?? ""} placeholder="ör. 50.000" className={inputClass} />
            </label>
            <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-6">
              <button className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-600"><Icon name="Filter" className="size-4" />Filtrele</button>
              {(style || offer || size || cityId || sp.fiyat) && <Link href={cat ? `/modeller?kategori=${cat}` : "/modeller"} className="px-3 py-2 text-sm text-muted hover:text-ink">Filtreleri temizle</Link>}
              <p className="ml-auto text-sm text-muted">{models.length} model</p>
            </div>
          </form>

          {models.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line bg-white p-8 text-center">
              <p className="font-semibold text-ink">Bu filtrelere uyan model yok</p>
              <p className="mt-1 text-sm text-muted">Beden veya fiyat filtresini genişletmeyi deneyin.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {models.map((m) => <ModelCard key={m.id} m={m} fav={favs.has(m.id)} canFav={canFav} loginHref={loginHref} />)}
            </div>
          )}
        </>
      )}

      {cat && (
        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-powder/60 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-semibold text-plum">Hangi model size yakışır?</h2>
            <p className="text-sm text-muted">Siluet, yaka ve kol tiplerini stil rehberimizde karşılaştırın.</p>
          </div>
          <ButtonLink href={`/stil/${cat}`} variant="outline">{CATALOG_CATEGORIES[cat].label} stil rehberi</ButtonLink>
        </section>
      )}
    </div>
  );
}
