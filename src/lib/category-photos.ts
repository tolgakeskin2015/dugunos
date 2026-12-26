/**
 * Üst kategorinin hazır fotoğrafı. Veritabanında (categories.image_url) fotoğrafı olmayan kategoriler için kullanılır;
 * yönetimden fotoğraf eklenirse o geçerli olur. Fotoğraflar Unsplash'in ücretsiz lisansıyla alındı (kaynaklar: docs/KURUMSAL-KIMLIK.md).
 */
const PHOTOS: Record<string, string> = {
  "guzellik-ve-bakim": "/images/kategori/kuafor.webp",
  "davetiye-ve-ikram": "/images/kategori/davetiye.webp",
  "muzik-ve-eglence": "/images/kategori/muzik.webp",
  "kiralama-ve-ikinci-el": "/images/kategori/kiralama.webp",
  danismanlik: "/images/kategori/danismanlik.webp",
};

export const withCategoryPhoto = <T extends { slug: string; imageUrl: string | null }>(c: T): T => (c.imageUrl || !PHOTOS[c.slug] ? c : { ...c, imageUrl: PHOTOS[c.slug] });
