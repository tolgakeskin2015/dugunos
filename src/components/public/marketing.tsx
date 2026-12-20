import { Icon } from "@/components/ui/icon";
import { ButtonLink } from "@/components/ui/button";

export type Feature = { id?: string; icon: string; title: string; text: string; points: string[]; status: "live" | "planned"; phase?: string };

export function Hero({ eyebrow, title, text, cta }: { eyebrow: string; title: string; text: string; cta: { label: string; href: string }[] }) {
  return (
    <section className="hero-fade border-b border-line">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-10">
        <p className="text-sm font-semibold tracking-[0.3em] text-brand uppercase">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight font-semibold text-plum sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{text}</p>
        <div className="mt-6 flex flex-wrap gap-3">{cta.map((c, i) => <ButtonLink key={c.href} href={c.href} size="lg" variant={i === 0 ? "primary" : "outline"}>{c.label}</ButtonLink>)}</div>
      </div>
    </section>
  );
}

export function FeatureList({ items }: { items: Feature[] }) {
  return (
    <section className="mx-auto grid max-w-[1200px] gap-5 px-4 py-12 sm:px-6 md:grid-cols-2 lg:px-10">
      {items.map((f) => (
        <div key={f.title} id={f.id} className="scroll-mt-24 rounded-3xl border border-line bg-white p-6 shadow-[var(--shadow-soft)]">
          <div className="flex items-center gap-3">
            <span className="grid size-12 place-items-center rounded-2xl bg-powder-50"><Icon name={f.icon} className="size-6 text-brand" /></span>
            <h2 className="text-xl font-semibold text-ink">{f.title}</h2>
            {f.status === "live" ? (
              <span className="ml-auto rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-success">Kullanımda</span>
            ) : (
              <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800"><Icon name="Clock" className="size-3.5" />Yakında{f.phase ? ` · ${f.phase}` : ""}</span>
            )}
          </div>
          <p className="mt-3 text-muted">{f.text}</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {f.points.map((p) => <li key={p} className="flex gap-2"><Icon name="Check" className="mt-0.5 size-4 shrink-0 text-brand" />{p}</li>)}
          </ul>
        </div>
      ))}
    </section>
  );
}
