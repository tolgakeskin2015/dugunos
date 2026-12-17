import { ComingSoon } from "@/components/panel/coming-soon";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Paket & Hizmet Yönetimi" };

export default async function Page() {
  await requireBusiness();
  return (
    <ComingSoon
      title="Paket & Hizmet Yönetimi"
      icon="Package"
      phase="Faz 2"
      description="Ürün ve hizmet kataloğu, paketler, stok ve sektöre özel özellikler."
      features={["Ürün, varyant, barkod ve stok", "Hizmetler: kişi başı, saatlik, sezon / hafta sonu fiyatları", "Paket oluşturma", "Sektörel modüller (Gelinlik OS, Salon OS, Kuyumcu OS…)"]}
    />
  );
}
