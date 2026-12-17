import { redirect } from "next/navigation";
import { getCoupleContext, getViewer } from "@/server/authz";
import { panelHref } from "@/lib/nav";

/** Ana sayfadaki "Akıllı Plan Oluştur" formunun hedefi. Kriterleri ihtiyaç analizine taşır. */
export default async function PlanEntry({ searchParams }: { searchParams: Promise<Record<string, string | string[]>> }) {
  const sp = await searchParams;
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) for (const val of Array.isArray(v) ? v : [v]) if (val && k !== "mod") q.append(k, val);
  const target = sp.mod === "teklif" ? `/panel/teklifler?${q}` : `/panel/baslangic?${q}`;
  const viewer = await getViewer();
  if (!viewer) redirect(`/kayit/cift?next=${encodeURIComponent(target)}`);
  if (viewer.accountType !== "couple") redirect(panelHref(viewer));
  const ctx = await getCoupleContext();
  // Planı olan çift ana panele, olmayan ihtiyaç analizine yönlendirilir
  redirect(ctx?.projectId && sp.mod !== "teklif" ? "/panel" : target);
}
