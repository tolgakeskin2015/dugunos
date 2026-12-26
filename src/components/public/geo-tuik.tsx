import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { ADNKS_KAYNAK_URL, TUIK_KAYNAK_URL, TUIK_YIL, fmtDec, fmtInt, type CityMarriage, type DistrictMarriage } from "@/lib/tuik";
import type { Faq } from "@/lib/geo-faq";

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="rounded-xl bg-ivory p-4 ring-1 ring-line">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-ink">{value}</p>
      {note && <p className="text-sm text-muted">{note}</p>}
    </div>
  );
}

const change = (p: number | null) => (p === null ? undefined : p === 0 ? `${TUIK_YIL - 1} ile aynı` : `${TUIK_YIL - 1} yılına göre %${fmtDec(Math.abs(p))} ${p > 0 ? "artış" : "düşüş"}`);

function Source() {
  return (
    <p className="mt-3 text-xs leading-5 text-muted">
      Kaynak: TÜİK Evlenme İstatistikleri, {TUIK_YIL} (<a href={TUIK_KAYNAK_URL} className="underline hover:text-brand" rel="nofollow noopener" target="_blank">veri portalı</a>) ve Adrese Dayalı Nüfus Kayıt Sistemi, {TUIK_YIL} (<a href={ADNKS_KAYNAK_URL} className="underline hover:text-brand" rel="nofollow noopener" target="_blank">veri portalı</a>). Değişim, sıralama ve bin kişi başına evlenme bu verilerden hesaplanmıştır. <Link href="/dugun-istatistikleri" className="font-medium text-brand hover:underline">81 ilin düğün istatistikleri</Link>
    </p>
  );
}

/** İl sayfası: TÜİK evlilik verileri ve en çok evlenilen ilçeler. */
export function CityMarriageCard({ m, citySlug, districtNames }: { m: CityMarriage; citySlug: string; districtNames: Map<string, string> }) {
  const top = m.topDistricts.slice(0, 8);
  return (
    <Card className="p-5 sm:p-6">
      <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-plum"><Icon name="BarChart3" className="size-5 text-brand" />{m.il} evlilik istatistikleri</h2>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Stat label={`${TUIK_YIL} evlenme sayısı`} value={fmtInt(m.y2025)} note={change(m.changePct)} />
        <Stat label="Türkiye sıralaması" value={`${m.rank}. il`} note={`${m.rankOf} il arasında`} />
        <Stat label="En çok evlenilen aylar" value={m.topMonths[0]} note={m.topMonths.slice(1).join(", ")} />
        <Stat label="Ortalama ilk evlenme yaşı" value={`${fmtDec(m.ageFemale)} / ${fmtDec(m.ageMale)}`} note={`Kadın / erkek · Türkiye: ${fmtDec(m.trAgeFemale)} / ${fmtDec(m.trAgeMale)}`} />
        <Stat label={`Nüfus (${TUIK_YIL})`} value={fmtInt(m.nufus)} note={m.beldeKoyPct > 0 ? `Nüfusun %${fmtDec(m.beldeKoyPct)} kadarı belde ve köylerde` : undefined} />
        <Stat label="Bin kişi başına evlenme" value={fmtDec(m.rate)} note={`Türkiye: ${fmtDec(m.trRate)}`} />
      </div>
      {top.length > 0 && (
        <>
          <h3 className="mt-5 mb-2 font-semibold text-ink">En çok evlenmenin olduğu ilçeler ({TUIK_YIL})</h3>
          <ol className="grid grid-cols-1 gap-x-8 gap-y-1 text-sm sm:grid-cols-2">
            {top.map((d, i) => (
              <li key={d.slug} className="flex justify-between border-b border-line/60 py-1.5">
                <Link href={`/${citySlug}/${d.slug}`} className="hover:text-brand">{i + 1}. {districtNames.get(d.slug) ?? d.slug}</Link>
                <span className="tabular-nums text-muted">{fmtInt(d.n)}</span>
              </li>
            ))}
          </ol>
        </>
      )}
      <Source />
    </Card>
  );
}

