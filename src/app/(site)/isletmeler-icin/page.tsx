import { FeatureList, Hero, type Feature } from "@/components/public/marketing";

export const metadata = { title: "İşletmeler İçin", description: "Düğün sektörü işletmeleri için rezervasyon, müşteri, operasyon ve finans yönetim sistemi.", alternates: { canonical: "/isletmeler-icin" } };

const FEATURES: Feature[] = [
  { icon: "CalendarCheck", title: "Rezervasyon ve takvim", status: "live", text: "Salon, gelinlik, araç veya ekip gibi kaynaklarınızı tanımlayın; çakışan rezervasyon sistem tarafından engellenir.", points: ["Kaynak bazlı çift rezervasyon koruması", "Temizlik / hazırlık tampon süresi", "Randevu ve prova takibi"] },
  { icon: "UserRound", title: "Müşteri yönetimi (CRM)", status: "live", text: "Görüştüğünüz çiftleri aşamalara göre takip edin.", points: ["Aday → teklif → kazanıldı akışı", "Etkinlik tarihi ve iletişim bilgileri", "Müşteri verileri yalnızca sizin işletmenizde"] },
  { icon: "Wallet", title: "Tahsilat ve finans", status: "live", text: "Kapora, taksit ve iadeleri kaydedin; aylık ciro ve bekleyen alacaklarınızı görün.", points: ["Rezervasyona bağlı tahsilat", "Aylık ciro grafiği", "Bekleyen alacak hesabı"] },
  { icon: "ClipboardList", title: "Operasyon, ekip ve görevler", status: "live", text: "Etkinlik hazırlıklarını görev olarak planlayın, ekibinizi davet edip görev atayın.", points: ["Personel daveti ve roller", "Rezervasyona bağlı görev atama", "Çiftin düğün günü akışındaki görevleriniz"] },
  { icon: "Gavel", title: "Teklif ve ihale merkezi", status: "live", text: "Bölgenizdeki çiftlerin taleplerine teklif verin; talepler müşteri listenize kendiliğinden düşer.", points: ["Kategori ve bölge eşleşmesi", "Hazır yanıtlar ve takip hatırlatması", "Kaybedilen tekliflerin nedenleri"] },
  { icon: "Package", title: "Paket ve hizmet kataloğu", status: "live", text: "Hizmetlerinizi kişi başı, saatlik veya sabit fiyatla girin; paketlerinizi gerçek fiyatlarıyla yayınlayın.", points: ["Hafta sonu fiyatı", "Paketler profilinizde ve Evlilik Paketleri sayfasında", "Teklifle fiyatlandırma seçeneği"] },
  { icon: "ScrollText", title: "Sözleşme onayı", status: "live", text: "Sözleşmeyi rezervasyona bağlayıp yükleyin; çift panelinden okuyup onaylasın, onay tarihi kayda geçsin.", points: ["Rezervasyona bağlı sözleşme", "Onay bildirimi", "Firma belgeleri tek yerde"] },
  { icon: "BarChart3", title: "Raporlar ve analiz", status: "live", text: "Ciro, doluluk, teklif dönüşümü ve müşteri kaynaklarınızı yalnızca kendi verinizden görün.", points: ["Önümüzdeki 6 ayın doluluğu", "Teklif kazanma oranı ve yanıt süresi", "Excel için dışa aktarma"] },
  { id: "b2b", icon: "Network", title: "İşletmeler arası iş ortaklığı", status: "live", text: "Salon, organizasyon, fotoğraf ve diğer işletmelerle ortaklık kurun; birbirinizi çiftlere önerin.", points: ["Doğrulanmış işletmeler arasında ortaklık talebi", "Karşılıklı yönlendirme veya komisyon koşulu", "Aktif ortaklarınız profilinizde görünür"] },
];

export default function Page() {
  return (
    <>
      <Hero eyebrow="İşletmeler için" title="Düğün işletmeniz için yönetim sistemi" text="Rezervasyondan tahsilata işletmenizi tek panelden yönetin. Kayıt ücretsizdir; belgeleriniz doğrulandıktan sonra pazaryerinde yayınlanırsınız." cta={[{ label: "Ücretsiz işletme kaydı", href: "/kayit/isletme" }, { label: "Çözümler", href: "/cozumler" }]} image="/images/panel-salon.webp" highlights={["Ücretsiz kayıt", "Doğrulanmış işletme rozeti", "Ücretli öne çıkarma yok"]} />
      <FeatureList items={FEATURES} />
    </>
  );
}
