/**
 * Stil rehberi görselleri. Dosyalar public/images/stil/{kategori}/ altına konur:
 *   kapak.webp           → rehber sayfasının kapağı
 *   {model-slug}.webp    → model kartı ve model sayfası
 * Liste /mnt/project-files/dugunos/gorseller/stil-gorselleri.md dosyasındadır.
 * Yalnızca buraya eklenen dosyalar gösterilir; olmayan görsel için kırık resim çıkmaz.
 * Aynı görsel iki farklı sayfada kullanılmaz (birim testi).
 */
export const STIL_GORSELLERI: ReadonlySet<string> = new Set<string>([
  // "gelinlik/kapak", "gelinlik/balik", ...
]);

export function stilGorsel(kategori: string, model = "kapak"): string | null {
  const key = `${kategori}/${model}`;
  return STIL_GORSELLERI.has(key) ? `/images/stil/${key}.webp` : null;
}
