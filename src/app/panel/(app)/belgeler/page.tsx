import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Belgeler & Sözleşmeler" };

export default async function Page() {
  await requireCouple("documents");
  return (
    <ComingSoon
      title="Belgeler & Sözleşmeler"
      icon="Files"
      phase="Faz 3"
      description="İşletmelerle yaptığınız sözleşmeler, onay süreçleri ve belgeler."
      features={["Sözleşme onayı ve elektronik imza ayrı süreçler", "Yetkili e-imza hizmeti entegrasyonu", "Fatura bağlantıları"]}
      dependsOn={["Yetkili elektronik imza sağlayıcısı"]}
    />
  );
}
