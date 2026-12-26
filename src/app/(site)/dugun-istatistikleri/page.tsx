import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/public/listing";
import { JsonLd, siteUrl } from "@/components/public/geo-seo-blocks";
import { PlanCtaBox } from "@/components/public/guide";
import { Card } from "@/components/ui/card";
import { getCityDistrictNames } from "@/server/queries/geo-seo";
import { ADNKS_KAYNAK_URL, AY_ADLARI, evlenmeTablosu, fmtDec, fmtInt, TUIK_KAYNAK_URL, TUIK_YIL } from "@/lib/tuik";

const YOL = "/dugun-istatistikleri";

export const metadata: Metadata = {
  title: `İl İl Düğün İstatistikleri ${TUIK_YIL}: En Çok Evlenilen İller`,
  description: `81 ilin ve ilçelerin ${TUIK_YIL} evlenme sayısı, en yoğun düğün ayları, ortalama ilk evlenme yaşı ve bin kişiye düşen evlenme. TÜİK verisiyle hazırlandı.`,
  alternates: { canonical: YOL },
};

const yon = (d: number | null) => (d === null ? "" : `${d > 0 ? "+" : d < 0 ? "−" : ""}%${fmtDec(Math.abs(d))}`);
const TH = "py-2 pr-4 font-medium whitespace-nowrap";
const TD = "py-2 pr-4 whitespace-nowrap";

