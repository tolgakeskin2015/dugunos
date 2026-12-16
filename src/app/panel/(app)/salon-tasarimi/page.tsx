import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Salon Tasarımım" };

export default async function Page() {
  await requireCouple();
  return (
    <ComingSoon
      title="Salon Tasarımım"
      icon="LayoutGrid"
      phase="Faz 5 (ilk sürüm: 2B yerleşim)"
      description="Salonun dijital ikizi üzerinde masa düzeni, çiçek, ışık, sahne ve dans pistini tasarlama."
      features={["2B masa yerleşim planı", "Kapasite kontrolü", "Tasarıma göre organizasyon firmalarından teklif", "Ölçülere dayalı 3B tasarım (ileri sürüm)"]}
    />
  );
}
