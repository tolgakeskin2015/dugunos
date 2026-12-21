import Link from "next/link";
import { asc, desc, eq, inArray, or } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { PackageForm, ServiceForm } from "@/components/business/catalog-forms";
import { LISTING_STATUS, MAX_PACKAGES, MAX_SERVICES, PACKAGE_TIERS, PRICE_SUFFIX, PRICING_MODELS, packageTotal } from "@/lib/catalog";
import { formatTRY } from "@/lib/money";
import { setPackageStatus, setServiceStatus } from "@/server/actions/catalog";
import { moderationHeldIds } from "@/server/queries/catalog";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Paket & Hizmet Yönetimi" };

const TABS = [
  { key: "hizmetler", label: "Hizmetler", icon: "ListChecks" },
  { key: "paketler", label: "Paketler", icon: "Gift" },
] as const;

const tl = (k: number | null | undefined) => (k === null || k === undefined ? "" : String(k / 100));

function StatusButton({ action, id, op, label, tone = "brand" }: { action: (fd: FormData) => Promise<void>; id: string; op: string; label: string; tone?: "brand" | "danger" }) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="op" value={op} />
      {tone === "danger" ? (
        <button className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700" aria-label={label} title={label}><Icon name="Trash2" className="size-4" /></button>
      ) : (
        <button className="rounded-full px-3 py-1 text-xs font-semibold text-brand ring-1 ring-brand/30 hover:bg-brand-50">{label}</button>
      )}
    </form>
  );
}

