import Link from "next/link";
import { asc, count, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card, CardHeader } from "@/components/ui/card";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { setCityFlags } from "@/server/actions/admin";
import { saveGeoSeoSettings, saveSeoText, setDistrictSeo, setGeoSeoBulk } from "@/server/actions/geo-seo";
import { requireAdmin } from "@/server/authz";
import { getGeoSeoSettings } from "@/server/queries/geo-seo";

export const metadata = { title: "İl ve İlçe Yönetimi" };

type SP = { searchParams: Promise<{ il?: string; metin?: string }> };

function Toggle({ action, id, field, value, label }: { action: (fd: FormData) => Promise<void>; id: number; field?: string; value: boolean; label: string }) {
  return (
    <form action={action}>
      <input type="hidden" name="id" value={id} />
      {field && <input type="hidden" name="field" value={field} />}
      <input type="hidden" name="value" value={value ? "false" : "true"} />
      <button aria-label={`${label}: ${value ? "açık" : "kapalı"}`} className={`rounded-full px-3 py-1 text-xs font-semibold ${value ? "bg-green-50 text-success" : "bg-stone-100 text-stone-500"}`}>{value ? "Açık" : "Kapalı"}</button>
    </form>
  );
}

function BulkButton({ scope, id, value, children, tone }: { scope: "all" | "city"; id?: number; value: boolean; children: React.ReactNode; tone: "on" | "off" }) {
  return (
    <form action={setGeoSeoBulk}>
      <input type="hidden" name="scope" value={scope} />
      {id && <input type="hidden" name="id" value={id} />}
      <input type="hidden" name="value" value={String(value)} />
      <ConfirmButton question={value ? "Bu sayfaların hepsi Google'a açılsın mı?" : "Bu sayfaların hepsi Google'dan kaldırılsın mı?"} className={`rounded-full px-4 py-2 text-sm font-semibold ${tone === "on" ? "bg-success text-white" : "bg-white text-ink ring-1 ring-line"}`}>{children}</ConfirmButton>
    </form>
  );
}

