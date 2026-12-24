import Link from "next/link";
import { Breadcrumbs } from "@/components/public/listing";
import { Card } from "@/components/ui/card";
import { LEGAL_TEXTS } from "@/content/yasal";

export const metadata = {
  title: "Yasal Metinler",
  description: "DüğünOS'un kişisel veri, çerez, kullanım koşulları, işletme sözleşmesi ve ticari ileti metinleri.",
  alternates: { canonical: "/yasal" },
};

export default function LegalIndex() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Yasal Metinler" }]} />
      <h1 className="font-display text-3xl font-semibold text-plum sm:text-4xl">Yasal Metinler</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {LEGAL_TEXTS.map((t) => (
          <Card key={t.slug} className="p-5">
            <h2 className="font-semibold text-ink"><Link href={`/yasal/${t.slug}`} className="hover:text-brand">{t.title}</Link></h2>
            <p className="mt-1 text-sm text-muted">{t.summary}</p>
            <Link href={`/yasal/${t.slug}`} className="mt-3 inline-block text-sm font-semibold text-brand hover:underline" aria-label={`${t.title} metnini oku`}>Metni oku</Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
