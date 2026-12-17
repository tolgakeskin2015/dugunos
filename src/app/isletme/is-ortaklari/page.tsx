import { ComingSoon } from "@/components/panel/coming-soon";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Tedarikçiler & İş Ortakları" };

export default async function Page() {
  await requireBusiness();
  return (
    <ComingSoon
      title="Tedarikçiler & İş Ortakları"
      icon="Handshake"
      phase="Faz 2–3 — İşletmeler arası ticaret ağı"
      description="Diğer işletmelerle iş ortaklığı, ortak paket, müşteri yönlendirme ve tedarik."
      features={["İş ortaklığı talebi", "Ortak paket: kapsam, sorumluluk, fiyat ve ödeme koşulları ayrı ayrı", "Tedarikçi bulma, ekipman kiralama, toptan talep", "Gizli maliyetler ve müşteri verileri izinsiz paylaşılmaz"]}
    />
  );
}
