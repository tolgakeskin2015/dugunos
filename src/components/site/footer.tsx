import Link from "next/link";
import { Logo } from "@/components/ui/logo";

const COLS = [
  { title: "Çiftler", links: [["Çiftler İçin", "/ciftler-icin"], ["Kategoriler", "/kategoriler"], ["Evlilik Paketleri", "/paketler"], ["Kampanyalar", "/kampanyalar"], ["Gerçek Düğünler", "/gercek-dugunler"], ["Stil Testi", "/stil-testi"], ["Düğün Rehberi", "/rehber"], ["Nikâh Belgeleri", "/rehber/nikah-icin-gerekli-belgeler"], ["Düğün Hazırlık Listesi", "/rehber/dugun-hazirlik-listesi"], ["Ücretsiz Araçlar", "/araclar"], ["Ücretsiz Kayıt", "/kayit/cift"]] },
  { title: "İşletmeler", links: [["İşletmeler İçin", "/isletmeler-icin"], ["İşletme Kaydı", "/kayit/isletme"], ["Çözümler", "/cozumler"], ["Akademi", "/akademi"]] },
  { title: "Yasal", links: [["KVKK Aydınlatma Metni", "/yasal/kvkk-aydinlatma-metni"], ["Çerez Politikası", "/yasal/cerez-politikasi"], ["Kullanım Koşulları", "/yasal/kullanim-kosullari"], ["Çerez Tercihleri", "/cerez-tercihleri"]] },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-white">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-10">
        <div>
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
      <div className="border-t border-line py-5 text-center text-xs text-muted">© {new Date().getFullYear()} DüğünOS · dugunos.com</div>
    </footer>
  );
}
