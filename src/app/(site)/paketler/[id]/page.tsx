import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Breadcrumbs } from "@/components/public/listing";
import { PackageCard, PackagePrice } from "@/components/public/package-card";
import { Card, CardHeader } from "@/components/ui/card";
import { DemoBadge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { formatTRY } from "@/lib/money";
import { PACKAGE_TIERS } from "@/lib/catalog";
import { currentPriceRow, fieldText, formatMoney, formatRange, getKind } from "@/lib/package-kinds";
import { getOwnPackagePreview, getPublicPackage, listPublicPackages } from "@/server/queries/catalog";
import { getViewer } from "@/server/authz";
import { shareImage } from "@/lib/share-image";
import { mediaImg } from "@/lib/media-variants";

type P = { params: Promise<{ id: string }> };
/** Yayındaki paket herkese; taslak/yayından alınmış paket yalnızca işletmenin kendi üyelerine önizleme olarak açılır. */
const load = cache(async (id: string) => {
  const pub = await getPublicPackage(id);
  if (pub) return { ...pub, preview: null as null | string };
  const viewer = await getViewer();
  const own = viewer ? await getOwnPackagePreview(id, viewer.id) : null;
  return own ? { ...own, preview: own.status } : null;
});

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await load((await params).id);
  if (!p) return { title: "Paket bulunamadı" };
  const price = p.price.amount ? ` · ${formatMoney(p.price.amount, p.price.currency)}${p.price.from ? "'den başlayan" : ""}` : "";
  return {
    title: `${p.name} – ${p.businessName}`,
    description: (p.description ?? `${p.businessName} (${p.city}) ${getKind(p.kind).label.toLocaleLowerCase("tr")} paketi${price}.`).slice(0, 160),
    alternates: { canonical: `/paketler/${p.id}` },
    ...shareImage(p.image),
    robots: p.isDemo || p.preview ? { index: false } : undefined,
  };
}

