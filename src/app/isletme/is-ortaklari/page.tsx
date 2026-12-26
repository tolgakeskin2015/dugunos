import Link from "next/link";
import { and, asc, desc, eq, ilike, inArray, ne, or } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { PartnerRequestForm } from "@/components/business/partner-request-form";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";
import { referralLabel } from "@/lib/partners";
import { respondPartnership } from "@/server/actions/partners";
import { requireBusiness } from "@/server/authz";
import { getCategoryTree, getCities } from "@/server/queries/public";

export const metadata = { title: "Tedarikçiler & İş Ortakları" };

function Action({ id, op, label, tone = "brand" }: { id: string; op: string; label: string; tone?: "brand" | "muted" }) {
  return (
    <form action={respondPartnership}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="op" value={op} />
      <button className={tone === "brand" ? "rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white hover:bg-brand-600" : "rounded-full px-3 py-1 text-xs font-semibold text-muted ring-1 ring-line hover:bg-stone-100"}>{label}</button>
    </form>
  );
}

export default async function PartnersPage({ searchParams }: { searchParams: Promise<{ q?: string; kategori?: string; il?: string; sec?: string }> }) {
  const ctx = await requireBusiness();
  const sp = await searchParams;
  const canManage = ctx.role === "owner" || ctx.role === "manager";
  const me = ctx.businessId;
  const rows = await db
    .select({ p: s.businessPartnerships })
    .from(s.businessPartnerships)
    .where(or(eq(s.businessPartnerships.requesterBusinessId, me), eq(s.businessPartnerships.partnerBusinessId, me)))
    .orderBy(desc(s.businessPartnerships.createdAt));
  const otherIds = [...new Set(rows.map(({ p }) => (p.requesterBusinessId === me ? p.partnerBusinessId : p.requesterBusinessId)))];
  const others = otherIds.length
    ? await db
        .select({ id: s.businesses.id, name: s.businesses.displayName, slug: s.businesses.slug, phone: s.businesses.phone, email: s.businesses.email, category: s.categories.name, city: s.cities.name })
        .from(s.businesses)
        .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
        .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
        .where(inArray(s.businesses.id, otherIds))
    : [];
  const byId = new Map(others.map((o) => [o.id, o]));
  const view = rows.map(({ p }) => ({ p, other: byId.get(p.requesterBusinessId === me ? p.partnerBusinessId : p.requesterBusinessId)!, incoming: p.partnerBusinessId === me })).filter((x) => x.other);
  const active = view.filter((x) => x.p.status === "active");
  const incoming = view.filter((x) => x.p.status === "pending" && x.incoming);
  const outgoing = view.filter((x) => x.p.status === "pending" && !x.incoming);
  const busy = new Set(view.filter((x) => x.p.status === "active" || x.p.status === "pending").map((x) => x.other.id));

  const [tree, cities] = await Promise.all([getCategoryTree(), getCities()]);
  const searching = Boolean(sp.q || sp.kategori || sp.il);
  const cityId = sp.il ? Number(sp.il) : undefined;
  const catIds = sp.kategori ? (tree.find((p) => p.id === sp.kategori)?.children.map((c) => c.id) ?? []).concat(sp.kategori) : [];
  const results = searching
    ? await db
        .select({ id: s.businesses.id, name: s.businesses.displayName, slug: s.businesses.slug, category: s.categories.name, city: s.cities.name, district: s.districts.name })
        .from(s.businesses)
        .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
        .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
        .innerJoin(s.districts, eq(s.districts.id, s.businesses.districtId))
        .where(
          and(
            eq(s.businesses.status, "approved"),
            eq(s.businesses.isDemo, ctx.business.isDemo),
            ne(s.businesses.id, me),
            sp.q ? ilike(s.businesses.displayName, `%${sp.q.replace(/[%_\\]/g, "").slice(0, 60)}%`) : undefined,
            catIds.length ? inArray(s.businesses.primaryCategoryId, catIds) : undefined,
            cityId && Number.isInteger(cityId) ? eq(s.businesses.cityId, cityId) : undefined,
          ),
        )
        .orderBy(asc(s.businesses.displayName))
        .limit(24)
    : [];
  const selected = sp.sec ? results.find((r) => r.id === sp.sec) : undefined;
  const approved = ctx.business.status === "approved";
  const qs = (extra: Record<string, string>) => new URLSearchParams({ ...(sp.q ? { q: sp.q } : {}), ...(sp.kategori ? { kategori: sp.kategori } : {}), ...(sp.il ? { il: sp.il } : {}), ...extra }).toString();

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Tedarikçiler & İş Ortakları</h1>
        <p className="mt-1 text-sm text-muted">Salon, fotoğrafçı, organizasyon, gelinlik ve diğer işletmelerle iş ortaklığı kurun. Aktif ortaklarınız firma profilinizde “Birlikte çalıştığı işletmeler” olarak görünür; iletişim bilgileri yalnızca kabulden sonra açılır. Çift verisi hiçbir zaman otomatik paylaşılmaz.</p>
      </div>

      <div className="stat-grid grid gap-4 sm:grid-cols-3">
        {[["Aktif ortak", active.length, "Handshake"], ["Size gelen talep", incoming.length, "Inbox"], ["Gönderdiğiniz talep", outgoing.length, "Send"]].map(([l, v, i]) => (
          <Card key={l as string} className="flex items-center gap-3 p-4">
            <span className="grid size-10 place-items-center rounded-xl bg-powder-50"><Icon name={i as string} className="size-5 text-brand" /></span>
            <div><p className="text-xs text-muted">{l}</p><p className="text-xl font-bold text-ink">{v}</p></div>
          </Card>
        ))}
      </div>

      {incoming.length > 0 && (
        <Card className="border-l-4 border-l-brand">
          <CardHeader title="Yanıt bekleyen ortaklık talepleri" icon="Inbox" />
          <ul className="divide-y divide-line px-5 pb-3">
            {incoming.map(({ p, other }) => (
              <li key={p.id} className="space-y-2 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-ink"><Link href={`/firma/${other.slug}`} className="hover:text-brand" target="_blank">{other.name}</Link> <span className="text-sm font-normal text-muted">· {other.category}, {other.city}</span></p>
                  {canManage && <div className="flex gap-2"><Action id={p.id} op="accept" label="Kabul et" /><Action id={p.id} op="decline" label="Reddet" tone="muted" /></div>}
                </div>
                {p.terms && <p className="rounded-xl bg-ivory px-3 py-2 text-sm whitespace-pre-line text-ink">{p.terms}</p>}
                <p className="text-xs text-muted">{referralLabel(p.referralTerms)} · {formatDate(p.createdAt, { day: "numeric", month: "short", year: "numeric" })}</p>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-5">
          <Card>
            <CardHeader title={`İş ortaklarım (${active.length})`} icon="Handshake" />
            {active.length === 0 ? (
              <EmptyState compact icon="Handshake" title="Henüz iş ortağınız yok" text="Birlikte çalıştığınız ya da çiftlere önerdiğiniz işletmeleri bu sayfadaki aramadan bulup ortaklık önerin." />
            ) : (
              <ul className="divide-y divide-line px-5 pb-3">
                {active.map(({ p, other }) => (
                  <li key={p.id} className="flex flex-wrap items-start gap-3 py-3 text-sm">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-powder font-display text-lg font-bold text-brand">{other.name.slice(0, 1)}</span>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-ink"><Link href={`/firma/${other.slug}`} className="hover:text-brand" target="_blank">{other.name}</Link></p>
                      <p className="text-xs text-muted">{other.category} · {other.city} · {referralLabel(p.referralTerms)}</p>
                      <p className="mt-1 text-xs"><a href={`tel:${other.phone.replace(/\s/g, "")}`} className="text-brand hover:underline">{other.phone}</a> · <a href={`mailto:${other.email}`} className="text-brand hover:underline">{other.email}</a></p>
                      {p.terms && <details className="mt-1 text-xs text-muted"><summary className="cursor-pointer">Ortaklık koşulları</summary><p className="mt-1 whitespace-pre-line text-ink">{p.terms}</p></details>}
                    </div>
                    {canManage && <Action id={p.id} op="end" label="Sonlandır" tone="muted" />}
                  </li>
                ))}
              </ul>
            )}
          </Card>
          {outgoing.length > 0 && (
            <Card>
              <CardHeader title="Gönderdiğim talepler" icon="Send" />
              <ul className="divide-y divide-line px-5 pb-3">
                {outgoing.map(({ p, other }) => (
                  <li key={p.id} className="flex flex-wrap items-center gap-3 py-3 text-sm">
                    <span className="min-w-0 flex-1"><span className="font-medium text-ink">{other.name}</span> <span className="text-xs text-muted">· {other.category} · {formatDate(p.createdAt, { day: "numeric", month: "short" })}</span></span>
                    <Badge tone="warning">Yanıt bekleniyor</Badge>
                    {canManage && <Action id={p.id} op="withdraw" label="Geri çek" tone="muted" />}
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>

        <Card className="self-start">
          <CardHeader title="İş ortağı bul" icon="Search" />
          <form className="grid gap-2 px-5" action="/isletme/is-ortaklari">
            <input name="q" defaultValue={sp.q ?? ""} placeholder="İşletme adı" className="rounded-xl border border-line px-3 py-2 text-sm" aria-label="İşletme adı" />
            <div className="grid grid-cols-2 gap-2">
              <select name="kategori" defaultValue={sp.kategori ?? ""} className="rounded-xl border border-line bg-white px-2 py-2 text-sm" aria-label="Kategori"><option value="">Tüm kategoriler</option>{tree.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select>
              <select name="il" defaultValue={sp.il ?? ""} className="rounded-xl border border-line bg-white px-2 py-2 text-sm" aria-label="İl"><option value="">Tüm iller</option>{cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
            </div>
            <button className={buttonClass("primary", "sm")}>Ara</button>
          </form>
          <div className="px-5 py-4">
            {!searching ? (
              <p className="text-sm text-muted">Kategori ve il seçerek bölgenizdeki doğrulanmış işletmeleri listeleyin.</p>
            ) : results.length === 0 ? (
              <p className="text-sm text-muted">Bu ölçütlerde doğrulanmış işletme bulunamadı.</p>
            ) : (
              <ul className="divide-y divide-line">
                {results.map((r) => (
                  <li key={r.id} className="py-2.5 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="min-w-0"><span className="block truncate font-medium text-ink">{r.name}</span><span className="text-xs text-muted">{r.category} · {r.district}, {r.city}</span></span>
                      {busy.has(r.id) ? <Badge tone="neutral">Bağlantılı</Badge> : canManage && approved ? <Link href={`/isletme/is-ortaklari?${qs({ sec: r.id })}#oner`} className="shrink-0 text-xs font-semibold text-brand hover:underline">Ortaklık öner</Link> : null}
                    </div>
                    {selected?.id === r.id && !busy.has(r.id) && canManage && approved && (
                      <div id="oner" className="mt-3 rounded-xl bg-powder-50 p-3"><PartnerRequestForm partnerId={r.id} partnerName={r.name} /></div>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {!approved && <p className="mt-3 text-xs text-muted">İşletmeniz onaylandıktan sonra ortaklık önerebilirsiniz.</p>}
          </div>
        </Card>
      </div>
    </div>
  );
}
