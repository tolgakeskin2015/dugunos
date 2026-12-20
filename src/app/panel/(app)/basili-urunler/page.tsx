import { PrintDesigner } from "@/components/wedding/print-designer";
import { defaultCardDesign, parseCardDesign } from "@/lib/invitation-card";
import { defaultProductInput } from "@/lib/print-products";
import { requireCouple } from "@/server/authz";
import { getProject } from "@/server/queries/couple";
import { getCoupleWeddingSite, listGuestsForProject } from "@/server/queries/wedding-site";

export const metadata = { title: "Basılı Ürünler" };

export default async function PrintProductsPage() {
  const base = await requireCouple("guests");
  const ctx = { ...base, projectId: base.projectId! };
  const [inv, { project }, guests] = await Promise.all([getCoupleWeddingSite(ctx.projectId), getProject(ctx), listGuestsForProject(ctx.projectId)]);
  const saved = parseCardDesign(inv?.card);
  const design = saved ?? defaultCardDesign("zarif", { names: ctx.coupleName.split("&"), weddingDate: project.weddingDate });
  const guestLines = guests.map((g) => (g.tableLabel ? `${g.fullName} | ${/^\d+$/.test(g.tableLabel) ? `Masa ${g.tableLabel}` : g.tableLabel}` : g.fullName)).join("\n");
  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Basılı Ürünler</h1>
        <p className="mt-1 text-sm text-muted">Davetiyenizle aynı tasarımda nikâh şekeri etiketi, masa kartı, isimlik, menü kartı ve karşılama panosu hazırlayın; baskıya hazır PDF olarak indirin. Ücretsizdir.</p>
      </div>
      <PrintDesigner design={design} input={defaultProductInput(project.weddingDate)} guestLines={guestLines} hasSavedCard={!!saved} />
    </div>
  );
}
