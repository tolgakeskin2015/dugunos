import type { Metadata } from "next";
import { getTool } from "@/content/araclar";
import { InviteGenerator } from "@/components/tools/invite-generator";
import { ToolPage } from "../tool-page";

const tool = getTool("davetiye-metni-olusturucu");

export const metadata: Metadata = {
  title: tool.metaTitle,
  description: tool.description,
  alternates: { canonical: `/araclar/${tool.slug}` },
  openGraph: { title: tool.metaTitle, description: tool.description, type: "website" },
};

export default function Page() {
  return (
    <ToolPage tool={tool} intro="Davetiye türünü ve üslubu seçin, isimleri, tarihi ve mekânı girin. Metniniz anında oluşur; beğenmezseniz başka bir öneri isteyin, beğendiğinizi tek tıkla kopyalayın.">
      <InviteGenerator />
    </ToolPage>
  );
}
