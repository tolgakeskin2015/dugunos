import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, BusinessGrid } from "@/components/public/listing";
import { FaqSection } from "@/components/public/geo-seo-blocks";
import { modelHref } from "@/components/public/model-guide";
import { GuideCard } from "@/components/public/guide";
import { Card } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { findModel, modelSearchHref, stilGorsel, type Model } from "@/content/modeller";
import { getGuide } from "@/content/rehber";
import { MIN_INDEXABLE_FIRMS } from "@/lib/seo-geo";
import { getCategoryBySlug, getCategoryTree, listPublicBusinesses } from "@/server/queries/public";
import { ModelCard } from "@/components/public/model-card";
import { isCatalogCategory } from "@/lib/model-catalog";
import { getViewer } from "@/server/authz";
import { favoriteModelIds, listPublicModels } from "@/server/queries/models";

const lowerFirst = (s: string) => s.charAt(0).toLocaleLowerCase("tr") + s.slice(1);
const list = (xs: string[]) => (xs.length > 1 ? `${xs.slice(0, -1).map(lowerFirst).join(", ")} ve ${lowerFirst(xs.at(-1)!)}` : lowerFirst(xs[0] ?? ""));

/** Modelin kendi alanlarından kurulan, sayfaya özgü SSS. */
function modelFaq(m: Model) {
  const ad = m.ad;
  return [
    { s: `${ad} kimlere yakışır?`, c: `${m.ozet.split(". ")[0]}. Özellikle ${list(m.uygun)} için uygun bir seçenektir.` },
    { s: `${ad} seçerken nelere dikkat edilmeli?`, c: m.ipucu.join(" ") },
    { s: `${ad} sunan işletmeleri nasıl bulurum?`, c: m.kategori ? "Bu mekân türündeki doğrulanmış işletmeler sayfanın firma bölümünde listelenir; şehrinize göre filtreleyip ücretsiz teklif isteyebilirsiniz." : "İşletmeler sundukları stilleri kendi profillerinde işaretler; bu sayfada yalnızca bu stili işaretlemiş doğrulanmış işletmeler görünür. Şehrinize göre filtreleyip ücretsiz teklif isteyebilirsiniz." },
  ];
}

type P = { params: Promise<{ kategori: string; model: string }> };

/** Modeli sunan işletmeler: gelinlikte profil nitelikleri, diğerlerinde tarz etiketi; alt kategoriye yönlenen modelde o kategori. */
async function loadFirms(slug: string, m: Model) {
  const target = m.kategori ?? slug;
  const cat = await getCategoryBySlug(target);
  if (!cat) return { cat: null, firms: [] };
  const tree = await getCategoryTree();
  const node = tree.find((t) => t.id === cat.id);
  const ids = node ? [node.id, ...node.children.map((c) => c.id)] : [cat.id];
  if (!m.kategori && !m.filtre && !m.stil) return { cat, firms: [] };
  const attr = m.kategori ? undefined : (Object.fromEntries(Object.entries(m.filtre ?? {}).filter(([, v]) => v)) as Record<string, string>);
  const firms = await listPublicBusinesses({ categoryIds: ids, attr, style: m.kategori ? undefined : m.stil, limit: 12 });
  return { cat, firms };
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { kategori: slug, model } = await params;
  const f = findModel(slug, model);
  if (!f) return {};
  const { firms } = await loadFirms(slug, f.m);
  const real = firms.filter((b) => !b.isDemo).length;
  return {
    title: `${f.m.ad}: Kime Yakışır, Provada Neye Bakılır?`,
    description: `${f.m.ozet.split(". ")[0]}. ${f.m.uygun[0]} için uygun mu, seçerken neye dikkat edilir; ${f.m.ad.toLocaleLowerCase("tr")} sunan doğrulanmış işletmeler.`,
    ...(stilGorsel(slug, model) ? { openGraph: { images: [stilGorsel(slug, model)!] } } : {}),
    alternates: { canonical: `/stil/${slug}/${model}` },
    // Firma listesi içeren sayfa: üçten az gerçek işletme varsa dizine eklenmez (proje kuralı); rehber metni hub sayfasında indekslenir
    robots: real >= MIN_INDEXABLE_FIRMS ? undefined : { index: false, follow: true },
  };
}

