import { ComingSoon } from "@/components/panel/coming-soon";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Yapay Zekâ Asistanı" };

export default async function Page() {
  await requireBusiness();
  return (
    <ComingSoon
      title="Yapay Zekâ Asistanı"
      icon="Bot"
      phase="Faz 4 — Yapay zekâ"
      description="Yalnızca işletmenizin verilerini kullanan asistan. Tanımlamadığınız fiyatları uydurmaz; onayınız olmadan sözleşme, fiyat değişikliği veya tahsilat yapmaz."
      features={["Talep analizi ve teklif taslağı", "Müsaitlik kontrolü ve randevu önerisi", "Satış ve doluluk raporu", "Kampanya ve sosyal medya içerikleri", "Geciken ödeme hatırlatma"]}
      dependsOn={["Yapay zekâ sağlayıcısı API anahtarı (ücretli servis — onayınız gerekir)"]}
    />
  );
}
