import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { formatCurrency, goldFromSettings, goldOrder, pieceProgress, shortPassports, tripMoney } from "@/lib/order-calc";

/** Föyden çıkan hesap: kuyumcuda sipariş tutarı, balayında satış ve ödemeler, çeyiz/mobilyada parça durumu. */
export function DealSummary({ profession, data, settings, endDay }: { profession: string; data: Record<string, unknown>; settings: Record<string, unknown>; endDay: string }) {
  if (profession === "kuyumcu") {
    const gold = goldFromSettings(settings);
    const o = goldOrder(data, gold);
    if (!o.lines.length) return null;
    const stale = o.lines.some((x) => x.gram && !x.isFixed) && gold.updatedOn !== todayISO();
    return (
      <Card>
        <CardHeader title="Sipariş hesabı" icon="Coins" />
        <div className="space-y-3 px-5 pb-5 text-sm">
          <ul className="divide-y divide-line">
            {o.lines.map((x, i) => (
              <li key={i} className="flex items-start gap-3 py-2">
                <span className="min-w-0 flex-1"><span className="block font-medium text-ink">{x.name}</span><span className="block text-xs text-muted">{[x.karat, x.gram && `${x.gram.toLocaleString("tr-TR")} gr`, x.price && x.gram ? `gramı ${formatCurrency(x.price, "TL")}${x.isFixed ? " (sabit)" : ""}` : null].filter(Boolean).join(" · ")}</span></span>
                {x.missing ? <Badge tone="warning">Gram fiyatı yok</Badge> : <span className="font-semibold">{formatTRY(x.total)}</span>}
              </li>
            ))}
          </ul>
          <p className="flex justify-between border-t border-line pt-3 text-base font-semibold"><span>Toplam {o.grams.toLocaleString("tr-TR")} gr</span><span>{formatTRY(o.total)}</span></p>
          {(o.missing > 0 || stale) && <p className="text-xs text-muted">{o.missing > 0 ? "Fiyatı olmayan ayarlar toplama girmedi. " : gold.updatedOn ? `Gram fiyatları en son ${formatDate(gold.updatedOn, { day: "numeric", month: "long" })} günü girildi. ` : ""}<Link href="/isletme/isler#fiyat" className="font-semibold text-brand">Gram fiyatlarını güncelle</Link></p>}
        </div>
      </Card>
    );
  }
  if (profession === "balayi") {
    const t = tripMoney(data);
    const short = shortPassports(data, endDay);
    if (t.sale === null && !t.payments.length && !short.length) return null;
    return (
      <Card>
        <CardHeader title="Satış hesabı" icon="Wallet" />
        <div className="space-y-3 px-5 pb-5 text-sm">
          {short.length > 0 && <p className="rounded-xl bg-amber-50 p-3 text-amber-800">{short.map((x) => `${x.name}: pasaport ${formatDate(x.day)} günü bitiyor`).join(". ")}. Dönüşten sonra 6 aydan az kalıyor; gidilecek ülkenin şartını kontrol edin.</p>}
          <dl className="space-y-2">
            {t.sale !== null && <div className="flex justify-between gap-3"><dt className="text-muted">Satış</dt><dd className="text-right font-semibold">{formatCurrency(t.sale, t.currency)}{t.currency !== "TL" && <span className="block text-xs font-normal text-muted">{t.inTRY === null ? "TL karşılığı için kur yazın" : `${formatTRY(t.inTRY)} karşılığı`}</span>}</dd></div>}
            {t.payments.map((p) => <div key={p.currency} className="flex justify-between gap-3"><dt className="text-muted">Otel ve tedarikçi</dt><dd className="text-right font-semibold">{formatCurrency(p.total, p.currency)}<span className="block text-xs font-normal text-muted">{p.open ? `${formatCurrency(p.open, p.currency)} ödenecek` : "tamamı ödendi"}</span></dd></div>)}
            {t.margin !== null && t.payments.length > 0 && <div className="flex justify-between gap-3 border-t border-line pt-2"><dt className="font-medium">Size kalan</dt><dd className={`font-semibold ${t.margin < 0 ? "text-red-700" : "text-success"}`}>{formatCurrency(t.margin, t.currency)}</dd></div>}
          </dl>
        </div>
      </Card>
    );
  }
  if (profession === "ev") {
    const p = pieceProgress(data);
    if (!p.total) return null;
    return (
      <Card>
        <CardHeader title="Parça durumu" icon="Package" />
        <div className="space-y-2 px-5 pb-5 text-sm">
          <p className="font-semibold text-ink">{p.total} üründen {p.done} tanesi teslim edildi</p>
          <span className="block h-2 overflow-hidden rounded-full bg-powder"><span className="block h-full rounded-full bg-brand" style={{ width: `${(p.done / p.total) * 100}%` }} /></span>
          <p className="text-xs text-muted">{p.depot} ürün depoda, {p.total - p.done - p.depot} ürün bekleniyor</p>
        </div>
      </Card>
    );
  }
  return null;
}
