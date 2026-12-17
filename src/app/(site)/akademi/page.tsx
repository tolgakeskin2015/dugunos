import Link from "next/link";
import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { contentPages } from "@/db/schema";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Breadcrumbs } from "@/components/public/listing";

export const metadata = { title: "DüğünOS Akademi", description: "Çiftler ve düğün sektörü işletmeleri için rehberler ve eğitim içerikleri.", alternates: { canonical: "/akademi" } };

export default async function AcademyPage() {
  const posts = await db.select().from(contentPages).where(and(eq(contentPages.section, "akademi"), eq(contentPages.isPublished, true))).orderBy(desc(contentPages.publishedAt));
  return (
    <div className="mx-auto max-w-[1100px] space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Akademi" }]} />
      <h1 className="font-serif text-4xl font-semibold text-plum">DüğünOS Akademi</h1>
      <p className="max-w-2xl text-muted">Çiftler için planlama rehberleri, işletmeler için dijitalleşme ve müşteri yönetimi eğitimleri.</p>
      {posts.length === 0 ? (
        <Card><EmptyState icon="GraduationCap" title="İçerikler hazırlanıyor" text="İlk rehberler ve eğitimler yakında burada yayınlanacak." /></Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {posts.map((p) => (
            <Link key={p.id} href={`/akademi/${p.slug}`}><Card className="h-full p-5 hover:shadow-[var(--shadow-card)]"><h2 className="font-semibold text-ink">{p.title}</h2>{p.excerpt && <p className="mt-1 text-sm text-muted">{p.excerpt}</p>}</Card></Link>
          ))}
        </div>
      )}
    </div>
  );
}
