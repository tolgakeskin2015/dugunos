import { FeatureList, Hero, type Feature } from "@/components/public/marketing";

export const metadata = { title: "İşletmeler İçin", description: "Düğün sektörü işletmeleri için rezervasyon, müşteri, operasyon ve finans yönetim sistemi.", alternates: { canonical: "/isletmeler-icin" } };

const FEATURES: Feature[] = [
  { icon: "CalendarCheck", title: "Rezervasyon ve takvim", status: "live", text: "Salon, gelinlik, araç veya ekip gibi kaynaklarınızı tanımlayın; çakışan rezervasyon sistem tarafından engellenir.", points: ["Kaynak bazlı çift rezervasyon koruması", "Temizlik / hazırlık tampon süresi", "Randevu ve prova takibi"] },
  { icon: "UserRound", title: "Müşteri yönetimi (CRM)", status: "live", text: "Görüştüğünüz çiftleri aşamalara göre takip edin.", points: ["Aday → teklif → kazanıldı akışı", "Etkinlik tarihi ve iletişim bilgileri", "Müşteri verileri yalnızca sizin işletmenizde"] },
  { icon: "Wallet", title: "Tahsilat ve finans", status: "live", text: "Kapora, taksit ve iadeleri kaydedin; aylık ciro ve bekleyen alacaklarınızı görün.", points: ["Rezervasyona bağlı tahsilat", "Aylık ciro grafiği", "Bekleyen alacak hesabı"] },
  { icon: "ClipboardList", title: "Operasyon ve görevler", status: "live", text: "Etkinlik hazırlıklarını görev olarak planlayın.", points: ["Tarihli görevler", "Geciken görev uyarısı", "Ekip listesi"] },
  { icon: "Gavel", title: "Teklif ve ihale merkezi", status: "planned", phase: "Faz 2", text: "Bölgenizdeki çiftlerin taleplerine teklif verin.", points: ["Kategori ve bölge eşleşmesi", "Teklif şablonları", "Teklif takibi"] },
  { id: "b2b", icon: "Network", title: "İşletmeler arası ticaret", status: "planned", phase: "Faz 3", text: "Salon, organizasyon, fotoğraf ve diğer işletmelerle ortak paketler oluşturun.", points: ["İş ortaklığı ağı", "Ortak paket ve gelir paylaşımı", "Tedarikçi yönetimi"] },
];

export default function Page() {
  return (
    <>
      <Hero eyebrow="İşletmeler için" title="Düğün işletmeniz için yönetim sistemi" text="Rezervasyondan tahsilata işletmenizi tek panelden yönetin. Kayıt ücretsizdir; belgeleriniz doğrulandıktan sonra pazaryerinde yayınlanırsınız." cta={[{ label: "Ücretsiz işletme kaydı", href: "/kayit/isletme" }, { label: "Çözümler", href: "/cozumler" }]} image="/images/panel-salon.webp" highlights={["Ücretsiz kayıt", "Doğrulanmış işletme rozeti", "Ücretli öne çıkarma yok"]} />
      <FeatureList items={FEATURES} />
    </>
  );
}
