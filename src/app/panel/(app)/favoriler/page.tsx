import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Favorilerim" };

export default async function Page() {
  await requireCouple();
  return (
    <ComingSoon
      title="Favorilerim"
      icon="Heart"
      phase="Faz 2"
      description="Beğendiğiniz işletme, ürün ve paketler. Kişisel favoriler eşinize gösterilmez; isterseniz ortak listeye ekleyebilirsiniz."
      features={["Kişisel ve ortak favoriler", "Favorilerden teklif isteme"]}
    />
  );
}
