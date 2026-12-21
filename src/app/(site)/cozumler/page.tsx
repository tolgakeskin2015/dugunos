import { FeatureList, Hero, type Feature } from "@/components/public/marketing";

export const metadata = { title: "Çözümler", alternates: { canonical: "/cozumler" } };

const FEATURES: Feature[] = [
  { id: "ihale", icon: "Gavel", title: "Evlilik İhale Merkezi", status: "planned", phase: "Faz 2", text: "Çiftler ihtiyaçlarını bir kez yazar; uygun işletmeler teklif verir.", points: ["Bölge ve kategori eşleşmesi", "Teklif karşılaştırma", "Çift onayı olmadan işlem yapılmaz"] },
  { id: "yapay-zeka", icon: "BrainCircuit", title: "Yapay Zekâ Asistanı", status: "planned", phase: "Faz 4", text: "Gerçek bütçe, tarih ve tercih verilerinize göre öneriler sunar.", points: ["Bütçe dağılımı önerisi", "Eksik hazırlık uyarıları", "Kişisel veriler en aza indirilerek işlenir"] },
  { id: "salon-tasarimi", icon: "Box", title: "3D salon ve dekor tasarımı", status: "planned", phase: "Faz 4", text: "Salon yerleşimi ve dekorasyonu sanal ortamda planlayın.", points: ["Masa yerleşimi", "Dekor seçenekleri", "Oturma planı"] },
  { id: "toplu-ceyiz", icon: "Sofa", title: "Toplu çeyiz alımı", status: "planned", phase: "Faz 3", text: "Çeyiz listenizi oluşturun, toplu alımda avantajlı teklifler alın.", points: ["Hazır çeyiz listeleri", "Mağaza teklifleri", "Teslimat takibi"] },
];

export default function Page() {
  return (
    <>
      <Hero eyebrow="Çözümler" title="Evliliğin akıllı hali" text="DüğünOS adım adım büyüyor. Aşağıdaki çözümler yol haritamızdadır; hazır olduklarında bu sayfada 'Kullanımda' olarak işaretlenecektir." cta={[{ label: "Ücretsiz başla", href: "/kayit" }, { label: "Kullanımdaki özellikler", href: "/ciftler-icin" }]} image="/images/hero-cift.webp" />
      <FeatureList items={FEATURES} />
    </>
  );
}
