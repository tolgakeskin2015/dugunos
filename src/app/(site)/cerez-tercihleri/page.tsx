import { Breadcrumbs } from "@/components/public/listing";
import { CookiePreferences } from "@/components/site/cookie-preferences";

export const metadata = { title: "Çerez Tercihleri", robots: { index: false } };

export default function Page() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: "Çerez Tercihleri" }]} />
      <h1 className="font-display text-4xl font-semibold text-plum">Çerez Tercihleri</h1>
      <CookiePreferences />
    </div>
  );
}
