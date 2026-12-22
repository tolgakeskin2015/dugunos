/** Sosyal Medya Merkezi — sunucu ve istemcinin ortak kuralları. */

export const SOCIAL_PLATFORMS = {
  instagram: { label: "Instagram", icon: "Camera", auto: true, provider: "meta", captionMax: 2200, kinds: ["image", "carousel", "video"], openUrl: "https://www.instagram.com/" },
  facebook: { label: "Facebook", icon: "Users", auto: true, provider: "meta", captionMax: 5000, kinds: ["image", "carousel", "video"], openUrl: "https://www.facebook.com/" },
  youtube: { label: "YouTube", icon: "Video", auto: true, provider: "google", captionMax: 5000, kinds: ["video"], openUrl: "https://studio.youtube.com/" },
  tiktok: { label: "TikTok", icon: "Music", auto: false, provider: null, captionMax: 2200, kinds: ["image", "carousel", "video"], openUrl: "https://www.tiktok.com/upload" },
  x: { label: "X", icon: "MessageSquare", auto: false, provider: null, captionMax: 280, kinds: ["image", "carousel", "video"], openUrl: "https://x.com/compose/post" },
} as const satisfies Record<string, { label: string; icon: string; auto: boolean; provider: "meta" | "google" | null; captionMax: number; kinds: readonly SocialKind[]; openUrl: string }>;

export type SocialKind = "image" | "carousel" | "video";
export type SocialPlatform = "instagram" | "facebook" | "youtube" | "tiktok" | "x";
export const PLATFORM_KEYS = Object.keys(SOCIAL_PLATFORMS) as SocialPlatform[];
export const isPlatform = (v: unknown): v is SocialPlatform => typeof v === "string" && v in SOCIAL_PLATFORMS;
export const KIND_LABELS: Record<SocialKind, string> = { image: "Görsel", carousel: "Kaydırmalı", video: "Video" };

/** Ortak metin + istenirse platforma özel metin. YouTube başlığı ayrıca tutulur. */
export type SocialCaptions = { ortak: string; youtubeTitle?: string } & Partial<Record<SocialPlatform, string>>;
/** url: sitedeki sabit dosya (/sosyal/…) | assetId: panelden yüklenen dosya */
export type SocialMedia = { type: "image" | "video"; url?: string; assetId?: string; alt?: string; cover?: { url?: string; assetId?: string } };
export type SocialMetrics = { likes?: number; comments?: number; views?: number };

export const mediaSrc = (m: { url?: string; assetId?: string }) => m.url ?? `/api/v1/media/${m.assetId}`;
/** Listelerde gösterilecek görsel; kapağı olmayan videoda null. */
export function thumbSrc(m: SocialMedia | undefined): string | null {
  if (!m) return null;
  if (m.type === "image") return mediaSrc(m);
  return m.cover ? mediaSrc(m.cover) : null;
}

