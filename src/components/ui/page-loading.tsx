/** Sunucu sayfayı hazırlarken gösterilen iskelet (loading.tsx dosyalarında kullanılır). */
export function PageLoading({ variant = "panel" }: { variant?: "panel" | "site" | "full" }) {
  if (variant === "full") {
    return (
      <div className="grid min-h-screen flex-1 place-items-center bg-[#FAFAFC]" role="status" aria-live="polite">
        <div className="flex flex-col items-center gap-4">
          <span className="size-10 animate-spin rounded-full border-[3px] border-powder border-t-brand" />
          <span className="text-sm font-medium text-muted">Yükleniyor…</span>
        </div>
      </div>
    );
  }
  const box = "animate-pulse rounded-[var(--radius-card)] bg-white ring-1 ring-line";
  return (
    <div className={variant === "site" ? "mx-auto w-full max-w-[1400px] space-y-5 px-4 py-8 sm:px-6 lg:px-10" : "mx-auto max-w-[1400px] space-y-5"} role="status" aria-live="polite">
      <span className="sr-only">Yükleniyor…</span>
      <div className={`${box} h-28`} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`${box} h-20`} />
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        <div className={`${box} h-72 lg:col-span-2`} />
        <div className={`${box} h-72`} />
      </div>
    </div>
  );
}
