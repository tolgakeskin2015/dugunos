import { FeatureList, Hero, type Feature } from "@/components/public/marketing";

export const metadata = { title: "Çiftler İçin", description: "Evlilik planınızı, bütçenizi ve tüm hazırlıklarınızı tek yerden, eşinizle birlikte yönetin.", alternates: { canonical: "/ciftler-icin" } };

const FEATURES: Feature[] = [
  { id: "plan", icon: "ListChecks", title: "Akıllı evlilik planı", status: "live", text: "Düğün tarihinize, şehrinize ve tercihlerinize göre kişisel bir hazırlık planı oluşturulur.", points: ["İhtiyaç analizi ile kişisel görev listesi", "Geri sayım ve hazırlık oranı", "Geciken görev uyarıları"] },
  { id: "ortak-hesap", icon: "HeartHandshake", title: "Ortak çift hesabı", status: "live", text: "Eşinizi davet edin, aynı plan üzerinde birlikte çalışın. Aile üyelerine veya planlayıcıya yalnızca izin verdiğiniz bölümleri açın.", points: ["Bölüm bazında erişim izni", "Özel notlar ve özel harcamalar yalnızca size görünür", "Davetler e-posta adresine özel ve süreli"] },
  { id: "butce", icon: "Wallet", title: "Bütçe yönetimi", status: "live", text: "Toplam bütçenizi kategorilere dağıtın; planlanan, sözleşmeli ve ödenen tutarları ayrı ayrı izleyin.", points: ["Kapora ve taksit takibi", "Kategori bazlı harcama", "Kalan bütçe ve aşım uyarıları"] },
  { icon: "Users", title: "Misafir listesi", status: "live", text: "Misafirlerinizi gruplara ayırın, katılım durumlarını takip edin.", points: ["Gelin / damat / ortak taraf", "Katılım durumu", "Kişi sayısı hesaplama"] },
  { icon: "Gavel", title: "Teklif toplama ve karşılaştırma", status: "planned", phase: "Faz 2", text: "İhtiyacınızı bir kez yazın; uygun işletmelerden teklif alın ve yan yana karşılaştırın.", points: ["Kategori ve bölgeye göre yönlendirme", "Fiyat, kapsam ve koşul karşılaştırması", "Onayınız olmadan rezervasyon yapılmaz"] },
  { icon: "CalendarHeart", title: "Düğün günü akışı", status: "planned", phase: "Faz 3", text: "Düğün günü tüm firmaların görevlerini tek ekranda canlı takip edin.", points: ["Saat saat program", "Firma bazlı durum takibi", "Anlık bildirimler"] },
];

export default function Page() {
  return (
    <>
      <Hero eyebrow="Çiftler için" title="Evliliğinizi birlikte, tek yerden planlayın" text="Planlama, bütçe, misafirler ve tüm hazırlıklar eşinizle ortak bir hesapta. Ücretsiz." cta={[{ label: "Ücretsiz hesap oluştur", href: "/kayit/cift" }, { label: "Kategorileri keşfet", href: "/kategoriler" }]} />
      <FeatureList items={FEATURES} />
    </>
  );
}
