/** Kilit ekranında görünecek bildirim metni (saf; birim testi vardır). */
export type PushNotice = { type: string; title: string; link?: string | null };

/** Tutar kilit ekranında görünmesin: ödeme ve teklif bildirimleri genel başlıkla gider, ayrıntı uygulamada açılır. */
const PRIVATE_TITLES: Record<string, string> = {
  payment_due: "Yaklaşan bir ödeme tarihi var",
  accounting: "Muhasebede yeni bir kayıt var",
};
const AMOUNT = /(₺|\bTL\b|\d{1,3}(?:\.\d{3})+)/;

export function pushText(n: PushNotice): { title: string; body: string } {
  const title = PRIVATE_TITLES[n.type] ?? (AMOUNT.test(n.title) ? "Yeni bir bildiriminiz var" : n.title);
  return { title: title.length > 110 ? `${title.slice(0, 107)}…` : title, body: "Ayrıntılar için dokunun." };
}

/** Bildirime dokununca yalnızca site içi bir adres açılır. */
export const pushPath = (link?: string | null) => (link && /^\/(?![/\\])/.test(link) ? link : "/uygulama");
