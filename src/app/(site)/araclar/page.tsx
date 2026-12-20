import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/public/listing";
import { PlanCtaBox } from "@/components/public/guide";
import { Card } from "@/components/ui/card";
import { TOOLS } from "@/content/araclar";

export const metadata: Metadata = {
  title: "Ücretsiz Düğün Planlama Araçları",
  description: "Davetiye metni oluşturucu ve düğün bütçesi planlayıcı gibi ücretsiz araçlarla düğün hazırlığınızı kolaylaştırın. Üyelik gerekmez, bilgileriniz tarayıcınızda kalır.",
  alternates: { canonical: "/araclar" },
};

export default function ToolsHub() {
  return (
    <div className="mx-auto max-w-[1100px] space-y-6 px-4 py-8 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Ücretsiz araçlar" }]} />
      <h1 className="font-display text-4xl font-semibold text-plum">Ücretsiz düğün planlama araçları</h1>
      <p className="max-w-2xl text-muted">Üyelik gerektirmeyen, tarayıcınızda çalışan pratik araçlar. Planınızı eşinizle ortak tutmak isterseniz ücretsiz çift hesabı açabilirsiniz.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {TOOLS.map((t) => (
          <Link key={t.slug} href={`/araclar/${t.slug}`}>
            <Card className="h-full p-5 hover:shadow-[var(--shadow-card)]">
              <h2 className="font-semibold text-plum">{t.title}</h2>
              <p className="mt-1 text-sm text-muted">{t.short}</p>
              <span className="mt-3 inline-block text-sm font-semibold text-brand">Aracı aç</span>
            </Card>
          </Link>
        ))}
      </div>
      <PlanCtaBox />
    </div>
  );
}
