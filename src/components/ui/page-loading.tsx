import { BrandLoader } from "./brand-loader";

/** Sunucu panel sayfasını hazırlarken içerik alanında gösterilir (loading.tsx dosyaları). */
export function PageLoading() {
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status" aria-live="polite">
      <BrandLoader />
    </div>
  );
}
