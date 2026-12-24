import type { Metadata } from "next";
import Link from "next/link";
import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { inputClass } from "@/components/ui/form";
import { Breadcrumbs } from "@/components/public/listing";
import { ResultCard } from "@/components/search/result-card";
import { parseSearchParams } from "@/lib/search";
import { STYLE_HINTS, STYLE_TAGS, cleanStyleTags, matchScore, type StyleTag } from "@/lib/styles";
import { getViewer } from "@/server/authz";
import { getCategoryTree, getCities } from "@/server/queries/public";
import { searchBusinesses } from "@/server/queries/search";

type SP = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: SP): Promise<Metadata> {
  const answered = !!(await searchParams).s;
  return {
    title: "Düğün Stil Testi: Size Uygun Firmaları Bulun",
    description: "Düğününüzün tarzını seçin; bölgenizde o tarzda hizmet veren salon, fotoğrafçı, organizasyon ve gelinlik firmalarını nedenleriyle birlikte görün. Ücretsiz, üyelik gerekmez.",
    alternates: { canonical: "/stil-testi" },
    robots: answered ? { index: false, follow: true } : undefined,
  };
}

const MAX_PICK = 3;

export default async function StyleQuizPage({ searchParams }: SP) {
  const sp = await searchParams;
  const picked = cleanStyleTags(([] as unknown[]).concat(sp.s ?? [])).slice(0, MAX_PICK);
  // Form tarz seçilmeden gönderildiyse sessizce aynı sayfa açılmasın
  const asked = sp.kategori !== undefined || sp.il !== undefined;
  const base = parseSearchParams({ kategori: sp.kategori, il: sp.il, misafir: sp.misafir });
  const perGuestTl = Number(String(sp.kisi ?? "").replace(/\./g, ""));
  const budgetPerGuest = Number.isFinite(perGuestTl) && perGuestTl > 0 && perGuestTl < 1_000_000 ? Math.round(perGuestTl * 100) : null;
  const [tree, cities, viewer] = await Promise.all([getCategoryTree(), getCities(), getViewer()]);
  const parent = tree.find((p) => p.slug === base.kategori);
  const categoryIds = parent ? [parent.id, ...parent.children.map((c) => c.id)] : undefined;
  const city = base.il ? cities.find((c) => String(c.id) === base.il || c.slug === base.il) : undefined;

  const results = picked.length
    ? (await searchBusinesses({ ...base, misafir: undefined, sirala: "onerilen", sayfa: 1 }, { categoryIds, cityId: city?.id, anyStyles: picked })).items
        .map((r) => ({
          r,
          ...matchScore(
            { styles: picked as StyleTag[], cityId: city?.id ?? null, guestCount: base.misafir ?? null, budgetPerGuest },
            { id: r.id, styleTags: r.styleTags, cityId: city?.id ?? 0, servesCity: !!city, capacity: r.capacity, priceFrom: r.priceFrom, priceUnit: r.priceUnit, rating: r.rating, reviewCount: r.reviewCount },
          ),
        }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 12)
    : [];
  const isCouple = viewer?.accountType === "couple";
  const favs = isCouple && results.length
    ? new Set((await db.select({ id: s.favorites.targetId }).from(s.favorites).where(and(eq(s.favorites.userId, viewer!.id), eq(s.favorites.targetType, "business"), inArray(s.favorites.targetId, results.map((x) => x.r.id))))).map((x) => x.id))
    : new Set<string>();
  const searchMore = `/ara?${new URLSearchParams({ ...(base.kategori ? { kategori: base.kategori } : {}), ...(city ? { il: String(city.id) } : {}), stil: picked[0] ?? "" }).toString()}`;

  return (
    <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-8 sm:px-6 lg:px-10">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Stil testi" }]} />
      <header className="max-w-3xl space-y-2">
        <h1 className="font-display text-4xl font-semibold text-plum">Düğününüz hangi tarzda?</h1>
        <p className="text-lg text-muted">
          En fazla {MAX_PICK} tarz seçin, bölgenizi ve misafir sayınızı yazın. Size o tarzda hizmet veren firmaları, neden önerdiğimizi de göstererek listeleyelim. Ücretsiz, üyelik gerekmez.
        </p>
      </header>

      <form action="/stil-testi" method="get" className="space-y-6">
        <fieldset>
          <legend className="mb-3 font-semibold text-ink">1. Sizi en çok hangileri anlatıyor?</legend>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {(Object.keys(STYLE_TAGS) as StyleTag[]).map((k) => (
              <label key={k} className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white ring-1 ring-line transition has-[:checked]:ring-2 has-[:checked]:ring-brand">
                <input type="checkbox" name="s" value={k} defaultChecked={picked.includes(k)} className="peer absolute right-3 top-3 size-4 accent-brand" />
                <span aria-hidden className="block h-16" style={{ background: `linear-gradient(135deg, ${STYLE_HINTS[k].swatch[0]}, ${STYLE_HINTS[k].swatch[1]})` }} />
                <span className="block p-3">
                  <span className="block font-semibold text-ink">{STYLE_TAGS[k]}</span>
                  <span className="mt-1 block text-xs leading-5 text-muted">{STYLE_HINTS[k].text}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <legend className="mb-3 font-semibold text-ink">2. Ne arıyorsunuz?</legend>
          <div>
            <label htmlFor="kategori" className="mb-1.5 block text-sm font-medium">Hizmet</label>
            <select id="kategori" name="kategori" defaultValue={base.kategori ?? ""} className={inputClass}>
              <option value="">Tüm hizmetler</option>
              {tree.map((p) => <option key={p.id} value={p.slug}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="il" className="mb-1.5 block text-sm font-medium">İl</label>
            <select id="il" name="il" defaultValue={city ? String(city.id) : ""} className={inputClass}>
              <option value="">Tüm Türkiye</option>
              {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="misafir" className="mb-1.5 block text-sm font-medium">Misafir sayısı</label>
            <input id="misafir" name="misafir" type="number" min={1} max={20000} defaultValue={base.misafir ?? ""} className={inputClass} />
          </div>
          <div>
            <label htmlFor="kisi" className="mb-1.5 block text-sm font-medium">Kişi başı bütçe (₺, isteğe bağlı)</label>
            <input id="kisi" name="kisi" inputMode="numeric" defaultValue={budgetPerGuest ? String(budgetPerGuest / 100) : ""} className={inputClass} />
          </div>
        </fieldset>
        <button className="brand-gradient h-12 rounded-full px-8 font-semibold text-white">Bana uygun firmaları göster</button>
      </form>
      {asked && picked.length === 0 && (
        <p role="alert" className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">Size firma önerebilmemiz için yukarıdan en az bir tarz seçin.</p>
      )}

      {picked.length > 0 && (
        <section className="space-y-4" aria-labelledby="sonuc">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="sonuc" className="font-display text-2xl font-semibold text-plum">Tarzınıza uygun firmalar</h2>
              <p className="text-sm text-muted">
                Uyum puanı; tarz eşleşmesi, bölge, kapasite, bütçe ve doğrulanmış yorumlardan hesaplanır. Ücretli öne çıkarma yoktur. Tarz bilgisi firmaların kendi beyanıdır.
              </p>
            </div>
            <Link href={searchMore} className="text-sm font-semibold text-brand hover:underline">Tüm sonuçları aramada aç</Link>
          </div>
          {results.length === 0 ? (
            <EmptyState
              icon="Palette"
              title="Bu tarzda firma henüz yok"
              text="Bölgenizdeki firmalar tarz bilgilerini ekledikçe öneriler burada görünür. Bu arada talebinizi yazıp bölgedeki firmalardan teklif alabilirsiniz."
              action={<Link href="/panel/teklifler" className="text-sm font-semibold text-brand">Teklif talebi oluştur</Link>}
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {results.map(({ r, score, reasons }) => (
                <ResultCard
                  key={r.id}
                  r={r}
                  fav={favs.has(r.id)}
                  canFav={isCouple}
                  loginHref={`/giris?next=${encodeURIComponent("/stil-testi")}`}
                  extra={
                    <div className="rounded-xl bg-powder-50 p-3 text-sm">
                      <p className="font-semibold text-brand">%{score} uyum</p>
                      {reasons.length > 0 && <ul className="mt-1 list-disc space-y-0.5 pl-4 text-ink/80">{reasons.map((x) => <li key={x}>{x}</li>)}</ul>}
                    </div>
                  }
                />
              ))}
            </div>
          )}
        </section>
      )}
      <Card className="p-5 text-sm text-muted">
        Firmanızın tarzını eklemek mi istiyorsunuz? İşletme panelinde <span className="font-medium text-ink">Firma Ayarları → Tarz ve özellikler</span> bölümünden seçebilirsiniz.
      </Card>
    </div>
  );
}
