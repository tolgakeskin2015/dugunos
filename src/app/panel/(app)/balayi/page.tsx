import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Balayı Planım" };

export default async function Page() {
  await requireCouple("honeymoon");
  return (
    <ComingSoon
      title="Balayı Planım"
      icon="Plane"
      phase="Faz 3"
      description="Yetki belgesine sahip acentelerden balayı paketleri, rezervasyon ve belgeler."
      features={["Otel / villa paketleri", "Transfer ve aktiviteler", "Voucher ve belgeler", "Tatilliyoruz, E-Balayı, Turixs API entegrasyonu için bağlantı altyapısı"]}
      dependsOn={["Turizm acentesi API anlaşmaları"]}
    />
  );
}
