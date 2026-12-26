import { formatDate } from "@/lib/dates";
import Link from "next/link";
import { asc, desc, eq, inArray, or } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { ServiceForm } from "@/components/business/catalog-forms";
import { PackageEditor, type EditorDefaults } from "@/components/business/package-editor";
import { LISTING_STATUS, MAX_PACKAGES, MAX_SERVICES, PACKAGE_TIERS, PRICE_SUFFIX, PRICING_MODELS } from "@/lib/catalog";
import { formatMoney, getKind, kindForCategory, packageHighlights, packagePrice, readDetails, type PackageKind } from "@/lib/package-kinds";
import { directUploadsEnabled } from "@/server/storage";
import { isCatalogCategory } from "@/lib/model-catalog";
import { ModelsTab } from "./models-tab";
import { formatTRY } from "@/lib/money";
import { setPackageStatus, setServiceStatus } from "@/server/actions/catalog";
import { moderationHeldIds } from "@/server/queries/catalog";
import { quoteFormOf } from "@/server/queries/profession";
import { requireBusiness } from "@/server/authz";
import { mediaImg } from "@/lib/media-variants";

export const metadata = { title: "Paket & Hizmet Yönetimi" };

const TABS = [
  { key: "hizmetler", label: "Hizmetler", icon: "ListChecks" },
  { key: "paketler", label: "Paketler", icon: "Gift" },
  { key: "modeller", label: "Model Kataloğu", icon: "Shirt" },
] as const;

const tl = (k: number | null | undefined) => (k === null || k === undefined ? "" : String(k / 100));

