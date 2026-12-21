import type { Metadata } from "next";
import Link from "next/link";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { contentPages } from "@/db/schema";
import { ACADEMY, ACADEMY_CATEGORIES, getAcademyArticle, type AcademyCategory } from "@/content/akademi";
import { AcademyGrid, BusinessCtaBox } from "@/components/public/academy";
import { JsonLd } from "@/components/public/guide";
import { Card } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/public/listing";
import { env } from "@/lib/env";

const TITLE = "DüğünOS Akademi: Düğün İşletmeleri İçin Eğitim Yazıları";
const DESCRIPTION = "Düğün salonu, fotoğrafçı, gelinlik ve organizasyon firmaları için teklif hazırlama, müşteri iletişimi, yorum yönetimi, fiyatlandırma, sözleşme, kapora ve KVKK rehberleri.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/akademi" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/akademi" },
};

export default async function AcademyPage() {
  // Yöneticinin panelden eklediği akademi yazıları (koddaki yazılarla aynı slug'ı taşıyanlar atlanır)
  const posts = (await db.select().from(contentPages).where(and(eq(contentPages.section, "akademi"), eq(contentPages.isPublished, true))).orderBy(desc(contentPages.publishedAt))).filter((p) => !getAcademyArticle(p.slug));
  const base = env.APP_URL;
  const cats = Object.keys(ACADEMY_CATEGORIES) as AcademyCategory[];
  return (
    <div className="mx-auto max-w-[1200px] space-y-8 px-4 py-8 sm:px-6">
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "CollectionPage", name: "DüğünOS Akademi", description: DESCRIPTION, url: `${base}/akademi`, inLanguage: "tr-TR", mainEntity: { "@type": "ItemList", itemListElement: ACADEMY.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${base}/akademi/${a.slug}`, name: a.title })) } },
        ]}
      />
      <div className="space-y-4">
        <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Akademi" }]} />
        <h1 className="font-display text-4xl font-semibold text-plum">DüğünOS Akademi</h1>
        <p className="max-w-3xl text-muted">Düğün sektöründeki işletmeler için uygulanabilir rehberler: Çiftlerin kabul ettiği teklifi nasıl hazırlarsınız, mesajlara nasıl hızlı yanıt verirsiniz, yorumları nasıl yönetirsiniz? Fiyatlandırmadan sözleşmeye, kaporadan KVKK&apos;ya kadar işinizi büyütürken ihtiyacınız olan bilgiler.</p>
        <nav aria-label="Akademi bölümleri" className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <a key={c} href={`#${c}`} className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-ink ring-1 ring-line hover:text-brand">{ACADEMY_CATEGORIES[c].label}</a>
          ))}
        </nav>
      </div>

      {cats.map((c, i) => (
        <section key={c} id={c} aria-labelledby={`${c}-baslik`} className="scroll-mt-24 space-y-4">
          <div>
            <h2 id={`${c}-baslik`} className="font-display text-2xl font-semibold text-plum">{ACADEMY_CATEGORIES[c].label}</h2>
            <p className="text-sm text-muted">{ACADEMY_CATEGORIES[c].description}</p>
          </div>
          <AcademyGrid items={ACADEMY.filter((a) => a.category === c)} priorityFirst={i === 0} />
        </section>
      ))}

      {posts.length > 0 && (
        <section aria-labelledby="diger-baslik" className="space-y-4">
          <h2 id="diger-baslik" className="font-display text-2xl font-semibold text-plum">Diğer yazılar</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {posts.map((p) => (
              <Link key={p.id} href={`/akademi/${p.slug}`}><Card className="h-full p-5 hover:shadow-[var(--shadow-card)]"><h3 className="font-semibold text-ink">{p.title}</h3>{p.excerpt && <p className="mt-1 text-sm text-muted">{p.excerpt}</p>}</Card></Link>
            ))}
          </div>
        </section>
      )}

      <Link href="/rehber" className="block"><Card className="flex items-center justify-between gap-4 p-5 hover:shadow-[var(--shadow-card)]"><span><span className="block font-semibold text-plum">Gelin ve damat adayları için Düğün Rehberi</span><span className="text-sm text-muted">Nikâh belgeleri, düğün hazırlık listesi, gelinlik, kız isteme, çeyiz ve daha fazlası.</span></span><span className="shrink-0 text-sm font-semibold text-brand">Rehbere git</span></Card></Link>
      <BusinessCtaBox />
    </div>
  );
}
