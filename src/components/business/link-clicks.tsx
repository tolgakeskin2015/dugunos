import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { FirmLinkIcon } from "@/components/ui/firm-link-icon";
import { FIRM_LINKS, type FirmLinkKind } from "@/lib/firm-links";
import type { LinkClicks } from "@/server/link-clicks";

/** Son 30 günde DüğünOS profilinden firmanın hesaplarına ve sitesine geçenler */
export function LinkClicksCard({ links, clicks }: { links: { kind: FirmLinkKind }[]; clicks: LinkClicks }) {
  const max = Math.max(1, ...links.map((l) => clicks.byKind[l.kind]));
  return (
    <Card>
      <CardHeader title="Profilinizden hesaplarınıza geçenler" icon="Share2" action={{ label: links.length ? "Bağlantıları düzenle" : "Bağlantı ekle", href: "/isletme/ayarlar#baglantilar" }} />
      {links.length === 0 ? (
        <p className="px-5 pb-5 text-sm text-muted">Profilinize Instagram, Google yorumları ya da web sitenizi <Link href="/isletme/ayarlar#baglantilar" className="font-semibold text-brand hover:underline">ekleyin</Link>; DüğünOS&apos;tan kaç kişinin geçtiğini burada görün.</p>
      ) : (
        <div className="px-5 pb-5">
          <p className="text-sm text-muted"><span className="mr-1.5 text-2xl font-bold text-ink">{clicks.total.toLocaleString("tr-TR")}</span>tıklama, son 30 gün</p>
          <ul className="mt-3 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
            {links.map(({ kind }) => (
              <li key={kind}>
                <div className="flex items-center gap-2"><FirmLinkIcon kind={kind} className="text-plum" /><span className="flex-1">{FIRM_LINKS[kind].label}</span><span className="font-semibold tabular-nums">{clicks.byKind[kind].toLocaleString("tr-TR")}</span></div>
                <div aria-hidden className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-powder-50"><div className="h-full rounded-full bg-brand" style={{ width: `${(clicks.byKind[kind] / max) * 100}%` }} /></div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted">Kendi ekibinizin tıklamaları ve aynı kişinin bir saat içindeki tekrarları sayılmaz. Kimin tıkladığı kaydedilmez.</p>
        </div>
      )}
    </Card>
  );
}
