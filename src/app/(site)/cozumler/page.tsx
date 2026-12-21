import { FeatureList, Hero, type Feature } from "@/components/public/marketing";

export const metadata = { title: "Çözümler", alternates: { canonical: "/cozumler" } };

const FEATURES: Feature[] = [
  { id: "ihale", icon: "Gavel", title: "Evlilik İhale Merkezi", status: "live", text: "İhtiyacınızı bir kez yazın; bölgenizdeki doğrulanmış işletmeler teklif versin, siz yan yana karşılaştırıp seçin.", points: ["Bölge ve kategori eşleşmesi", "Teklif karşılaştırma ve soru sorma", "İletişim bilgileriniz teklif kabulüne kadar gizli", "Çift onayı olmadan işlem yapılmaz"] },
  { id: "yapay-zeka", icon: "Sparkles", title: "Akıllı Asistan", status: "live", text: "Gerçek bütçe, tarih ve listelerinize bakarak sıradaki adımları ve eksikleri gösterir.", points: ["Bütçe ve ödeme uyarıları", "Eksik hazırlık hatırlatmaları", "Verileriniz dışarıya gönderilmez"] },
  { id: "salon-tasarimi", icon: "LayoutGrid", title: "Masa ve oturma planı", status: "live", text: "Masalarınızı oluşturun, misafirlerinizi sürükleyip yerleştirin; kapasite ve LCV yanıtları anında hesaplanır.", points: ["Masa şekli ve kapasite", "Otomatik yerleştirme", "Mekân için masa listesi (Excel)"] },
  { id: "toplu-ceyiz", icon: "Sofa", title: "Çeyiz ve ev kurma", status: "live", text: "Çeyiz listenizi, mobilya ve beyaz eşya alımlarınızı oda oda, bütçesiyle takip edin.", points: ["Hazır çeyiz listeleri", "Oda ölçüleri ve alınacaklar", "Sipariş ve teslimat takibi", "Taşınma ve abonelik kontrol listesi"] },
  { id: "belgeler", icon: "ScrollText", title: "Sözleşme ve belgeler", status: "live", text: "İşletmenin gönderdiği sözleşmeyi panelinizden okuyup onaylayın; makbuz ve faturalarınızı tek yerde saklayın.", points: ["Onay tarihi kayda alınır", "Belgeleri yalnızca siz ve eşiniz görür", "Sözleşme öncesi kontrol listesi"] },
  { id: "balayi", icon: "Plane", title: "Balayı planlayıcı", status: "live", text: "Rota, uçuş, otel ve turlarınızı, bütçenizi ve yolculuk öncesi hazırlıklarınızı tek ekranda toplayın.", points: ["Geri sayım ve bütçe", "Rezervasyon durumları", "Pasaport, vize ve sigorta kontrol listesi"] },
];

export default function Page() {
  return (
    <>
      <Hero eyebrow="Çözümler" title="Evliliğin akıllı hali" text="Teklif toplamaktan masa planına, sözleşme onayından balayına kadar evlilik hazırlığınızın her adımı tek yerde. Çiftler için tamamen ücretsizdir." cta={[{ label: "Ücretsiz başla", href: "/kayit" }, { label: "Çiftler için", href: "/ciftler-icin" }]} image="/images/hero-cift.webp" />
      <FeatureList items={FEATURES} />
    </>
  );
}
