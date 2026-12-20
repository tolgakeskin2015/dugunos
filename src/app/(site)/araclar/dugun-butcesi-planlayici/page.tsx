import type { Metadata } from "next";
import { getTool } from "@/content/araclar";
import { BudgetPlanner } from "@/components/tools/budget-planner";
import { ToolPage } from "../tool-page";

const tool = getTool("dugun-butcesi-planlayici");

export const metadata: Metadata = {
  title: tool.metaTitle,
  description: tool.description,
  alternates: { canonical: `/araclar/${tool.slug}` },
  openGraph: { title: tool.metaTitle, description: tool.description, type: "website" },
};

export default function Page() {
  return (
    <ToolPage tool={tool} intro="Toplam bütçenizi ve her kalem için tahmini tutarı girin; planlanan toplamı, kalan bütçeyi ve grup bazında dağılımı anında görün. Listede olmayan kalemleri kendiniz ekleyebilirsiniz.">
      <BudgetPlanner />
    </ToolPage>
  );
}
