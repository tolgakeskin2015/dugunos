import type { Instrumentation } from "next";

/** Sunucuda yakalanan her hata yönetimdeki "Haftalık Gelişim" sayfasına ve haftalık bakıma düşer. */
export const onRequestError: Instrumentation.onRequestError = async (err, _request, context) => {
  if (process.env.NEXT_RUNTIME === "edge") return;
  try {
    const { isFrameworkSignal } = await import("@/lib/error-report");
    if (isFrameworkSignal(err)) return;
    const { recordError } = await import("@/server/sistem/errors");
    const digest = typeof err === "object" && err !== null && "digest" in err ? String(err.digest) : undefined;
    await recordError("server", context.routePath, err, digest);
  } catch {
    console.error("[hata-kaydi] kaydedilemedi");
  }
};
