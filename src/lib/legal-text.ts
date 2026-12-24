/**
 * Yasal metinlerde henüz doldurulmamış köşeli parantezli alanlar (MERSİS, KEP) ziyaretçiye
 * "[Numara]" diye görünmesin. Alan yönetim panelinden doldurulunca kendiliğinden görünür.
 */
export function hideUnfilledFields(body: string, contact: string): string {
  return body
    .replace(/\[kvkk@dugunos\.com\]/g, contact)
    .replace(/^- \*\*[^*]+\*\* *\[(Numara|KEP adresi)\] *\r?\n/gm, "")
    .replace(/; *MERSİS: *\[Numara\]/g, "")
    .replace(" sürecindedir; köşeli parantez içindeki bilgiler tamamlandığında güncellenecektir.", " sürecindedir; değişiklik olursa bu sayfada yayımlanır.");
}
