import packs from "./paketler.json";
import type { SocialCaptions, SocialKind, SocialMedia, SocialPlatform } from "@/lib/social";

/**
 * Hazır sosyal medya içerikleri. Buraya eklenen her paket, yayına alındıktan sonra yönetim panelindeki
 * Sosyal Medya Merkezi'ne "Onay bekliyor" taslağı olarak düşer. Dosyalar public/sosyal/hazir/ altındadır.
 *
 * Kurallar: uydurma istatistik, fiyat, yorum ya da kampanya yok; sitede olmayan özellik vaat edilmez;
 * metinler doğal Türkçe'dir. key bir kez yayınlandıktan sonra değiştirilmez (aynı içerik iki kez eklenir).
 */
export type ReadyPost = {
  key: string;
  title: string;
  kind: SocialKind;
  captions: SocialCaptions;
  media: SocialMedia[];
  platforms: SocialPlatform[];
  /** Yapay zekâ ile üretilmiş fotoğraf içeriyor (varsayılan: evet, platformlara bildirilir) */
  aiMedia?: boolean;
};

/** scripts/sosyal-uret.mjs tarafından tasarimlar.ts'ten üretilir; elle düzenlenmez. */
export const READY_POSTS = packs as ReadyPost[];
