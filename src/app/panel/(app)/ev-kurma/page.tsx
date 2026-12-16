import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Ev Kurma Merkezim" };

export default async function Page() {
  await requireCouple();
  return (
    <ComingSoon
      title="Ev Kurma Merkezim"
      icon="Sofa"
      phase="Faz 5"
      description="Oda fotoğrafları ve ölçülerinizle yapay zekâ destekli ev tasarımı; pazaryerindeki gerçek ürünlerle eşleştirme."
      features={["Salon, yatak odası, mutfak tasarımı", "Mobilya ve beyaz eşya önerisi", "Komple ev kurma paketi için teklif"]}
      dependsOn={["Görüntü üretim modeli sağlayıcısı"]}
    />
  );
}
