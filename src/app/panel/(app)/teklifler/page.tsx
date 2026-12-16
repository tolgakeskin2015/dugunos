import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Tekliflerim" };

export default async function Page() {
  await requireCouple("offers");
  return (
    <ComingSoon
      title="Tekliflerim"
      icon="FileText"
      phase="Faz 2 — Pazaryeri ve teklif motoru"
      description="Tüm ihtiyaçlarınızı tek talepte yayınlayıp ilgili, hizmet bölgesi ve müsaitliği uygun işletmelerden gizli ve bağımsız teklifler alacağınız Komple Evlilik İhale Merkezi."
      features={["Tek talepte çoklu hizmet (salon, gelinlik, fotoğraf, çeyiz…)", "Yalnızca ilgili sektör ve bölgedeki işletmelere bildirim", "Fiyat, kapsam, müsaitlik ve iptal koşullarına göre karşılaştırma", "Tekliflerden ekonomik / standart / premium paket oluşturma", "Teklif geçerlilik süresi ve ödeme planı"]}
    />
  );
}
