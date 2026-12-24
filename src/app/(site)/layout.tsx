import { AppTabs } from "@/components/native/app-tabs";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { SupportWidget } from "@/components/support/widget";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <SupportWidget />
      <AppTabs />
    </>
  );
}
