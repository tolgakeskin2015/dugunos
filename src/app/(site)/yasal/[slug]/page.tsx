import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/public/listing";
import { Markdown, tableOfContents } from "@/components/public/markdown";
import { legalText } from "@/content/yasal";
import { formatDate } from "@/lib/dates";
import { LEGAL_VERSION } from "@/lib/legal";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const t = legalText((await params).slug);
  if (!t) return {};
  return { title: t.title, description: t.summary, alternates: { canonical: `/yasal/${t.slug}` } };
}

export default async function Page({ params }: P) {
  const t = legalText((await params).slug);
  if (!t) notFound();
  const toc = tableOfContents(t.body);
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Yasal Metinler", href: "/yasal" }, { label: t.title }]} />
      <h1 className="font-display text-3xl font-semibold text-balance text-plum sm:text-4xl">{t.title}</h1>
      <p className="text-sm text-muted">Yürürlük tarihi: {formatDate(LEGAL_VERSION)}</p>
      <details className="rounded-2xl border border-line bg-white px-5 py-4 text-sm">
        <summary className="cursor-pointer font-semibold text-ink">İçindekiler</summary>
        <ul className="mt-3 space-y-1.5">
          {toc.map((x) => (
            <li key={x.id}><a href={`#${x.id}`} className="text-brand hover:underline">{x.label}</a></li>
          ))}
        </ul>
      </details>
      <Markdown source={t.body} />
    </article>
  );
}
