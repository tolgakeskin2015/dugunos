import Link from "next/link";
import { COMPANY } from "@/lib/company";
import { Logo } from "@/components/ui/logo";

const COLS = [
  { title: "Çiftler", links: [["Çiftler İçin", "/ciftler-icin"], ["Kategoriler", "/kategoriler"], ["Evlilik Paketleri", "/paketler"], ["Gelinlik Modelleri", "/modeller"], ["Kampanyalar", "/kampanyalar"], ["Gerçek Düğünler", "/gercek-dugunler"], ["Ücretsiz Kayıt", "/kayit/cift"]] },
  { title: "Planlama", links: [["Düğün Rehberi", "/rehber"], ["Düğün Hazırlık Listesi", "/rehber/dugun-hazirlik-listesi"], ["Nikâh Belgeleri", "/rehber/nikah-icin-gerekli-belgeler"], ["Ücretsiz Araçlar", "/araclar"], ["Stil Testi", "/stil-testi"]] },
  { title: "İşletmeler", links: [["İşletmeler İçin", "/isletmeler-icin"], ["İşletme Kaydı", "/kayit/isletme"], ["Çözümler", "/cozumler"], ["Akademi", "/akademi"], ["İletişim", "/iletisim"]] },
  { title: "Yasal", links: [["KVKK Aydınlatma Metni", "/yasal/kvkk-aydinlatma-metni"], ["Çerez Politikası", "/yasal/cerez-politikasi"], ["Kullanım Koşulları", "/yasal/kullanim-kosullari"], ["İşletme Sözleşmesi", "/yasal/isletme-sozlesmesi"], ["Tüm Yasal Metinler", "/yasal"], ["Çerez Tercihleri", "/cerez-tercihleri"]] },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <nav aria-label="Yasal bilgiler" className="app-only flex flex-wrap justify-center gap-x-5 gap-y-2 px-4 py-5 text-xs text-muted">
        <Link href="/iletisim">İletişim</Link>
        <Link href="/yasal/kvkk-aydinlatma-metni">KVKK</Link>
        <Link href="/yasal/kullanim-kosullari">Kullanım koşulları</Link>
        <Link href="/hesap-silme">Hesap silme</Link>
      </nav>
      <div className="app-hide mx-auto grid max-w-[1400px] grid-cols-2 gap-x-6 gap-y-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:grid-cols-[1.5fr_repeat(4,1fr)] lg:px-10">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">Evliliğin akıllı hali. Çiftleri ve işletmeleri aynı ekosistemde buluşturan evlilik platformu.</p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <p className="mb-3 text-sm font-semibold text-ink">{c.title}</p>
            <ul className="space-y-2">
              {c.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-muted hover:text-brand">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="app-hide border-t border-line">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted sm:flex-row sm:px-6 lg:px-10">
          <p>© {new Date().getFullYear()} DüğünOS · dugunos.com · {COMPANY.title}</p>
          <p className="font-medium text-plum">Evliliğin akıllı hali.</p>
        </div>
      </div>
    </footer>
  );
}
