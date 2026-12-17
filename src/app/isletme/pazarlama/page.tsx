import { ComingSoon } from "@/components/panel/coming-soon";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Pazarlama & Reklam" };

export default async function Page() {
  await requireBusiness();
  return (
    <ComingSoon
      title="Pazarlama & Reklam"
      icon="Megaphone"
      phase="Faz 3+"
      description="Kampanyalar ve (ileride) sponsorlu görünürlük. Sponsorlu sonuçlar her zaman açıkça belirtilir."
      features={["Kampanya yönetimi", "Sponsorlu ilan (yönetici etkinleştirince)"]}
    />
  );
}
