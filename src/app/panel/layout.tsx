import { redirect } from "next/navigation";
import { requireViewer } from "@/server/authz";
import { panelHref } from "@/lib/nav";

export const metadata = { title: "Düğün Planım", robots: { index: false } };

export default async function CoupleRootLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireViewer("/panel");
  if (viewer.accountType !== "couple") redirect(panelHref(viewer));
  return children;
}
