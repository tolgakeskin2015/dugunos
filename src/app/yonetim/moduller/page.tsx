import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "Diğer Modüller" };
const MODULES = [
  ["Gavel", "İhale ve teklif denetimi", "Faz 2"],
  ["Package", "Paket ve ürün moderasyonu", "Faz 2"],
  ["CalendarCheck", "Rezervasyon ve uyuşmazlık takibi", "Faz 2"],
  ["Star", "Yorum moderasyonu (yalnızca doğrulanmış hizmet sonrası)", "Faz 2"],
  ["MessageSquare", "Mesaj güvenliği ve spam denetimi", "Faz 2"],
  ["Network", "B2B iş ortaklığı ve ortak paket denetimi", "Faz 3"],
  ["Plane", "Balayı / turizm API bağlantıları", "Faz 3"],
  ["Megaphone", "Reklam ve öne çıkarma yönetimi", "Faz 3"],
  ["Bot", "Yapay zekâ kullanım ve maliyet izleme", "Faz 4"],
  ["BarChart3", "Platform raporları ve dışa aktarma", "Faz 3"],
] as const;

export default async function ModulesAdmin() {
  await requireAdmin();
  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <h1 className="font-serif text-3xl font-semibold text-plum">Diğer Modüller</h1>
      <p className="text-sm text-muted">Aşağıdaki yönetim modülleri yol haritasındadır ve henüz çalışmamaktadır.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {MODULES.map(([icon, title, phase]) => (
          <Card key={title} className="flex items-center gap-4 p-4">
            <Icon name={icon} className="size-7 text-brand" />
            <span className="flex-1 font-medium">{title}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800"><Icon name="Clock" className="size-3.5" />{phase}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}