export const captionFor = (c: SocialCaptions, p: SocialPlatform) => (c[p]?.trim() ? c[p]! : c.ortak).trim();
/** X bağlantıları 23 karakter sayar; diğerlerinde düz uzunluk. */
export function captionLength(text: string, p: SocialPlatform) {
  const t = p === "x" ? text.replace(/(?:https?:\/\/)?(?:www\.)?dugunos\.com\S*|https?:\/\/\S+/g, "x".repeat(23)) : text;
  return Array.from(t).length;
}
export function captionProblems(c: SocialCaptions, platforms: SocialPlatform[]): Partial<Record<SocialPlatform, string>> {
  const out: Partial<Record<SocialPlatform, string>> = {};
  for (const p of platforms) {
    const text = captionFor(c, p);
    const n = captionLength(text, p);
    const max = SOCIAL_PLATFORMS[p].captionMax;
    if (!text) out[p] = "Gönderi metni boş.";
    else if (n > max) out[p] = `${SOCIAL_PLATFORMS[p].label} metni en fazla ${max} karakter olabilir (şu an ${n}).`;
    else if (p === "instagram" && (text.match(/#[\p{L}\p{N}_]+/gu) ?? []).length > 30) out[p] = "Instagram en fazla 30 etikete izin verir.";
  }
  return out;
}

export type SocialSettings = {
  /** onay: her gönderi yönetici onayı bekler | otomatik: hazır içerikler boş saatlere kendiliğinden yerleşir */
  mode: "onay" | "otomatik";
  /** Haftalık paylaşım saatleri (Türkiye saati). day: 1 = Pazartesi … 7 = Pazar */
  slots: { day: number; time: string }[];
};
export const SOCIAL_SETTINGS_KEY = "social.settings";
export const DAY_LABELS = ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"];
export const DEFAULT_SOCIAL_SETTINGS: SocialSettings = {
  mode: "onay",
  slots: [
    { day: 1, time: "20:30" },
    { day: 3, time: "20:30" },
    { day: 5, time: "19:00" },
    { day: 7, time: "14:00" },
  ],
};
export function parseSocialSettings(v: unknown): SocialSettings {
  const o = (v ?? {}) as Partial<SocialSettings>;
  const slots = Array.isArray(o.slots) ? o.slots.filter((x) => x && Number.isInteger(x.day) && x.day >= 1 && x.day <= 7 && /^([01]\d|2[0-3]):[0-5]\d$/.test(x.time)) : DEFAULT_SOCIAL_SETTINGS.slots;
  return { mode: o.mode === "otomatik" ? "otomatik" : "onay", slots };
}

// Türkiye 2016'dan beri kesintisiz UTC+3'tedir.
const TR_OFFSET = 3 * 3600_000;
/** "2027-01-05T20:30" (Türkiye saati) → Date */
export function trLocalToDate(v: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(v)) return null;
  const d = new Date(`${v}:00+03:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}
export const dateToTrLocal = (d: Date) => new Date(d.getTime() + TR_OFFSET).toISOString().slice(0, 16);

/** Haftalık saatlerden, dolu olmayan ilk uygun zamanı bulur. */
export function nextFreeSlot(slots: SocialSettings["slots"], taken: Date[], from: Date): Date | null {
  if (!slots.length) return null;
  const busy = new Set(taken.map((d) => Math.floor(d.getTime() / 60_000)));
  const earliest = from.getTime() + 10 * 60_000;
  const today = new Date(from.getTime() + TR_OFFSET).toISOString().slice(0, 10);
  for (let i = 0; i < 366; i++) {
    const day = new Date(Date.parse(`${today}T00:00:00Z`) + i * 86_400_000);
    const iso = day.getUTCDay() || 7;
    for (const s of slots.filter((x) => x.day === iso).sort((a, b) => a.time.localeCompare(b.time))) {
      const at = trLocalToDate(`${day.toISOString().slice(0, 10)}T${s.time}`)!;
      if (at.getTime() >= earliest && !busy.has(Math.floor(at.getTime() / 60_000))) return at;
    }
  }
  return null;
}

type PubState = { status: string };
export type PostView = "taslak" | "planli" | "paylasiliyor" | "elle" | "hata" | "yayinda" | "arsiv";
export const VIEW_LABELS: Record<PostView, { label: string; tone: "brand" | "success" | "warning" | "neutral" | "danger" }> = {
  taslak: { label: "Onay bekliyor", tone: "warning" },
  planli: { label: "Planlandı", tone: "brand" },
  paylasiliyor: { label: "Paylaşılıyor", tone: "brand" },
  elle: { label: "Elle paylaşım bekliyor", tone: "warning" },
  hata: { label: "Paylaşılamadı", tone: "danger" },
  yayinda: { label: "Yayında", tone: "success" },
  arsiv: { label: "Arşiv", tone: "neutral" },
};
/** Gönderinin ekranda görünen durumu: onay + platformlardaki sonuçların özeti. */
export function postView(post: { status: string; scheduledAt: Date | null }, pubs: PubState[], now = new Date()): PostView {
  if (post.status === "archived") return "arsiv";
  if (post.status === "draft") return "taslak";
  const has = (...st: string[]) => pubs.some((p) => st.includes(p.status));
  if (has("failed")) return "hata";
  const due = !post.scheduledAt || post.scheduledAt <= now;
  if (!due && !has("published", "processing", "sending")) return "planli";
  if (has("planned", "processing", "sending")) return "paylasiliyor";
  if (has("manual")) return "elle";
  return "yayinda";
}