function HeldNote() {
  return (
    <span className="inline-flex basis-full items-start gap-1.5 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800">
      <Icon name="TriangleAlert" className="mt-0.5 size-3.5 shrink-0" />
      DüğünOS denetim ekibi bu kaydı yayından kaldırdı. Bildirimlerinizdeki notu düzeltip “Düzenle” ile kaydettiğinizde yeniden yayına alınır.
    </span>
  );
}

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ sekme?: string }> }) {
  const ctx = await requireBusiness();
  const { sekme } = await searchParams;
  const tab = TABS.find((t) => t.key === sekme)?.key ?? "hizmetler";
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const canPublish = ctx.business.status === "approved";
  const extra = await db.select({ id: s.businessCategories.categoryId }).from(s.businessCategories).where(eq(s.businessCategories.businessId, ctx.businessId));
  const catIds = [ctx.business.primaryCategoryId, ...extra.map((e) => e.id)];
  const [categories, services, pkgs] = await Promise.all([
    db.select({ id: s.categories.id, name: s.categories.name }).from(s.categories).where(inArray(s.categories.id, catIds)).orderBy(asc(s.categories.name)),
    db.select({ sv: s.services, category: s.categories.name }).from(s.services).innerJoin(s.categories, eq(s.categories.id, s.services.categoryId)).where(eq(s.services.businessId, ctx.businessId)).orderBy(desc(s.services.updatedAt)),
    db.select().from(s.packages).where(eq(s.packages.ownerBusinessId, ctx.businessId)).orderBy(desc(s.packages.updatedAt)),
  ]);
  const items = pkgs.length
    ? await db.select().from(s.packageItems).where(or(...pkgs.map((p) => eq(s.packageItems.packageId, p.id)))).orderBy(asc(s.packageItems.sortOrder))
    : [];
  const byPkg = new Map<string, (typeof items)[number][]>();
  for (const it of items) byPkg.set(it.packageId, [...(byPkg.get(it.packageId) ?? []), it]);
  const liveServices = services.filter((x) => x.sv.status !== "archived");
  const serviceOptions = liveServices.map(({ sv }) => ({ id: sv.id, name: sv.name, price: tl(sv.basePrice) }));
  const [heldSv, heldPk] = await Promise.all([moderationHeldIds("service", liveServices.map((x) => x.sv.id)), moderationHeldIds("package", pkgs.map((p) => p.id))]);
  const activeSv = liveServices.filter((x) => x.sv.status === "active").length;
  const activePk = pkgs.filter((p) => p.status === "active").length;

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Paket & Hizmet Yönetimi</h1>
          <p className="mt-1 text-sm text-muted">
            Hizmetleriniz arama sonuçlarındaki “başlayan fiyat” bilgisini besler; paketleriniz firma profilinizde ve{" "}
            <Link href="/paketler" className="text-brand hover:underline">Evlilik Paketleri</Link> sayfasında gerçek fiyatlarıyla listelenir.
          </p>
        </div>
        {ctx.business.status === "approved" && <Link href={`/firma/${ctx.business.slug}#paketler`} className="inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"><Icon name="ExternalLink" className="size-4" />Profilimde gör</Link>}
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        {[
          ["Yayındaki hizmet", activeSv, "ListChecks"],
          ["Taslak hizmet", liveServices.length - activeSv, "PencilLine"],
          ["Yayındaki paket", activePk, "Gift"],
          ["Taslak paket", pkgs.length - activePk, "Layers"],
        ].map(([l, v, i]) => (
          <Card key={l as string} className="flex items-center gap-3 p-4">
            <span className="grid size-10 place-items-center rounded-xl bg-powder-50"><Icon name={i as string} className="size-5 text-brand" /></span>
            <div><p className="text-xs text-muted">{l}</p><p className="text-xl font-bold text-ink">{v}</p></div>
          </Card>
        ))}
      </div>

      {!canPublish && (
        <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900"><Icon name="Info" className="mr-1 inline size-4" />İşletmeniz henüz onaylanmadı. Hizmet ve paketlerinizi şimdiden taslak olarak hazırlayabilirsiniz; onaydan sonra tek tıkla yayına alırsınız.</p>
      )}

      <nav className="flex flex-wrap gap-2" aria-label="Katalog bölümleri">
        {TABS.map((t) => (
          <Link key={t.key} href={`/isletme/urunler?sekme=${t.key}`} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium ${tab === t.key ? "bg-brand text-white" : "bg-white ring-1 ring-line hover:bg-powder-50"}`}>
            <Icon name={t.icon} className="size-4" />{t.label} ({t.key === "hizmetler" ? liveServices.length : pkgs.length})
          </Link>
        ))}
      </nav>

      {tab === "hizmetler" ? (
        <>
          {canManage && liveServices.length < MAX_SERVICES && (
            <Card>
              <CardHeader title="Yeni hizmet" icon="PlusCircle" />
              <div className="px-5 pb-5"><ServiceForm d={{}} categories={categories} canPublish={canPublish} /></div>
            </Card>
          )}
          {liveServices.length === 0 ? (
            <Card><EmptyState icon="ListChecks" title="Henüz hizmet eklemediniz" text="Sunduğunuz her hizmeti fiyat modeliyle ekleyin: kişi başı menü, saatlik çekim, sabit fiyatlı paket ya da teklifle fiyatlanan hizmet." /></Card>
          ) : (
            <Card className="divide-y divide-line">
              {liveServices.map(({ sv, category }) => {
                const st = LISTING_STATUS[sv.status] ?? LISTING_STATUS.draft;
                const weekend = (sv.priceRules as { kind?: string; amount?: number }[]).find((r) => r.kind === "weekend")?.amount;
                return (
                  <div key={sv.id} className="space-y-3 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="flex flex-wrap items-center gap-2 font-semibold text-ink">{sv.name} <Badge tone={st.tone}>{st.label}</Badge></p>
                        <p className="text-sm text-muted">
                          {category} · {PRICING_MODELS[sv.pricingModel as keyof typeof PRICING_MODELS] ?? sv.pricingModel}
                          {sv.minGuests || sv.maxGuests ? ` · ${sv.minGuests ?? 1}–${sv.maxGuests ?? "∞"} kişi` : ""}
                        </p>
                        {sv.description && <p className="mt-1 line-clamp-2 text-sm text-ink">{sv.description}</p>}
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-ink">{sv.basePrice ? `${formatTRY(sv.basePrice)}${PRICE_SUFFIX[sv.pricingModel] ?? ""}` : "Teklifle"}</p>
                        {weekend ? <p className="text-xs text-muted">Hafta sonu {formatTRY(weekend)}</p> : null}
                      </div>
                    </div>
                    {canManage && (
                      <div className="flex flex-wrap items-center gap-2">
                        {heldSv.has(sv.id) ? <HeldNote /> : sv.status === "active" ? <StatusButton action={setServiceStatus} id={sv.id} op="paused" label="Yayından al" /> : canPublish && <StatusButton action={setServiceStatus} id={sv.id} op="active" label="Yayına al" />}
                        <StatusButton action={setServiceStatus} id={sv.id} op="delete" label="Hizmeti sil" tone="danger" />
                      </div>
                    )}
                    {canManage && (
                      <details className="rounded-xl border border-line p-3">
                        <summary className="cursor-pointer text-sm text-muted">Düzenle</summary>
                        <div className="mt-3">
                          <ServiceForm
                            submitLabel="Kaydet"
                            categories={categories}
                            canPublish={canPublish}
                            d={{ id: sv.id, name: sv.name, categoryId: sv.categoryId, description: sv.description, pricingModel: sv.pricingModel, basePrice: tl(sv.basePrice), weekendPrice: tl(weekend), minGuests: sv.minGuests ? String(sv.minGuests) : "", maxGuests: sv.maxGuests ? String(sv.maxGuests) : "", status: sv.status }}
                          />
                        </div>
                      </details>
                    )}
                  </div>
                );
              })}
            </Card>
          )}
        </>
      ) : (
        <>
          {canManage && pkgs.length < MAX_PACKAGES && (
            <Card>
              <CardHeader title="Yeni paket" icon="PlusCircle" />
              <div className="px-5 pb-5"><PackageForm d={{}} services={serviceOptions} canPublish={canPublish} /></div>
            </Card>
          )}
          {pkgs.length === 0 ? (
            <Card><EmptyState icon="Gift" title="Henüz paket oluşturmadınız" text="Hizmetlerinizi bir araya getirip “Hafta içi düğün paketi” gibi hazır paketler oluşturun. Çiftler paketi profilinizden görüp doğrudan teklif ister." /></Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {pkgs.map((p) => {
                const its = byPkg.get(p.id) ?? [];
                const { total, hasUnpriced } = packageTotal(its);
                const st = LISTING_STATUS[p.status] ?? LISTING_STATUS.draft;
                return (
                  <Card key={p.id} className="flex flex-col p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-brand uppercase">{PACKAGE_TIERS[p.tier as keyof typeof PACKAGE_TIERS] ?? "Paket"}</p>
                        <h2 className="font-display text-lg font-semibold text-ink">{p.name}</h2>
                      </div>
                      <Badge tone={st.tone}>{st.label}</Badge>
                    </div>
                    <p className="mt-1 text-2xl font-bold text-plum">{total ? formatTRY(total) : "Teklifle"}{total && hasUnpriced ? " +" : ""}</p>
                    {p.description && <p className="mt-1 text-sm text-muted">{p.description}</p>}
                    <ul className="mt-3 flex-1 space-y-1 text-sm">
                      {its.map((it) => (
                        <li key={it.id} className="flex items-start justify-between gap-3"><span className="flex gap-2"><Icon name="Check" className="mt-0.5 size-4 shrink-0 text-brand" />{it.description}</span><span className="shrink-0 text-muted">{it.amount !== null ? formatTRY(it.amount) : "teklifle"}</span></li>
                      ))}
                    </ul>
                    {canManage && (
                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3">
                        {heldPk.has(p.id) ? <HeldNote /> : p.status === "active" ? <StatusButton action={setPackageStatus} id={p.id} op="draft" label="Yayından al" /> : canPublish && <StatusButton action={setPackageStatus} id={p.id} op="active" label="Yayına al" />}
                        <StatusButton action={setPackageStatus} id={p.id} op="delete" label="Paketi sil" tone="danger" />
                      </div>
                    )}
                    {canManage && (
                      <details className="mt-3 rounded-xl border border-line p-3">
                        <summary className="cursor-pointer text-sm text-muted">Düzenle</summary>
                        <div className="mt-3">
                          <PackageForm
                            submitLabel="Kaydet"
                            services={serviceOptions}
                            canPublish={canPublish}
                            d={{ id: p.id, name: p.name, tier: p.tier ?? "standart", description: p.description, status: p.status, items: its.map((it) => ({ description: it.description ?? "", amount: tl(it.amount), serviceId: it.serviceId ?? "" })) }}
                          />
                        </div>
                      </details>
                    )}
                  </Card>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