export default async function WeddingStats() {
  const { iller, ilceler, turkiye } = evlenmeTablosu();
  const adlar = await getCityDistrictNames();
  const ilceAdi = (ilSlug: string, slug: string) => adlar.get(`${ilSlug}/${slug}`) ?? slug;
  const ilk = iller[0];
  const ayIlleri = AY_ADLARI.map((ay) => ({ ay, iller: iller.filter((i) => i.aylar[0] === ay) })).filter((x) => x.iller.length).sort((a, b) => b.iller.length - a.iller.length);
  const oranli = [...iller].sort((a, b) => b.oran - a.oran);
  const yasli = [...iller].sort((a, b) => b.yasKadin - a.yasKadin);
  const artan = iller.filter((i) => (i.degisim ?? 0) > 0).length;
  const kaynak = `TÜİK Evlenme İstatistikleri ve Adrese Dayalı Nüfus Kayıt Sistemi, ${TUIK_YIL}`;
  const ilLink = (i: { slug: string; il: string }) => <Link href={`/${i.slug}`} className="font-medium text-brand hover:underline">{i.il}</Link>;

  return (
    <div className="mx-auto max-w-[1100px] space-y-8 px-4 py-8 sm:px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: `Türkiye il ve ilçe düğün istatistikleri ${TUIK_YIL}`,
          description: `81 il ve ${fmtInt(ilceler.length)} ilçe için ${TUIK_YIL} evlenme sayısı, en yoğun düğün ayları, ortalama ilk evlenme yaşı ve bin kişi başına evlenme.`,
          url: siteUrl(YOL),
          inLanguage: "tr-TR",
          temporalCoverage: `${TUIK_YIL - 1}/${TUIK_YIL}`,
          spatialCoverage: "Türkiye",
          creator: { "@type": "Organization", name: "DüğünOS", url: siteUrl("/") },
          isBasedOn: [TUIK_KAYNAK_URL, ADNKS_KAYNAK_URL],
        }}
      />
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Düğün istatistikleri" }]} />
      <header className="space-y-3">
        <h1 className="font-display text-4xl font-semibold text-plum">İl il düğün istatistikleri ({TUIK_YIL})</h1>
        <p className="max-w-3xl leading-7 text-ink/90">
          {`Türkiye'de ${TUIK_YIL} yılında ${fmtInt(turkiye.y2025)} evlenme kaydedildi; bir önceki yıla göre değişim ${yon(turkiye.degisim)}. En çok evlenme ${fmtInt(ilk.y2025)} kayıtla ${ilk.il} ilinde oldu. Ülke genelinde en yoğun aylar ${turkiye.aylar.join(", ")}. Evlenme sayısı 81 ilin ${artan} tanesinde arttı.`}
        </p>
        <p className="text-sm text-muted">
          Kaynak: {kaynak} (<a href={TUIK_KAYNAK_URL} target="_blank" rel="noopener" className="underline">evlenme</a>, <a href={ADNKS_KAYNAK_URL} target="_blank" rel="noopener" className="underline">nüfus</a>). Sıralama, değişim ve bin kişi başına oran DüğünOS tarafından bu verilerden hesaplandı. Kaynak göstererek kullanabilirsiniz.
        </p>
      </header>

      <Card className="p-5 sm:p-6">
        <h2 className="font-display text-2xl font-semibold text-plum">Hangi ilde düğünler hangi ayda yoğunlaşıyor?</h2>
        <p className="mt-2 text-sm text-muted">Her il, en çok evlenme kaydedilen ayının yanında. Salon ve fotoğrafçı bu aylarda en erken dolar.</p>
        <dl className="mt-4 space-y-4">
          {ayIlleri.map((a) => (
            <div key={a.ay}>
              <dt className="font-semibold text-ink">{a.ay} ({a.iller.length} il)</dt>
              <dd className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm">{a.iller.map((i) => <span key={i.slug}>{ilLink(i)}</span>)}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <h2 className="font-display text-2xl font-semibold text-plum">Nüfusuna göre en çok evlenilen iller</h2>
          <p className="mt-2 text-sm text-muted">Bin kişi başına evlenme. Türkiye: {fmtDec(turkiye.oran)}</p>
          <ol className="mt-3 list-decimal space-y-1.5 pl-6">{oranli.slice(0, 10).map((i) => <li key={i.slug}>{ilLink(i)}: {fmtDec(i.oran)}</li>)}</ol>
          <p className="mt-3 text-sm text-muted">En düşük oranlar: {oranli.slice(-3).reverse().map((i) => `${i.il} (${fmtDec(i.oran)})`).join(", ")}.</p>
        </Card>
        <Card className="p-5 sm:p-6">
          <h2 className="font-display text-2xl font-semibold text-plum">İlk evlenme yaşı en yüksek iller</h2>
          <p className="mt-2 text-sm text-muted">Kadın / erkek ortalaması. Türkiye: {fmtDec(turkiye.yasKadin)} / {fmtDec(turkiye.yasErkek)}</p>
          <ol className="mt-3 list-decimal space-y-1.5 pl-6">{yasli.slice(0, 10).map((i) => <li key={i.slug}>{ilLink(i)}: {fmtDec(i.yasKadin)} / {fmtDec(i.yasErkek)}</li>)}</ol>
          <p className="mt-3 text-sm text-muted">Kadınlarda en düşük: {yasli.slice(-3).reverse().map((i) => `${i.il} (${fmtDec(i.yasKadin)})`).join(", ")}.</p>
        </Card>
      </div>

      <Card className="p-5 sm:p-6">
        <h2 className="font-display text-2xl font-semibold text-plum">En çok evlenme kaydedilen 50 ilçe</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead><tr className="border-b border-line text-muted"><th className={TH}>Sıra</th><th className={TH}>İlçe</th><th className={TH}>İl</th><th className={TH}>{TUIK_YIL}</th><th className={TH}>{TUIK_YIL - 1}</th><th className={TH}>Bin kişide</th></tr></thead>
            <tbody>
              {ilceler.slice(0, 50).map((d, i) => (
                <tr key={`${d.ilSlug}/${d.slug}`} className="border-b border-line/60">
                  <td className={TD}>{i + 1}</td>
                  <td className={TD}><Link href={`/${d.ilSlug}/${d.slug}`} className="font-medium text-brand hover:underline">{ilceAdi(d.ilSlug, d.slug)}</Link></td>
                  <td className={TD}>{d.il}</td><td className={TD}>{fmtInt(d.y2025)}</td><td className={TD}>{fmtInt(d.y2024)}</td><td className={TD}>{fmtDec(d.oran)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-5 sm:p-6">
        <h2 className="font-display text-2xl font-semibold text-plum">81 ilin tamamı</h2>
        <p className="mt-2 text-sm text-muted">İl adına dokununca o ilin düğün rehberi ve ilçeleri açılır.</p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead><tr className="border-b border-line text-muted"><th className={TH}>Sıra</th><th className={TH}>İl</th><th className={TH}>{TUIK_YIL}</th><th className={TH}>{TUIK_YIL - 1}</th><th className={TH}>Değişim</th><th className={TH}>Bin kişide</th><th className={TH}>En yoğun ay</th><th className={TH}>İlk evlenme yaşı (K/E)</th></tr></thead>
            <tbody>
              {iller.map((x, i) => (
                <tr key={x.slug} className="border-b border-line/60">
                  <td className={TD}>{i + 1}</td><td className={TD}>{ilLink(x)}</td><td className={TD}>{fmtInt(x.y2025)}</td><td className={TD}>{fmtInt(x.y2024)}</td><td className={TD}>{yon(x.degisim)}</td><td className={TD}>{fmtDec(x.oran)}</td><td className={TD}>{x.aylar[0]}</td><td className={TD}>{fmtDec(x.yasKadin)} / {fmtDec(x.yasErkek)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <PlanCtaBox />
    </div>
  );
}
