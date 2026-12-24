/**
 * Müşteri daveti: kayıtlı firmanın çifti DüğünOS'a davet etmesi. Sunucu ve istemcide ortak, saf yardımcılar.
 * Görsel davetiye: src/server/customer-invite-image.tsx
 */
import { ek } from "@/lib/tr-ek";

export const INVITE_PATH = "/hosgeldin";

/** Görselde, sayfada ve iletide aynı maddeler. Yalnızca çiftlere açık ve ücretsiz özellikler. */
export const COUPLE_BENEFITS = [
  { icon: "MailOpen", title: "Dijital davetiye", text: "tasarlayın, WhatsApp'tan gönderin" },
  { icon: "Users", title: "Misafir listesi", text: "kim geliyor, tek ekranda görün" },
  { icon: "Wallet", title: "Bütçe takibi", text: "harcama ve ödemeler bir arada" },
  { icon: "ListChecks", title: "Planlama takvimi", text: "düğün gününe kadar adım adım" },
] as const;

export type CustomerInviteView = {
  code: string;
  general: boolean;
  firmName: string;
  firmCategory?: string | null;
  firmPlace?: string | null;
  fullName?: string | null;
  partnerName?: string | null;
};

const first = (s: string) => s.trim().split(/\s+/)[0] ?? "";

/** "Elif Yılmaz" + "Ahmet" → "Elif & Ahmet"; eş yazılmamışsa adın tamamı. */
export function coupleLabel(v: Pick<CustomerInviteView, "general" | "fullName" | "partnerName">): string | null {
  if (v.general || !v.fullName?.trim()) return null;
  return v.partnerName?.trim() ? `${first(v.fullName)} & ${first(v.partnerName)}` : v.fullName.trim();
}

export function customerInviteCopy(v: CustomerInviteView) {
  const name = coupleLabel(v);
  return {
    badge: "SİZE ÖZEL DAVET",
    title: name ?? "Düğününüz yaklaşıyor",
    kicker: `${ek(v.firmName, "den")} davetiniz var`,
    message: `${v.firmName}, düğün hazırlığınızı kolaylaştırmanız için sizi DüğünOS'a davet ediyor.`,
    highlight: "Çiftler için tamamen ücretsiz.",
    cta: "Ücretsiz planınızı oluşturun",
    meta: [v.firmCategory, v.firmPlace].filter(Boolean).join(" · "),
  };
}

export const customerInviteUrl = (appUrl: string, code: string) => `${appUrl.replace(/\/$/, "")}${INVITE_PATH}/${code}`;
/** Görselde yazan kısa bağlantı (https:// olmadan). */
export const customerInviteShortLink = (appUrl: string, code: string) => customerInviteUrl(appUrl, code).replace(/^https?:\/\/(www\.)?/, "");

/** WhatsApp ve e-posta düz metni; firmanın ağzından yazılır. */
export function customerInviteMessage(v: CustomerInviteView, url: string) {
  const name = coupleLabel(v);
  return [
    name ? `Merhaba ${name},` : "Merhaba,",
    "",
    `${v.firmName} olarak düğün hazırlığınızda yanınızdayız. Planınızı tek yerden yürütebilmeniz için sizi DüğünOS'a davet ediyoruz. Çiftler için tamamen ücretsiz.`,
    "",
    ...COUPLE_BENEFITS.map((b) => `• ${b.title}: ${b.text}`),
    "",
    `Ücretsiz planınızı oluşturmak için: ${url}`,
  ].join("\n");
}

/** "Öne çıkan" ödülü: onaylanan her firma daveti için gün sayısı. Süreler üst üste eklenir. */
export const REWARD_DAYS = 30;

export const isFeatured = (until: Date | null | undefined, now = new Date()) => Boolean(until && until > now);
