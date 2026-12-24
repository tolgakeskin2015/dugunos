/**
 * Tıklanan bağlantı bu sekmede başka bir sayfa açacak mı? Yükleniyor göstergesi yalnızca o zaman çıkar;
 * indirme (.csv, .pdf…) ve /api adreslerinde sayfa değişmediği için gösterge ekranda takılı kalırdı.
 */
export function opensPage(href: string, current: string): boolean {
  let url: URL;
  let here: URL;
  try {
    here = new URL(current);
    url = new URL(href, here);
  } catch {
    return false;
  }
  if (url.origin !== here.origin) return false;
  if (url.pathname.startsWith("/api/") || /\.[a-z0-9]{2,5}$/i.test(url.pathname)) return false;
  return url.pathname !== here.pathname || url.search !== here.search;
}
