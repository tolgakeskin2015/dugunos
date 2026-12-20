import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/public/listing";
import { GuideGrid, JsonLd, PlanCtaBox } from "@/components/public/guide";
import { getGuide, type Guide } from "@/content/rehber";
import type { Tool } from "@/content/araclar";
import { env } from "@/lib/env";

export function ToolPage({ tool, intro, children }: { tool: Tool; intro: string; children: ReactNode }) {
  const base = env.APP_URL;
  const related = tool.related.map(getGuide).filter((g): g is Guide => !!g);
  return (
    <div className="mx-auto max-w-[1100px] space-y-8 px-4 py-8 sm:px-6">
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "WebApplication", name: tool.title, url: `${base}/araclar/${tool.slug}`, description: tool.description, applicationCategory: "LifestyleApplication", operatingSystem: "Web", inLanguage: "tr-TR", offers: { "@type": "Offer", price: "0", priceCurrency: "TRY" } },
          { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Ana Sayfa", item: `${base}/` }, { "@type": "ListItem", position: 2, name: "Ücretsiz araçlar", item: `${base}/araclar` }, { "@type": "ListItem", position: 3, name: tool.title }] },
          { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: tool.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        ]}
      />
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Ücretsiz araçlar", href: "/araclar" }, { label: tool.title }]} />
      <header className="max-w-3xl space-y-2">
        <h1 className="font-display text-4xl font-semibold text-plum">{tool.title}</h1>
        <p className="text-muted">{intro}</p>
      </header>
      {children}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-semibold text-plum">Sık sorulan sorular</h2>
        <div className="space-y-2">
          {tool.faq.map((f) => (
            <details key={f.q} className="rounded-2xl border border-line bg-white p-4">
              <summary className="cursor-pointer font-medium text-ink">{f.q}</summary>
              <p className="mt-2 text-[15px] text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      {related.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-display text-2xl font-semibold text-plum">İlgili rehberler</h2>
          <GuideGrid items={related} />
        </section>
      )}
      <PlanCtaBox />
    </div>
  );
}
