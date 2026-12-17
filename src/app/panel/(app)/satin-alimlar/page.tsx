import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Satın Alımlarım" };

export default async function Page() {
  await requireCouple("purchases");
  return (
    <ComingSoon
      title="Satın Alımlarım"
      icon="ShoppingBag"
      phase="Faz 2–3"
      description="Pazaryerinden verdiğiniz siparişler, teslimat ve iade takibi."
      features={["Sipariş ve teslimat durumu", "İade ve garanti", "Bütçeye otomatik yansıma"]}
    />
  );
}
