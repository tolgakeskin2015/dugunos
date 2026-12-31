/** Firma rehberi (üye olmayan gerçek firmalar): adresler ve görünen metinler. Kurallar: docs/FIRMA-REHBERI.md */
export const directoryHref = (slug: string) => `/firma-kaydi/${slug}`;
export const isDirectorySlug = (v: unknown): v is string => typeof v === "string" && /^[a-z0-9-]{8,200}$/.test(v);

/** "02125194031" → "0212 519 40 31", "4440123" → "444 0 123" */
export function formatDirectoryPhone(p: string): string {
  if (/^444\d{4}$/.test(p)) return `${p.slice(0, 3)} ${p.slice(3, 4)} ${p.slice(4)}`;
  return p.replace(/^(\d{4})(\d{3})(\d{2})(\d{2})$/, "$1 $2 $3 $4");
}

/** Google Haritalar'ın herkese açık arama adresi: konum ve yorumlar orada görünür, siteye kopyalanmaz. */
export function googleMapsSearch(f: { name: string; district: string; city: string }): string {
  return `https://www.google.com/maps/search/?${new URLSearchParams({ api: "1", query: `${f.name} ${f.district} ${f.city}` })}`;
}

/** Rehberden kaldırılan kayıt bu kadar gün geri alınabilir; sonra adı ve iletişim bilgileri kalıcı silinir. */
export const REMOVED_KEEP_DAYS = 30;
export const DIRECTORY_PAGE = 24;

/** Üye olmayan firmaya bırakılan talep, firma hesabını açsın diye daha uzun açık kalır. */
export const DIRECTORY_REQUEST_DAYS = 60;

/** Çiftin firmaya kendisinin göndereceği hazır mesaj. Bizim gönderdiğimiz bir ileti değildir. */
export const coupleFirmMessage = (summary: string, url: string) =>
  `Merhaba, düğün hazırlığımız için sizden fiyat teklifi almak istiyoruz.\n${summary}\n\nTalebimizi DüğünOS'a bıraktık. Ücretsiz hesabınızı açıp teklifinizi oradan gönderebilirsiniz: ${url}`;

/** Yöneticinin firmaya telefonda okuyacağı ya da elle göndereceği metin; çiftin adı geçmez. */
export const adminFirmMessage = (firm: string, count: number, url: string) =>
  `Merhaba, DüğünOS'tan yazıyoruz. ${count === 1 ? "Bir çift" : `${count} çift`}, sitemizde listelenen ${firm} firmasından fiyat teklifi istedi. Ücretsiz hesabınızı açıp onaylandığınızda talep panelinizde açılır, teklifinizi oradan verirsiniz: ${url}\nKaydınızın kaldırılmasını isterseniz aynı sayfadan kaldırabilirsiniz.`;