function StatusButton({ action, id, op, label, tone = "brand" }: { action: (fd: FormData) => Promise<void>; id: string; op: string; label: string; tone?: "brand" | "danger" | "primary" | "muted" }) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="op" value={op} />
      {tone === "danger" ? (
        <button className="rounded-full p-1.5 text-muted hover:bg-red-50 hover:text-red-700" aria-label={label} title={label}><Icon name="Trash2" className="size-4" /></button>
      ) : tone === "primary" ? (
        <button className="inline-flex items-center gap-1 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white hover:bg-brand-600"><Icon name="Send" className="size-3.5" />{label}</button>
      ) : tone === "muted" ? (
        <button className="rounded-full px-3 py-1 text-xs font-medium text-muted ring-1 ring-line hover:bg-ivory hover:text-ink">{label}</button>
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

export default async function CatalogPage({ searchParams }: { searchParams: Promise<{ sekme?: string; yeni?: string; duzenle?: string; model?: string }> }) {
  const ctx = await requireBusiness();
  const { sekme, yeni, duzenle, model } = await searchParams;
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const canPublish = ctx.business.status === "approved";
  const people = !!(await quoteFormOf(ctx.business)).people?.guests;
  const extra = await db.select({ id: s.businessCategories.categoryId }).from(s.businessCategories).where(eq(s.businessCategories.businessId, ctx.businessId));
  const catIds = [ctx.business.primaryCategoryId, ...extra.map((e) => e.id)];
  const [categories, services, pkgs] = await Promise.all([
    db.select({ id: s.categories.id, name: s.categories.name, slug: s.categories.slug, moduleKey: s.categories.moduleKey }).from(s.categories).where(inArray(s.categories.id, catIds)).orderBy(asc(s.categories.name)),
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
  // İşletmenin türleri: ana kategorinin türü önce; her zaman genel hizmet paketi de seçilebilir
  const primary = categories.find((c) => c.id === ctx.business.primaryCategoryId);
  const defaultKind = primary ? kindForCategory(primary) : "genel";
  const kindKeys = [...new Set([defaultKind, ...categories.map(kindForCategory), "genel"])];
  const kinds: PackageKind[] = kindKeys.map((k) => getKind(k));
  const panelTitle = kinds[0].key === "genel" ? "Paketler" : kinds[0].panelTitle;
  const catalogCats = categories.filter((c) => isCatalogCategory(c.slug));
  const tabs = TABS.filter((t) => t.key !== "modeller" || catalogCats.length > 0);
  const tab = tabs.find((t) => t.key === sekme)?.key ?? (model && catalogCats.length ? "modeller" : yeni || duzenle ? "paketler" : catalogCats.length ? "modeller" : defaultKind === "genel" ? "hizmetler" : "paketler");
  const modelCount = catalogCats.length ? (await db.select({ id: s.products.id }).from(s.products).where(eq(s.products.businessId, ctx.businessId))).length : 0;

  let editor: { kind: PackageKind; d: EditorDefaults; held: boolean } | null = null;
  if (tab === "paketler" && canManage) {
    if (yeni && kindKeys.includes(yeni) && pkgs.length < MAX_PACKAGES) editor = { kind: getKind(yeni), d: {}, held: false };
    const p = duzenle ? pkgs.find((x) => x.id === duzenle) : undefined;
    if (p) {
      const kind = getKind(p.kind && kindKeys.includes(p.kind) ? p.kind : defaultKind);
      const its = byPkg.get(p.id) ?? [];
      const details = readDetails(p.details);
      // Eski serbest paketler: kalemli olmayan türe taşınırken kalemler "dahil olanlar"a, toplam fiyat satırına aktarılır
      if (!p.kind && !kind.itemized && its.length) {
        details.lists = { ...details.lists, included: its.map((i) => i.description ?? "").filter(Boolean) };
        const total = its.reduce((t, i) => t + (i.amount ?? 0), 0);
        if (total > 0 && !details.prices.length) details.prices = [{ label: "Paket fiyatı", price: total }];
      }
      editor = {
        kind,
        held: heldPk.has(p.id),
        d: { id: p.id, name: p.name, tier: p.tier ?? "standart", description: p.description, status: p.status, details, items: its.map((it) => ({ description: it.description ?? "", amount: tl(it.amount), serviceId: it.serviceId ?? "" })) },
      };
    }
  }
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

      <div className="stat-grid grid gap-4 sm:grid-cols-4">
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
        {tabs.map((t) => (
          <Link key={t.key} href={`/isletme/urunler?sekme=${t.key}`} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium ${tab === t.key ? "bg-brand text-white" : "bg-white ring-1 ring-line hover:bg-powder-50"}`}>
            <Icon name={t.key === "paketler" ? kinds[0].icon : t.icon} className="size-4" />{t.key === "paketler" ? panelTitle : t.label} ({t.key === "hizmetler" ? liveServices.length : t.key === "modeller" ? modelCount : pkgs.length})
          </Link>
        ))}
      </nav>

      {tab === "modeller" ? (
        <ModelsTab businessId={ctx.businessId} categories={catalogCats} canManage={canManage} canPublish={canPublish} edit={model} />
      ) : tab === "hizmetler" ? (
        <>
          {canManage && liveServices.length < MAX_SERVICES && (
            <Card>
              <CardHeader title="Yeni hizmet" icon="PlusCircle" />
              <div className="px-5 pb-5"><ServiceForm people={people} d={{}} categories={categories} canPublish={canPublish} /></div>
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
                        {heldSv.has(sv.id) ? <HeldNote /> : sv.status === "active" ? <StatusButton action={setServiceStatus} id={sv.id} op="paused" label="Yayından kaldır" tone="muted" /> : canPublish && <StatusButton action={setServiceStatus} id={sv.id} op="active" label="Yayına al" tone="primary" />}
                        <StatusButton action={setServiceStatus} id={sv.id} op="delete" label="Hizmeti sil" tone="danger" />
                      </div>
                    )}
                    {canManage && (
                      <details className="rounded-xl border border-line p-3">
                        <summary className="cursor-pointer text-sm text-muted">Düzenle</summary>
                        <div className="mt-3">
                          <ServiceForm
                            people={people}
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
      ) : editor ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-plum text-white"><Icon name={editor.kind.icon} className="size-5" /></span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-brand uppercase">{editor.kind.label}</p>
                <h2 className="font-display text-xl font-semibold text-ink">{editor.d.id ? `Paketi düzenle: ${editor.d.name}` : "Yeni paket"}</h2>
              </div>
            </div>
            <Link href="/isletme/urunler?sekme=paketler" className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink"><Icon name="ChevronLeft" className="size-4" />Paketlere dön</Link>
          </div>
          {editor.held && <HeldNote />}
          <PackageEditor kind={editor.kind} d={editor.d} services={serviceOptions} canPublish={canPublish} direct={directUploadsEnabled()} backHref="/isletme/urunler?sekme=paketler" />
        </div>
      ) : (
        <>
          {canManage && pkgs.length < MAX_PACKAGES && (
            <Card className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-semibold text-ink">Yeni paket oluştur</h2>
                  <p className="text-sm text-muted">Paket türünü seçin; form seçtiğiniz hizmete özel alanlarla açılır.</p>
                </div>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {kinds.map((k, i) => (
                  <Link key={k.key} href={`/isletme/urunler?sekme=paketler&yeni=${k.key}`} className={`group flex items-start gap-3 rounded-2xl border p-4 transition-colors hover:border-brand/50 hover:bg-powder-50 ${i === 0 ? "border-brand/40 bg-powder-50/60" : "border-line"}`}>
                    <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${i === 0 ? "bg-plum text-white" : "bg-powder-50 text-brand"}`}><Icon name={k.icon} className="size-5" /></span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-1 font-semibold text-ink group-hover:text-brand">{k.label} <Icon name="ArrowRight" className="size-4 opacity-0 transition-opacity group-hover:opacity-100" /></span>
                      <span className="mt-0.5 line-clamp-2 block text-[13px] text-muted">{k.intro}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </Card>
          )}
          {pkgs.length === 0 ? (
            <Card><EmptyState icon={kinds[0].icon} title={`Henüz ${kinds[0].panelTitle.toLocaleLowerCase("tr")} oluşturmadınız`} text={kinds[0].intro} /></Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {pkgs.map((p) => {
                const its = byPkg.get(p.id) ?? [];
                const details = readDetails(p.details);
                const price = packagePrice(p.kind, details, its);
                const kind = getKind(p.kind);
                const highlights = packageHighlights(p.kind, details);
                const st = LISTING_STATUS[p.status] ?? LISTING_STATUS.draft;
                const cover = details.photos[0]?.id;
                return (
                  <Card key={p.id} className="flex flex-col overflow-hidden">
                    {cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img {...mediaImg(cover, "(min-width: 768px) 500px, 100vw")} alt="" className="aspect-[16/7] w-full object-cover" />
                    ) : (
                      <span className="flex aspect-[16/5] w-full items-center justify-center gap-2 bg-powder-50 text-xs text-muted"><Icon name="ImagePlus" className="size-5 text-brand" />Fotoğraf eklenmemiş</span>
                    )}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="flex items-center gap-1 text-xs font-semibold tracking-wide text-brand uppercase"><Icon name={kind.icon} className="size-3.5" />{p.kind ? kind.label : (PACKAGE_TIERS[p.tier as keyof typeof PACKAGE_TIERS] ?? "Paket")}</p>
                          <h2 className="font-display text-lg font-semibold text-ink">{p.name}</h2>
                        </div>
                        <Badge tone={st.tone}>{st.label}</Badge>
                      </div>
                      <p className="mt-1 text-2xl font-bold text-plum">{price.amount ? formatMoney(price.amount, price.currency) : "Teklifle"}{price.amount && price.from ? <span className="ml-1 text-sm font-normal text-muted">’den başlayan</span> : null}{price.amount && price.basis ? <span className="ml-1 text-sm font-normal text-muted">/ {price.basis.toLocaleLowerCase("tr")}</span> : null}</p>
                      {highlights.length > 0 && <p className="mt-1 text-sm text-muted">{highlights.map((h) => h.value).join(" · ")}</p>}
                      {!p.kind && <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">Bu paket eski serbest formla oluşturuldu. “Düzenle” ile {getKind(defaultKind).label.toLocaleLowerCase("tr")} formuna taşıyıp fiyat, kapsam ve fotoğraf ekleyebilirsiniz.</p>}
                      <p className="mt-2 flex flex-wrap gap-3 text-xs text-muted">
                        <span className="inline-flex items-center gap-1"><Icon name="Image" className="size-3.5" />{details.photos.length} fotoğraf</span>
                        <span className="inline-flex items-center gap-1"><Icon name="Tags" className="size-3.5" />{details.prices.length || its.length} fiyat satırı</span>
                        <span className="inline-flex items-center gap-1"><Icon name="Clock" className="size-3.5" />{formatDate(p.updatedAt, { day: "numeric", month: "short" })} güncellendi</span>
                      </p>
                      {canManage && (
                        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line pt-3">
                          <Link href={`/isletme/urunler?sekme=paketler&duzenle=${p.id}`} className="inline-flex items-center gap-1 rounded-full bg-plum px-3 py-1 text-xs font-semibold text-white hover:bg-plum-800"><Icon name="Pencil" className="size-3.5" />Düzenle</Link>
                          {!heldPk.has(p.id) && p.status !== "active" && canPublish && <StatusButton action={setPackageStatus} id={p.id} op="active" label="Yayına al" tone="primary" />}
                          <Link href={`/paketler/${p.id}`} className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold text-brand ring-1 ring-brand/30 hover:bg-brand-50"><Icon name="Eye" className="size-3.5" />{p.status === "active" && ctx.business.status === "approved" ? "Sayfayı gör" : "Önizle"}</Link>
                          {heldPk.has(p.id) ? <HeldNote /> : p.status === "active" && <StatusButton action={setPackageStatus} id={p.id} op="draft" label="Yayından kaldır" tone="muted" />}
                          <span className="ml-auto"><StatusButton action={setPackageStatus} id={p.id} op="delete" label="Paketi sil" tone="danger" /></span>
                        </div>
                      )}
                    </div>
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