/** İlçe sayfası: ilçenin TÜİK evlilik verisi + il geneli mevsimsellik. */
export function DistrictMarriageCard({ name, cityName, d, m }: { name: string; cityName: string; d: DistrictMarriage; m: CityMarriage }) {
  return (
    <Card className="p-5 sm:p-6">
      <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-plum"><Icon name="BarChart3" className="size-5 text-brand" />{name} evlilik istatistikleri</h2>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Stat label={`${TUIK_YIL} evlenme sayısı`} value={fmtInt(d.y2025)} note={change(d.changePct)} />
        <Stat label={`${cityName} içindeki sırası`} value={`${d.rankInCity}. ilçe`} note={`${d.districtsInCity} ilçe arasında · il içindeki payı %${fmtDec(d.sharePct)}`} />
        <Stat label={`En çok evlenilen aylar (${cityName} geneli)`} value={m.topMonths[0]} note={m.topMonths.slice(1).join(", ")} />
        <Stat label={`Ortalama ilk evlenme yaşı (${cityName})`} value={`${fmtDec(m.ageFemale)} / ${fmtDec(m.ageMale)}`} note="Kadın / erkek" />
        <Stat label={`Nüfus (${TUIK_YIL})`} value={fmtInt(d.nufus)} note={d.beldeKoyPct > 0 ? `Nüfusun %${fmtDec(d.beldeKoyPct)} kadarı belde ve köylerde` : undefined} />
        <Stat label="Bin kişi başına evlenme" value={fmtDec(d.rate)} note={`${cityName}: ${fmtDec(d.cityRate)} · Türkiye: ${fmtDec(m.trRate)}`} />
      </div>
      <Source />
    </Card>
  );
}

/** TÜİK verisine dayalı sık sorulanlar (il veya ilçe). */
export function marriageFaq(input: { place: string; cityName: string; m: CityMarriage; d?: DistrictMarriage | null }): Faq[] {
  const { place, cityName, m, d } = input;
  const out: Faq[] = [];
  const n = d ? d.y2025 : m.y2025;
  const ch = d ? d.changePct : m.changePct;
  out.push({
    s: `${place} bölgesinde yılda kaç düğün yapılıyor?`,
    c: `TÜİK verilerine göre ${TUIK_YIL} yılında ${place} için ${fmtInt(n)} evlenme kaydedildi${ch === null ? "" : `; bu sayı bir önceki yıla göre %${fmtDec(Math.abs(ch))} ${ch >= 0 ? "arttı" : "azaldı"}`}.${d ? ` İlçe, ${cityName} ilinin ${d.districtsInCity} ilçesi arasında ${d.rankInCity}. sırada.` : ` ${cityName}, evlenme sayısında ${m.rankOf} il arasında ${m.rank}. sırada.`} Bu, ${fmtInt(d ? d.nufus : m.nufus)} kişilik nüfusa göre bin kişi başına ${fmtDec(d ? d.rate : m.rate)} evlenme demek (Türkiye: ${fmtDec(m.trRate)}).`,
  });
  out.push({
    s: `${cityName} ilinde en çok hangi aylarda düğün yapılıyor?`,
    c: `TÜİK'in ${TUIK_YIL} verilerine göre ${cityName} ilinde en çok evlenmenin gerçekleştiği aylar sırasıyla ${m.topMonths.join(", ")}. Bu aylarda mekân, fotoğrafçı ve organizasyon talebi yüksek olduğundan rezervasyonu erken yapmak avantaj sağlar.`,
  });
  out.push({
    s: `${cityName} ilinde ortalama evlenme yaşı kaç?`,
    c: `TÜİK verilerine göre ${TUIK_YIL} yılında ${cityName} ilinde ortalama ilk evlenme yaşı kadınlarda ${fmtDec(m.ageFemale)}, erkeklerde ${fmtDec(m.ageMale)}. Türkiye ortalaması kadınlarda ${fmtDec(m.trAgeFemale)}, erkeklerde ${fmtDec(m.trAgeMale)}.`,
  });
  return out;
}
