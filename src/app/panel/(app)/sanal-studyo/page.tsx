import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Sanal Gelinlik Stüdyosu" };

export default async function Page() {
  await requireCouple();
  return (
    <ComingSoon
      title="Sanal Gelinlik Stüdyosu"
      icon="WandSparkles"
      phase="Faz 5 — İleri teknolojiler"
      description="Fotoğrafınızı yükleyerek işletme kataloglarındaki gelinlik ve damatlıkları yapay zekâ ile görselleştirme."
      features={["Gelinlik / damatlık deneme", "Saç, makyaj, duvak ve aksesuar önizleme", "Gerçek mağazadan prova randevusu", "Fotoğraflar yalnızca açık izninizle işlenir ve istediğiniz an silinir", "Görselleştirme beden uyumu garantisi değildir"]}
      dependsOn={["Görüntü üretim modeli sağlayıcısı (ücretli servis — onayınız gerekir)"]}
    />
  );
}
