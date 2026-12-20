import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";

/** Henüz geliştirilmemiş modüller: çalışıyormuş gibi gösterilmez, durumu açıkça belirtilir. */
export function ComingSoon({ title, icon, phase, description, features, dependsOn }: { title: string; icon: string; phase: string; description: string; features: string[]; dependsOn?: string[] }) {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="flex items-center gap-3 font-display text-3xl font-semibold text-plum">
        <Icon name={icon} className="size-8 text-brand" /> {title}
      </h1>
      <Card className="mt-6 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-800">
            <Icon name="Clock" className="size-4" /> Geliştirme aşamasında · {phase}
          </span>
        </div>
        <p className="mt-4 text-ink">{description}</p>
        <p className="mt-5 text-sm font-semibold text-ink">Bu modülde yer alacaklar</p>
        <ul className="mt-2 grid gap-2 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-muted">
              <Icon name="Check" className="mt-0.5 size-4 shrink-0 text-brand" /> {f}
            </li>
          ))}
        </ul>
        {dependsOn && dependsOn.length > 0 && (
          <p className="mt-5 rounded-xl bg-powder-50 p-3 text-sm text-muted">
            <strong className="text-ink">Gerekli altyapı:</strong> {dependsOn.join(", ")}
          </p>
        )}
        <p className="mt-5 text-xs text-muted">Veritabanı altyapısı hazırdır; arayüz ve iş kuralları ilgili fazda devreye alınacaktır.</p>
      </Card>
    </div>
  );
}