export default async function CitiesAdmin({ searchParams }: SP) {
  await requireAdmin("admin.geo.manage");
  const { il, metin } = await searchParams;
  const selected = il && /^\d{1,2}$/.test(il) ? Number(il) : null;
  const editPath = metin?.replace(/[^a-z0-9/-]/g, "").slice(0, 300) ?? "";
  const [cities, dist, biz, settings, texts, editing, districts] = await Promise.all([
    db.select().from(s.cities).orderBy(asc(s.cities.id)),
    db.select({ id: s.districts.cityId, n: count(), open: sql<number>`count(*) filter (where ${s.districts.seoEnabled})::int` }).from(s.districts).groupBy(s.districts.cityId),
    db.select({ id: s.businesses.cityId, n: count() }).from(s.businesses).where(eq(s.businesses.status, "approved")).groupBy(s.businesses.cityId),
    getGeoSeoSettings(),
    db.select({ path: s.seoTexts.path, title: s.seoTexts.title, updatedAt: s.seoTexts.updatedAt }).from(s.seoTexts).orderBy(desc(s.seoTexts.updatedAt)).limit(100),
    editPath ? db.select().from(s.seoTexts).where(eq(s.seoTexts.path, editPath)).limit(1) : Promise.resolve([]),
    selected ? db.select().from(s.districts).where(eq(s.districts.cityId, selected)).orderBy(asc(s.districts.name)) : Promise.resolve([]),
  ]);
  const d = new Map(dist.map((x) => [x.id, x]));
  const b = new Map(biz.map((x) => [x.id, x.n]));
  const totalDistricts = dist.reduce((a, x) => a + x.n, 0);
  const openDistricts = dist.reduce((a, x) => a + x.open, 0);
  const openCities = cities.filter((c) => c.seoEnabled).length;
  const sel = selected ? cities.find((c) => c.id === selected) : null;
  const ed = editing[0];

  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">İl ve İlçe Yönetimi</h1>

      <Card>
        <CardHeader title="Arama motoru yayını (SEO)" icon="Globe" />
        <div className="space-y-4 px-5 pb-5 text-sm">
          <p className="text-muted">
            Şu an <strong className="text-ink">{openCities} / 81 il</strong> ve <strong className="text-ink">{openDistricts} / {totalDistricts} ilçe</strong> sayfası arama motorlarına açık.
            İl ve ilçe ana sayfaları; kategori özeti, gerçek işletme sayıları, ilçe bağlantıları ve nikâh başvurusu bilgisi taşıdığı için açıldığında indekslenir.
            <strong className="text-ink"> İl/ilçe + kategori</strong> sayfaları ise yalnızca en az <strong className="text-ink">{settings.minFirms}</strong> doğrulanmış işletme varsa indekslenir (en az 3; yerel metin tek başına yetmez); diğerleri ziyaretçiye açık kalır ama noindex olur ve site haritasına girmez.
          </p>
          <div className="flex flex-wrap gap-2">
            <BulkButton scope="all" value tone="on">Tüm Türkiye&apos;yi aç (81 il + tüm ilçeler)</BulkButton>
            <BulkButton scope="all" value={false} tone="off">Tümünü kapat</BulkButton>
          </div>
          <ActionForm action={saveGeoSeoSettings} className="flex flex-wrap items-end gap-3">
            <Field label="Kategori sayfası için en az işletme" name="minFirms"><Input name="minFirms" type="number" min={3} max={50} defaultValue={settings.minFirms} className="w-28" /></Field>
            <SubmitButton size="sm">Kaydet</SubmitButton>
            <FormAlert />
          </ActionForm>
        </div>
      </Card>

      {sel && (
        <Card>
          <CardHeader title={`${sel.name} ilçeleri`} icon="MapPin" />
          <div className="space-y-3 px-5 pb-5">
            <div className="flex flex-wrap gap-2">
              <BulkButton scope="city" id={sel.id} value tone="on">{sel.name} ve tüm ilçelerini aç</BulkButton>
              <BulkButton scope="city" id={sel.id} value={false} tone="off">İlçelerin hepsini kapat</BulkButton>
              <Link href={`/yonetim/iller?metin=${sel.slug}`} className="rounded-full px-4 py-2 text-sm font-semibold text-brand ring-1 ring-line">İl metnini düzenle</Link>
              <Link href="/yonetim/iller" className="px-2 py-2 text-sm text-muted underline">Kapat</Link>
            </div>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {districts.map((x) => (
                <li key={x.id} className="flex items-center justify-between gap-2 rounded-xl border border-line px-3 py-2 text-sm">
                  <Link href={`/yonetim/iller?il=${sel.id}&metin=${sel.slug}/${x.slug}`} className="hover:text-brand">{x.name}</Link>
                  <Toggle action={setDistrictSeo} id={x.id} value={x.seoEnabled} label={`${x.name} SEO`} />
                </li>
              ))}
            </ul>
          </div>
        </Card>
      )}

      <Card id="yerel-metin">
        <CardHeader title="Yerel sayfa metni" icon="FileText" />
        <ActionForm action={saveSeoText} key={editPath} className="grid grid-cols-1 gap-3 px-5 pb-5 sm:grid-cols-2">
          <p className="text-sm text-muted sm:col-span-2">
            Bir il, ilçe ya da kategori sayfasına elle yazılmış yerel içerik ekleyin (ör. ilçedeki nikâh salonları, ulaşım, mevsim önerileri). Adres örnekleri: <code>istanbul</code>, <code>istanbul/kadikoy</code>, <code>istanbul/dugun-salonlari</code>, <code>istanbul/kadikoy/dugun-salonlari</code>.
            Yalnızca doğrulanmış bilgi yazın; tüm alanları boşaltıp kaydederseniz metin kaldırılır.
          </p>
          <Field label="Sayfa adresi" name="path"><Input name="path" defaultValue={editPath} required placeholder="il/ilce/kategori" /></Field>
          <Field label="Başlık (boşsa otomatik)" name="title"><Input name="title" defaultValue={ed?.title ?? ""} maxLength={200} /></Field>
          <Field label="Meta açıklama (boşsa otomatik)" name="metaDescription" className="sm:col-span-2"><Input name="metaDescription" defaultValue={ed?.metaDescription ?? ""} maxLength={320} /></Field>
          <Field label="Giriş metni (markdown)" name="intro" className="sm:col-span-2"><Textarea name="intro" rows={6} defaultValue={ed?.intro ?? ""} /></Field>
          <div className="flex items-center gap-3 sm:col-span-2"><SubmitButton size="sm">Kaydet</SubmitButton><FormAlert /></div>
        </ActionForm>
        {texts.length > 0 && (
          <ul className="border-t border-line px-5 py-3 text-sm">
            {texts.map((t) => (
              <li key={t.path} className="flex justify-between gap-3 py-1">
                <Link href={`/yonetim/iller?metin=${t.path}#yerel-metin`} className="font-medium hover:text-brand">/{t.path}</Link>
                <span className="truncate text-muted">{t.title ?? "—"}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>

      <Card className="overflow-x-auto p-5">
        <table className="card-table w-full min-w-[720px] text-sm">
          <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Plaka</th><th className="font-medium">İl</th><th className="font-medium">İlçe (SEO açık)</th><th className="font-medium">Onaylı işletme</th><th className="font-medium">Aktif</th><th className="font-medium">İl SEO</th><th /></tr></thead>
          <tbody>
            {cities.map((c) => (
              <tr key={c.id} className={`border-b border-line/60 ${c.id === selected ? "bg-powder-50" : ""}`}>
                <td className="py-2">{String(c.id).padStart(2, "0")}</td>
                <td data-label="İl" className="font-medium"><Link href={`/${c.slug}`} className="hover:text-brand" target="_blank">{c.name}</Link></td>
                <td data-label="İlçe (SEO açık)">{d.get(c.id)?.n ?? 0} ({d.get(c.id)?.open ?? 0})</td>
                <td data-label="Onaylı işletme">{b.get(c.id) ?? 0}</td>
                <td data-label="Aktif"><Toggle action={setCityFlags} id={c.id} field="isActive" value={c.isActive} label={`${c.name} aktif`} /></td>
                <td data-label="İl SEO"><Toggle action={setCityFlags} id={c.id} field="seoEnabled" value={c.seoEnabled} label={`${c.name} SEO`} /></td>
                <td><Link href={`/yonetim/iller?il=${c.id}`} className="text-sm font-medium text-brand">İlçeler</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
