import "server-only";
import type { FirmLinkKind } from "@/lib/firm-links";

/**
 * Yeni kaydedilen bağlantı açılıyor mu? Yalnızca kesin sonuç bildirilir: "sayfa yok" yanıtı ya da hiç açılmayan web sitesi.
 * Instagram, Facebook ve TikTok sunuculara gerçek yanıt vermediği için denetlenmez; firma bağlantıyı "Aç" ile kendisi dener.
 */
const CHECKED: FirmLinkKind[] = ["website", "youtube", "google"];

async function isBroken(kind: FirmLinkKind, url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(6000), headers: { "user-agent": "Mozilla/5.0 (compatible; DugunOS-baglanti-denetimi)", accept: "text/html" } });
    await res.body?.cancel();
    return res.status === 404 || res.status === 410;
  } catch (e) {
    // Yavaş site bozuk sayılmaz; alan adı bulunamayan ya da bağlantı kurulamayan site bozuktur
    return kind === "website" && !(e instanceof Error && e.name === "TimeoutError");
  }
}

export async function brokenLinks(links: [FirmLinkKind, string][]): Promise<FirmLinkKind[]> {
  const checked = await Promise.all(links.filter(([k]) => CHECKED.includes(k)).map(async ([k, url]) => ((await isBroken(k, url)) ? k : null)));
  return checked.filter((k): k is FirmLinkKind => k !== null);
}
