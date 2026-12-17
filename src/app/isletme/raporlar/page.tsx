import { ComingSoon } from "@/components/panel/coming-soon";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Raporlar & Analiz" };

export default async function Page() {
  await requireBusiness();
  return (
    <ComingSoon
      title="Raporlar & Analiz"
      icon="BarChart3"
      phase="Faz 3"
      description="Satış, ciro, doluluk ve müşteri analizleri — yalnızca işletmenizin gerçek verilerinden."
      features={["Ciro ve tahsilat raporları", "Doluluk oranı", "Teklif dönüşüm oranı"]}
    />
  );
}
