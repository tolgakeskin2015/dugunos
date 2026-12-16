import { ComingSoon } from "@/components/panel/coming-soon";
import { requireCouple } from "@/server/authz";

export const metadata = { title: "Rezervasyonlarım" };

export default async function Page() {
  await requireCouple("reservations");
  return (
    <ComingSoon
      title="Rezervasyonlarım"
      icon="CalendarCheck"
      phase="Faz 3 — Operasyonlar"
      description="Onayladığınız tekliflerden oluşan rezervasyonlar, işletmenin takvimiyle eşzamanlı olarak burada yönetilecek."
      features={["Rezervasyon onayı (onayınız olmadan kesinleşmez)", "Çakışma kontrolü (veritabanı seviyesinde hazır)", "İptal ve iade süreçleri", "Sözleşme ve ödeme planı bağlantısı"]}
    />
  );
}
