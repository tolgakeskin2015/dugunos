import { FeatureList, Hero, type Feature } from "@/components/public/marketing";

export const metadata = { title: "Çiftler İçin", description: "Evlilik planı, bütçe, misafir listesi ve davetiye, masa planı, teklif toplama, düğün günü akışı ve hediye defteri: hepsi ücretsiz, eşinizle birlikte tek yerde.", alternates: { canonical: "/ciftler-icin" } };

const FEATURES: Feature[] = [
  { id: "plan", icon: "ListChecks", title: "Akıllı evlilik planı", status: "live", text: "Düğün tarihinize, şehrinize ve tercihlerinize göre kişisel bir hazırlık planı oluşturulur.", points: ["İhtiyaç analizi ile kişisel görev listesi", "Geri sayım ve hazırlık oranı", "Geciken görev uyarıları"] },
  { id: "ortak-hesap", icon: "HeartHandshake", title: "Ortak çift hesabı", status: "live", text: "Eşinizi davet edin, aynı plan üzerinde birlikte çalışın. Aile üyelerine veya planlayıcıya yalnızca izin verdiğiniz bölümleri açın.", points: ["Bölüm bazında erişim izni", "Özel notlar ve özel harcamalar yalnızca size görünür", "Davetler e-posta adresine özel ve süreli"] },
  { id: "butce", icon: "Wallet", title: "Bütçe yönetimi", status: "live", text: "Toplam bütçenizi kategorilere dağıtın; planlanan, sözleşmeli ve ödenen tutarları ayrı ayrı izleyin.", points: ["Kapora ve taksit takibi", "Kategori bazlı harcama", "Kalan bütçe ve aşım uyarıları"] },
  { icon: "Users", title: "Misafir listesi ve online davetiye", status: "live", text: "Misafirlerinizi gruplara ayırın; her birine kişisel davetiye bağlantısı gönderin, katılım yanıtları kendiliğinden listeye düşsün.", points: ["Kına, nikâh, düğün gibi etkinlik bazında katılım", "WhatsApp ile kendi telefonunuzdan gönderim", "Düğün siteniz: yalnızca bağlantıya sahip olanlar görür"] },
  { id: "masa-plani", icon: "LayoutGrid", title: "Masa planı", status: "live", text: "Masaları oluşturun, misafirleri sürükleyip bırakın; kapasite aşımı ve yerleşmeyen misafirler anında görünür.", points: ["Grupları bölmeden otomatik yerleştirme", "Mekân için masa listesi (Excel)", "İsterseniz misafire masa numarası"] },
  { id: "teklif", icon: "Gavel", title: "Teklif toplama ve karşılaştırma", status: "live", text: "İhtiyacınızı bir kez yazın; seçtiğiniz firmalardan teklif alın ve yan yana karşılaştırın.", points: ["İletişim bilgileriniz teklif kabul edilene kadar gizli", "Fiyat, kapsam ve koşul karşılaştırması", "Onayınız olmadan rezervasyon yapılmaz"] },
  { id: "stil-testi", icon: "Palette", title: "Stil testi", status: "live", text: "Düğününüzün tarzını seçin; bölgenizde o tarzda çalışan firmaları neden önerildikleriyle birlikte görün.", points: ["Tarz, bölge, kapasite ve bütçe uyumu", "Ücretli öne çıkarma yok", "Üyelik gerekmez"] },
  { id: "dugun-gunu", icon: "CalendarHeart", title: "Düğün günü akışı", status: "live", text: "Günü saat saat planlayın, her adıma bir sorumlu ve firmanızı atayın; akışı tek bağlantıyla paylaşın.", points: ["Firmalar kendi görevlerini panellerinde görür", "Çakışan saat uyarısı", "Yazdırılabilir / PDF sürüm"] },
  { id: "fotograflar", icon: "Camera", title: "Misafir fotoğrafları", status: "live", text: "Masalara koyacağınız QR kodla misafirleriniz çektikleri fotoğrafları size gönderir.", points: ["Siz onaylamadan hiçbir fotoğraf görünmez", "Misafirlere özel galeri", "Uygulama indirmek gerekmez"] },
  { id: "hediye-defteri", icon: "Gift", title: "Takı ve hediye defteri", status: "live", text: "Kim ne taktı, kim ne hediye etti; hepsi tek yerde. Teşekkür mesajlarını tek tıkla gönderin.", points: ["Altın adetleri ve para toplamları", "Teşekkür takibi", "Yalnızca siz ikiniz görürsünüz"] },
  { id: "gercek-dugunler", icon: "Heart", title: "Gerçek düğün hikâyeleri", status: "live", text: "Düğününüzü fotoğraflarla anlatın, ilham olsun; çalıştığınız firmalar hikâyede yer alsın.", points: ["Yayından önce ekibimiz kontrol eder", "Yalnızca gerçekten çalıştığınız firmalar etiketlenir", "İstediğiniz an yayından kaldırabilirsiniz"] },
];

export default function Page() {
  return (
    <>
      <Hero eyebrow="Çiftler için" title="Evliliğinizi birlikte, tek yerden planlayın" text="Planlama, bütçe, misafirler, davetiye ve düğün günü: tüm hazırlıklar eşinizle ortak bir hesapta. Çiftler için her zaman ücretsiz." cta={[{ label: "Ücretsiz hesap oluştur", href: "/kayit/cift" }, { label: "Stil testini çöz", href: "/stil-testi" }]} image="/images/panel-cift.webp" highlights={["Her zaman ücretsiz", "Eşinizle ortak hesap", "Kart bilgisi gerekmez"]} />
      <FeatureList items={FEATURES} />
    </>
  );
}