export default async function ModelPage({ params }: P) {
  const { kategori: slug, model } = await params;
  const f = findModel(slug, model);
  if (!f) notFound();
  const { k, m } = f;
  const [{ cat, firms }, baseCat, models] = await Promise.all([loadFirms(slug, m), getCategoryBySlug(slug), isCatalogCategory(slug) ? listPublicModels({ catalog: slug, style: m.slug, limit: 8 }) : Promise.resolve([])]);
  const viewer = models.length ? await getViewer() : null;
  const favs = viewer?.accountType === "couple" ? await favoriteModelIds([viewer.id]) : new Set<string>();
  if (!baseCat) notFound();
  const guide = m.rehber ? getGuide(m.rehber) : null;
  const group = k.gruplar.find((g) => g.modeller.some((x) => x.slug === m.slug));
  const siblings = (group?.modeller ?? []).filter((x) => x.slug !== m.slug);
  const searchHref = modelSearchHref(k.kategori, m);
  return (
    <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: baseCat.name, href: `/kategori/${slug}` }, { label: k.baslik, href: `/stil/${slug}` }, { label: m.ad }]} />
      <header className="flex flex-col gap-6 lg:flex-row lg:items-center">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-brand">{group?.baslik}</p>
          <h1 className="mt-1 font-display text-4xl font-semibold text-plum">{m.ad}</h1>
          <p className="mt-3 text-[17px] leading-7 text-ink/80">{m.ozet}</p>
        </div>
        {stilGorsel(slug, m.slug) && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={stilGorsel(slug, m.slug)!} alt={m.ad} className="aspect-[4/3] w-full rounded-2xl object-cover shadow-[var(--shadow-soft)] lg:w-[420px]" />
        )}
      </header>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <h2 className="mb-3 font-display text-2xl font-semibold text-plum">Kimlere ve hangi düğüne yakışır?</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink/80">{m.uygun.map((u) => <li key={u}>{u}</li>)}</ul>
        </Card>
        <Card className="p-5 sm:p-6">
          <h2 className="mb-3 font-display text-2xl font-semibold text-plum">Seçerken ve provada ipuçları</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink/80">{m.ipucu.map((u) => <li key={u}>{u}</li>)}</ul>
        </Card>
      </div>

      {guide && (
        <section aria-labelledby="model-rehber" className="space-y-3">
          <h2 id="model-rehber" className="font-display text-2xl font-semibold text-plum">Ayrıntılı rehber</h2>
          <div className="max-w-md"><GuideCard g={guide} /></div>
        </section>
      )}

      {models.length > 0 && (
        <section aria-labelledby="model-katalog" className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="model-katalog" className="font-display text-2xl font-semibold text-plum">Mağazalardaki {lowerFirst(m.ad)} modelleri</h2>
              <p className="mt-1 text-sm text-muted">Mağazaların bu stille etiketleyip fotoğraf ve fiyatıyla yüklediği modeller.</p>
            </div>
            <Link href={`/modeller?kategori=${slug}&stil=${m.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">Tüm modeller <Icon name="ArrowRight" className="size-4" /></Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">{models.map((x) => <ModelCard key={x.id} m={x} fav={favs.has(x.id)} canFav={viewer?.accountType === "couple"} loginHref={`/giris?next=/stil/${slug}/${m.slug}`} />)}</div>
        </section>
      )}

      <section aria-labelledby="model-firmalar" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="model-firmalar" className="font-display text-2xl font-semibold text-plum">{m.kategori && cat ? `${cat.name} işletmeleri` : `${m.ad} sunan işletmeler`}</h2>
            <p className="mt-1 text-sm text-muted">{m.kategori ? "Bu mekân türündeki doğrulanmış işletmeler." : "İşletmelerin kendi profilinde işaretlediği modellere ve tarzlara göre listelenir."}</p>
          </div>
          <Link href={searchHref} className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline">Şehrinize göre filtreleyin <Icon name="ArrowRight" className="size-4" /></Link>
        </div>
        <BusinessGrid
          items={firms}
          emptyTitle={`${m.ad} sunan ilk işletmeler yolda`}
          emptyText="Yalnızca belgeleri doğrulanmış işletmeleri listeleriz. Ücretsiz planınızı oluşturun; bu modeli sunan işletmeler katıldığında teklif isteyebilirsiniz."
        />
      </section>

      {siblings.length > 0 && (
        <section aria-labelledby="diger-modeller" className="space-y-3">
          <h2 id="diger-modeller" className="font-display text-2xl font-semibold text-plum">Diğer {group?.baslik.toLocaleLowerCase("tr")}</h2>
          <ul className="flex flex-wrap gap-2">
            {siblings.map((x) => (
              <li key={x.slug}><Link href={modelHref(k, x)} className="inline-block rounded-full bg-white px-3 py-1.5 text-sm text-ink ring-1 ring-line hover:text-brand">{x.ad}</Link></li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-powder/60 p-6 sm:flex-row sm:items-center">
        <p className="text-sm text-ink/80">Tüm {k.kisa}, vücut tipi önerileri ve sık sorulan sorular tek sayfada.</p>
        <ButtonLink href={`/stil/${slug}`} variant="outline">{k.baslik} rehberi</ButtonLink>
      </section>

      {/* Sayfaya özgü sorular: aynı SSS bloğu birden çok sayfada tekrar etmesin */}
      <FaqSection title={`${m.ad} hakkında sorular`} items={modelFaq(m)} />
    </div>
  );
}
