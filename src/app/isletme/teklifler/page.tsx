import { ComingSoon } from "@/components/panel/coming-soon";
import { requireBusiness } from "@/server/authz";

export const metadata = { title: "Teklif ve İhaleler" };

export default async function Page() {
  await requireBusiness();
  return (
    <ComingSoon
      title="Teklif ve İhaleler"
      icon="Gavel"
      phase="Faz 2 — Pazaryeri ve teklif motoru"
      description="Sektörünüze, hizmet bölgenize ve müsaitliğinize uygun müşteri talepleri ve komple evlilik ihaleleri."
      features={["Yalnızca ilgili taleplerin bildirimi", "Tek hizmete veya birden fazla hizmete teklif", "İş ortaklarıyla ortak paket teklifi", "Alternatif ürün, geçerlilik süresi ve ödeme planı", "Teklifler gizlidir; rakipler göremez"]}
    />
  );
}