function Facts({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
      {items.map((f) => (
        <div key={f.label} className="bg-white px-4 py-3">
          <dt className="text-xs text-muted">{f.label}</dt>
          <dd className="mt-0.5 text-sm font-medium text-ink">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function PackagePage({ params }: P) {
  const p = await load((await params).id);
  if (!p) notFound();
  const kind = getKind(p.kind);
  const d = p.details;
  const sectionFacts = kind.sections.map((s) => ({ ...s, facts: s.fields.map((f) => ({ label: f.label, value: fieldText(f, d.fields[f.key]) })).filter((x): x is { label: string; value: string } => Boolean(x.value)) }));
  const priced = d.prices.length > 0;
  const now = currentPriceRow(d.prices);
  const cols = new Set(kind.pricing.columns);
  const showDates = cols.has("dates") && d.prices.some((r) => r.start || r.end);
  const showDays = cols.has("days") && d.prices.some((r) => r.days);
  const showSession = cols.has("session") && d.prices.some((r) => r.session);
  const lists = kind.lists.map((l) => ({ ...l, items: d.lists[l.key] ?? [] })).filter((l) => l.items.length);
  const legacyItems = !p.kind || kind.itemized ? p.items : [];
  const terms = kind.terms.map((t) => ({ ...t, text: d.terms[t.key] })).filter((t) => t.text);
  const others = (await listPublicPackages({ businessId: undefined, kind: p.kind ?? undefined, limit: 7 })).filter((x) => x.id !== p.id).slice(0, 3);
  // Pakete fotoğraf eklenmemişse listede görünen firma fotoğrafı burada da gösterilir
  const [cover, ...rest] = d.photos.length ? d.photos : p.image ? [{ id: p.image, label: p.businessName }] : [];

  return (
    <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Evlilik Paketleri", href: "/paketler" }, { label: p.name }]} />

      {p.preview && (
        <div className="flex flex-col gap-3 rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2"><Icon name="Eye" className="mt-0.5 size-4 shrink-0" /><span><strong>Önizleme:</strong> Bu paket {p.preview === "active" ? "henüz herkese açık değil (işletmeniz onay bekliyor)" : "şu an yayında değil"}. Bu sayfayı yalnızca işletmenizin ekibi görüyor.</span></p>
          <Link href={`/isletme/urunler?sekme=paketler`} className="shrink-0 rounded-full bg-plum px-4 py-1.5 text-center text-xs font-semibold text-white hover:bg-plum-800">Paketlerime dön ve yayına al</Link>
        </div>
      )}

      <header className="space-y-2">
        <p className="inline-flex items-center gap-1.5 rounded-full bg-powder-50 px-3 py-1 text-xs font-semibold text-plum"><Icon name={kind.icon} className="size-3.5" />{p.kind ? kind.label : "Paket"}{p.tier ? ` · ${PACKAGE_TIERS[p.tier as keyof typeof PACKAGE_TIERS] ?? ""}` : ""}</p>
        <h1 className="flex flex-wrap items-center gap-3 font-display text-3xl font-semibold text-plum sm:text-4xl">{p.name} {p.isDemo && <DemoBadge />}</h1>
        <p className="text-muted"><Link href={`/firma/${p.businessSlug}`} className="font-medium text-ink hover:text-brand">{p.businessName}</Link> · {p.category}, {p.city}</p>
      </header>

      {cover && (
        <div className={rest.length ? "grid gap-2 md:h-[440px] md:grid-cols-[2fr_1fr] md:grid-rows-1" : ""}>
          <a href={`/api/v1/media/${cover.id}`} target="_blank" rel="noopener" className={`relative block overflow-hidden rounded-2xl ${rest.length ? "aspect-[16/10] md:aspect-auto" : "aspect-[16/9] max-h-[480px] w-full"}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...mediaImg(cover.id, "(min-width: 768px) 770px, 100vw")} alt={`${p.name} – ${cover.label}`} className="absolute inset-0 size-full object-cover" />
          </a>
          {rest.length > 0 && (
            <div className={`grid grid-cols-2 gap-2 md:grid-cols-1 ${rest.length > 1 ? "md:grid-rows-2" : "md:grid-rows-1"}`}>
              {rest.slice(0, 2).map((ph, i) => (
                <a key={ph.id} href={`/api/v1/media/${ph.id}`} target="_blank" rel="noopener" className="relative block aspect-[16/10] overflow-hidden rounded-2xl md:aspect-auto">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img {...mediaImg(ph.id, "(min-width: 768px) 385px, 50vw")} alt={`${p.name} – ${ph.label}`} className="absolute inset-0 size-full object-cover" />
                  {i === 1 && rest.length > 2 && <span className="absolute inset-0 grid place-items-center bg-ink/45 text-sm font-semibold text-white">+{rest.length - 2} fotoğraf</span>}
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-5">
          {p.description && (
            <Card className="p-5"><p className="text-[15px] leading-relaxed whitespace-pre-line text-ink">{p.description}</p></Card>
          )}

          {sectionFacts.filter((s) => s.facts.length).map((s) => (
            <Card key={s.title}>
              <CardHeader title={s.title} icon={s.icon} />
              <div className="px-5 pb-5"><Facts items={s.facts} /></div>
            </Card>
          ))}

          {priced && (
            <Card id="fiyatlar">
              <CardHeader title={kind.pricing.title} icon="Tags" />
              <div className="overflow-x-auto px-5 pb-2">
                <table className="w-full min-w-[480px] text-sm">
                  <thead>
                    <tr className="border-b border-line text-left text-xs text-muted">
                      <th className="py-2 pr-3 font-medium">Seçenek</th>
                      {showDates && <th className="py-2 pr-3 font-medium">Tarih aralığı</th>}
                      {showDays && <th className="py-2 pr-3 font-medium">Gün</th>}
                      {showSession && <th className="py-2 pr-3 font-medium">Seans</th>}
                      <th className="py-2 text-right font-medium">Fiyat <span className="font-normal">· {d.basis.toLocaleLowerCase("tr")}</span></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {d.prices.map((r, i) => (
                      <tr key={i} className={r === now ? "bg-powder-50" : ""}>
                        <td className="py-3 pr-3 align-top">
                          <p className="font-medium text-ink">{r.label} {r === now && <span className="ml-1 rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold text-white">Şu an geçerli</span>}</p>
                          {r.note && <p className="text-xs text-muted">{r.note}</p>}
                        </td>
                        {showDates && <td className="py-3 pr-3 align-top text-ink">{formatRange(r.start, r.end) ?? "Tüm yıl"}</td>}
                        {showDays && <td className="py-3 pr-3 align-top text-ink">{r.days ?? "—"}</td>}
                        {showSession && <td className="py-3 pr-3 align-top text-ink">{r.session ?? "—"}</td>}
                        <td className="py-3 text-right align-top font-bold whitespace-nowrap text-plum">{r.price ? formatMoney(r.price, d.currency) : "Teklifle"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="border-t border-line px-5 py-3 text-xs text-muted">Fiyatlar işletme tarafından girilir. Kesin fiyat tarih, kişi sayısı ve kapsama göre teklifte netleşir.</p>
            </Card>
          )}

          {legacyItems.length > 0 && (
            <Card>
              <CardHeader title="Paket kalemleri" icon="ListChecks" />
              <ul className="divide-y divide-line px-5 pb-3 text-sm">
                {legacyItems.map((it, i) => (
                  <li key={i} className="flex items-start justify-between gap-3 py-2.5"><span className="flex gap-2 text-ink"><Icon name="Check" className="mt-0.5 size-4 shrink-0 text-brand" />{it.description}</span><span className="shrink-0 text-muted">{it.amount !== null ? formatTRY(it.amount) : "teklifle"}</span></li>
                ))}
              </ul>
            </Card>
          )}

          {d.hotels.length > 0 && (
            <Card>
              <CardHeader title="Oteller ve konaklama" icon="BedDouble" />
              <ul className="grid gap-3 px-5 pb-5 sm:grid-cols-2">
                {d.hotels.map((h, i) => (
                  <li key={i} className="rounded-xl border border-line p-4">
                    <p className="font-semibold text-ink">{h.name}{h.stars && <span className="ml-2 text-sm text-warning" aria-label={`${h.stars} yıldız`}>{"★".repeat(Number(h.stars))}</span>}</p>
                    <p className="mt-1 text-sm text-muted">{[h.location, h.nights && `${h.nights} gece`, h.room, h.board].filter(Boolean).join(" · ")}</p>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {d.itinerary.length > 0 && (
            <Card>
              <CardHeader title="Gün gün program" icon="Route" />
              <ol className="relative space-y-5 px-5 pb-5 before:absolute before:top-2 before:bottom-6 before:left-[35px] before:w-px before:bg-line">
                {d.itinerary.map((x, i) => (
                  <li key={i} className="relative flex gap-4">
                    <span className="z-[1] grid size-8 shrink-0 place-items-center rounded-full bg-plum text-xs font-bold text-white">{i + 1}</span>
                    <div className="min-w-0 pt-1">
                      <p className="font-semibold text-ink">{i + 1}. gün · {x.title}</p>
                      {x.text && <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-muted">{x.text}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </Card>
          )}

          {(lists.length > 0 || d.extras.length > 0) && (
            <Card>
              <CardHeader title="Pakete neler dahil?" icon="CircleCheck" />
              <div className="grid gap-6 px-5 pb-5 md:grid-cols-2">
                {lists.map((l) => (
                  <div key={l.key}>
                    <p className="mb-2 text-sm font-semibold text-ink">{l.label}</p>
                    <ul className="space-y-1.5 text-sm">
                      {l.items.map((x, i) => (
                        <li key={i} className="flex gap-2 text-ink"><Icon name={l.key === "excluded" ? "CircleX" : l.key === "menu" ? "UtensilsCrossed" : "CircleCheck"} className={`mt-0.5 size-4 shrink-0 ${l.key === "excluded" ? "text-muted" : "text-brand"}`} />{x}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                {d.extras.length > 0 && (
                  <div className="md:col-span-2">
                    <p className="mb-2 text-sm font-semibold text-ink">{kind.extras?.label ?? "Ek hizmetler"}</p>
                    <ul className="flex flex-wrap gap-2">{d.extras.map((x) => <li key={x} className="inline-flex items-center gap-1 rounded-full bg-powder-50 px-3 py-1 text-[13px] text-plum"><Icon name="Sparkles" className="size-3.5" />{x}</li>)}</ul>
                  </div>
                )}
              </div>
            </Card>
          )}

          {rest.length > 2 && (
            <Card id="fotograflar">
              <CardHeader title="Fotoğraflar" icon="Image" />
              <div className="grid grid-cols-2 gap-2 px-5 pb-5 sm:grid-cols-3">
                {d.photos.map((ph) => (
                  <a key={ph.id} href={`/api/v1/media/${ph.id}`} target="_blank" rel="noopener" className="group relative block overflow-hidden rounded-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img {...mediaImg(ph.id, "(min-width: 768px) 385px, 50vw")} alt={`${p.name} – ${ph.label}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                    <span className="absolute bottom-2 left-2 rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-medium text-ink">{ph.label}</span>
                  </a>
                ))}
              </div>
            </Card>
          )}

          {terms.length > 0 && (
            <Card>
              <CardHeader title="Koşullar" icon="ScrollText" />
              <div className="space-y-4 px-5 pb-5">
                {terms.map((t) => (
                  <div key={t.key}>
                    <p className="text-sm font-semibold text-ink">{t.label}</p>
                    <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-muted">{t.text}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Card className="space-y-4 p-5">
            <PackagePrice p={p} size="lg" />
            {now && <p className="rounded-lg bg-powder-50 px-3 py-2 text-xs text-plum">Bugün geçerli dönem: <strong>{now.label}</strong></p>}
            <Link href={`/firma/${p.businessSlug}#teklif-al`} className="flex w-full items-center justify-center gap-1.5 rounded-full bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-600">
              Bu paket için teklif iste <Icon name="ArrowRight" className="size-4" />
            </Link>
            <ul className="space-y-1.5 text-xs text-muted">
              <li className="flex gap-2"><Icon name="ShieldCheck" className="size-4 shrink-0 text-success" />DüğünOS onaylı işletme</li>
              <li className="flex gap-2"><Icon name="MessageSquare" className="size-4 shrink-0 text-brand" />Teklif ve mesajlaşma DüğünOS üzerinden, ücretsiz</li>
            </ul>
          </Card>
          <Card className="p-5">
            <p className="text-xs text-muted">Paketi sunan işletme</p>
            <Link href={`/firma/${p.businessSlug}`} className="mt-1 block font-semibold text-ink hover:text-brand">{p.businessName}</Link>
            <p className="text-sm text-muted">{p.category} · {p.city}</p>
            <Link href={`/firma/${p.businessSlug}#paketler`} className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline">Tüm paketlerini gör <Icon name="ChevronRight" className="size-4" /></Link>
          </Card>
        </aside>
      </div>

      {others.length > 0 && (
        <section className="space-y-4 pt-4">
          <h2 className="font-display text-2xl font-semibold text-plum">Benzer paketler</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{others.map((o) => <PackageCard key={o.id} p={o} />)}</div>
        </section>
      )}
    </div>
  );
}
