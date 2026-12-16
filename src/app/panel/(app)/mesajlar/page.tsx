import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Mesajlarım" };

export default async function Page() {
  await requireCouple();
  return (
    <ComingSoon
      title="Mesajlarım"
      icon="MessageSquare"
      phase="Faz 2"
      description="İşletmelerle talep, teklif ve rezervasyon bazlı yazışmalar."
      features={["Teklif bazlı konuşmalar", "Okundu bilgisi", "Gerçek zamanlı bildirim"]}
    />
  );
}
