import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Çeyiz Listem" };

export default async function Page() {
  await requireCouple("trousseau");
  return (
    <ComingSoon
      title="Çeyiz Listem"
      icon="Gift"
      phase="Faz 3 / Faz 5 (toplu alım)"
      description="Marka, model, adet ve bütçe ile detaylı çeyiz listesi; mağazalardan liste bazlı teklif ve gönüllü toplu satın alma grupları."
      features={["Kategori bazlı çeyiz listesi", "Liste tamamına veya ürüne teklif", "Toplu satın alma grupları (Faz 5)", "Aile üyeleriyle sınırlı paylaşım"]}
    />
  );
}
