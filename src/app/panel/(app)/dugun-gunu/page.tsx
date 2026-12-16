import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Düğün Günüm" };

export default async function Page() {
  await requireCouple("wedding_day");
  return (
    <ComingSoon
      title="Düğün Günüm"
      icon="CalendarHeart"
      phase="Faz 3 — Düğün günü canlı operasyon merkezi"
      description="Düğün günü tüm hizmet sağlayıcıların ortak operasyon takvimine bağlandığı canlı takip ekranı."
      features={["Saatlik program (kuaför, gelinlik teslimi, fotoğraf…)", "Görev durumları: bekliyor, yolda, başladı, tamamlandı, gecikme", "Gecikmede anlık bildirim", "Her işletme yalnızca kendi görevlerini görür"]}
    />
  );
}
