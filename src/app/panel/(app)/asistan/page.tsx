import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Yapay Zekâ Asistanı" };

export default async function Page() {
  await requireCouple();
  return (
    <ComingSoon
      title="Yapay Zekâ Asistanı"
      icon="Bot"
      phase="Faz 4 — Yapay zekâ"
      description="Gerçek işletme fiyatlarını kullanan, fiyat bilgisi yoksa tahmini olduğunu açıkça belirten evlilik danışmanı."
      features={["Haftalık yapılacaklar ve bütçe dağılımı", "Uygun işletme ve randevu önerileri", "Bütçe aşımı uyarıları ve alternatif paketler", "Onayınız olmadan rezervasyon, satın alma veya ödeme yapmaz"]}
      dependsOn={["Yapay zekâ sağlayıcısı API anahtarı (ücretli servis — onayınız gerekir)"]}
    />
  );
}
