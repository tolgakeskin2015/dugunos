import { asc, eq, inArray } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { directoryHref } from "@/lib/directory";
import * as s from "@/db/schema";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Textarea, SubmitButton } from "@/components/ui/form";
import { formatDate } from "@/lib/dates";
import { normalizePhone } from "@/lib/trust";
import { reviewBusiness } from "@/server/actions/admin";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "İşletme Onayları" };
const DOC = { faaliyet_belgesi: "Faaliyet belgesi", vergi_levhasi: "Vergi levhası", turizm_belgesi: "Turizm belgesi", diger: "Diğer" } as Record<string, string>;

export default async function ApprovalsPage() {
  await requireAdmin("admin.businesses.review");
  const list = await db
    .select({ b: s.businesses, city: s.cities.name, district: s.districts.name, category: s.categories.name, requiresLicense: s.categories.requiresLicense })
    .from(s.businesses)
    .innerJoin(s.cities, eq(s.cities.id, s.businesses.cityId))
    .innerJoin(s.districts, eq(s.districts.id, s.businesses.districtId))
    .innerJoin(s.categories, eq(s.categories.id, s.businesses.primaryCategoryId))
    .where(eq(s.businesses.status, "pending"))
    .orderBy(asc(s.businesses.createdAt));
  const docs = list.length ? await db.select().from(s.documents).where(inArray(s.documents.businessId, list.map((l) => l.b.id))) : [];
  // Firmayı DüğünOS'taki başka bir firma davet ettiyse onayla birlikte ona öne çıkma süresi verilir
  const invitedBy = list.length
    ? await db.select({ id: s.vendorInvites.businessId, name: s.businesses.displayName }).from(s.vendorInvites).innerJoin(s.businesses, eq(s.businesses.id, s.vendorInvites.inviterBusinessId)).where(inArray(s.vendorInvites.businessId, list.map((l) => l.b.id))).orderBy(asc(s.vendorInvites.registeredAt), asc(s.vendorInvites.createdAt))
    : [];
  // Rehber kaydını sahiplenen firmaya, onaylanınca o kaydın bekleyen talepleri iletilir: aynı firma olduğu denetlenmeli
  const claims = list.length ? await db.select({ id: s.directoryFirms.businessId, name: s.directoryFirms.name, slug: s.directoryFirms.slug }).from(s.directoryFirms).where(inArray(s.directoryFirms.businessId, list.map((l) => l.b.id))) : [];
  // Mükerrer / sahte firma kontrolü: aynı vergi numarası, e-posta veya telefonla kayıtlı başka işletmeler
  const all = list.length
    ? await db.select({ id: s.businesses.id, name: s.businesses.displayName, status: s.businesses.status, taxNumber: s.businesses.taxNumber, email: s.businesses.email, phone: s.businesses.phone, isDemo: s.businesses.isDemo }).from(s.businesses)
    : [];
  const dupes = (b: (typeof list)[number]["b"]) =>
    all
      .filter((o) => o.id !== b.id && !o.isDemo)
      .map((o) => ({ ...o, why: [o.taxNumber === b.taxNumber && "vergi no", o.email.toLowerCase() === b.email.toLowerCase() && "e-posta", normalizePhone(o.phone) !== "" && normalizePhone(o.phone) === normalizePhone(b.phone) && "telefon"].filter(Boolean) as string[] }))
      .filter((o) => o.why.length > 0);
  return (
    <div className="mx-auto max-w-[1200px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">İşletme Onayları</h1>
      <p className="text-sm text-muted">Belgeleri, vergi bilgilerini ve iletişim bilgilerini kontrol edin. Onaylanan işletme pazaryerinde yayınlanır; reddedilen işletmeye gerekçe bildirilir. Her karar denetim kaydına yazılır.</p>
      {list.length === 0 ? (
        <Card><EmptyState icon="ShieldCheck" title="Bekleyen başvuru yok" text="Yeni işletme başvuruları burada listelenir." /></Card>
      ) : (
        list.map(({ b, city, district, category, requiresLicense }) => {
          const myDocs = docs.filter((d) => d.businessId === b.id);
          return (
            <Card key={b.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-ink">{b.displayName}</h2>
                  <p className="text-sm text-muted">{b.legalName} · {category} · {district}/{city}</p>
                  <p className="text-xs text-muted">Başvuru: {formatDate(b.createdAt)}</p>
                  {claims.filter((x) => x.id === b.id).map((x) => <p key={x.slug} className="mt-1 text-xs text-ink">Rehber kaydı: <Link href={directoryHref(x.slug)} target="_blank" className="font-semibold text-brand hover:underline">{x.name}</Link>. Aynı firma olduğundan emin olun; onaylarsanız bu kayda gelen teklif talepleri de ona iletilir.</p>)}
                  {invitedBy.some((x) => x.id === b.id) && <p className="mt-1 text-xs font-semibold text-brand">{invitedBy.find((x) => x.id === b.id)!.name} davet etti. Onaylarsanız davet eden firma 30 gün öne çıkar.</p>}
                </div>
                {requiresLicense && <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">Bu kategori yetki belgesi gerektirir</span>}
              </div>
              <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-3">
                <div><dt className="text-muted">Yetkili</dt><dd>{b.contactName}</dd></div>
                <div><dt className="text-muted">Vergi dairesi / no</dt><dd>{b.taxOffice} · {b.taxNumber}</dd></div>
                <div><dt className="text-muted">İletişim</dt><dd>{b.phone} · {b.email}</dd></div>
                <div className="sm:col-span-3"><dt className="text-muted">Adres</dt><dd>{b.address}</dd></div>
              </dl>
              {dupes(b).length > 0 && (
                <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                  <p className="font-semibold">Olası mükerrer kayıt</p>
                  <ul className="mt-1 list-disc pl-5">
                    {dupes(b).map((o) => <li key={o.id}>{o.name} ({o.status}) · aynı {o.why.join(", ")}</li>)}
                  </ul>
                  <p className="mt-1 text-xs">Şube veya aynı şirketin farklı markası olabilir; onaylamadan önce yetkiliyle doğrulayın.</p>
                </div>
              )}
              <div className="mt-4">
                <p className="text-sm font-semibold">Belgeler ({myDocs.length})</p>
                {myDocs.length === 0 ? <p className="text-sm text-red-700">Belge yüklenmemiş.</p> : (
                  <ul className="mt-1 flex flex-wrap gap-2 text-sm">
                    {myDocs.map((d) => <li key={d.id}><a className="rounded-full bg-powder-50 px-3 py-1 text-brand hover:underline" href={`/api/v1/media/${d.assetId}`} target="_blank" rel="noopener">{DOC[d.docType] ?? d.docType}: {d.title}</a></li>)}
                  </ul>
                )}
                <p className="mt-1 text-xs text-muted">Belge görüntülemeleri hassas erişim olarak kayda alınır.</p>
              </div>
              <ActionForm action={reviewBusiness} className="mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-[1fr_auto_auto] sm:items-end">
                <input type="hidden" name="id" value={b.id} />
                <Field label="Ret gerekçesi (yalnızca reddederken)" name="reason"><Textarea name="reason" rows={2} placeholder="Örn. Vergi levhası okunmuyor, lütfen güncel belgeyi yükleyin." /></Field>
                <button name="decision" value="reject" className="h-10 rounded-full border border-red-300 px-5 text-sm font-semibold text-red-700 hover:bg-red-50">Reddet</button>
                <SubmitButton>Onayla</SubmitButton>
                <input type="hidden" name="decision" value="approve" />
                <div className="sm:col-span-3"><FormAlert /></div>
              </ActionForm>
            </Card>
          );
        })
      )}
    </div>
  );
}
