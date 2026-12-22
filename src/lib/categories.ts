/**
 * Birleştirilen eski kategori adresleri → yeni kategori. next.config.ts bu adresleri kalıcı olarak yönlendirir,
 * firma listesi içe aktarırken eski adlar da tanınır.
 */
export const MERGED_CATEGORIES: Record<string, { to: string; names: string[] }> = {
  fotografci: { to: "fotograf-ve-video", names: ["Fotoğrafçı", "Fotoğraf"] },
  "video-cekimi": { to: "fotograf-ve-video", names: ["Video çekimi", "Video"] },
};

/** Firmanın kaydolabileceği hizmetler: alt kategoriler; alt kategorisi olmayan ana kategorinin kendisi. */
export function leafCategories<T>(group: T & { children: T[] }): T[] {
  return group.children.length ? group.children : [group];
}
