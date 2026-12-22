/** E-posta merkezi: sunucu ve tarayıcıda ortak kullanılan saf yardımcılar. */

export type MailAddress = { email: string; name?: string };
export type MailFolder = "inbox" | "archive" | "spam" | "trash";
export type MailView = "gelen" | "yildizli" | "gonderilen" | "taslaklar" | "arsiv" | "istenmeyen" | "cop";

export const MAIL_VIEWS: { key: MailView; label: string; icon: string; empty: string }[] = [
  { key: "gelen", label: "Gelen kutusu", icon: "Inbox", empty: "Gelen kutunuz boş" },
  { key: "yildizli", label: "Yıldızlılar", icon: "Star", empty: "Yıldızlı e-posta yok" },
  { key: "gonderilen", label: "Gönderilenler", icon: "Send", empty: "Henüz e-posta göndermediniz" },
  { key: "taslaklar", label: "Taslaklar", icon: "PencilLine", empty: "Taslak yok" },
  { key: "arsiv", label: "Arşiv", icon: "Archive", empty: "Arşivde e-posta yok" },
  { key: "istenmeyen", label: "İstenmeyen", icon: "Ban", empty: "İstenmeyen e-posta yok" },
  { key: "cop", label: "Çöp kutusu", icon: "Trash2", empty: "Çöp kutusu boş" },
];
export const isMailView = (v: unknown): v is MailView => MAIL_VIEWS.some((x) => x.key === v);

export const MAIL_SETTINGS_KEY = "mail.settings";
export const MAILBOX = "info@dugunos.com";
export type MailSettings = { senderName: string; signature: string; backupTo: string };
export const DEFAULT_MAIL_SETTINGS: MailSettings = { senderName: "DüğünOS", signature: "DüğünOS Ekibi", backupTo: "" };

export const MAX_MAIL_FILE_BYTES = 10 * 1024 * 1024;
export const MAX_MAIL_TOTAL_BYTES = 20 * 1024 * 1024;
export const MAX_RECIPIENTS = 20;
/** Alıcı sunucuların virüs riski nedeniyle reddettiği türler */
const BLOCKED = /\.(exe|bat|cmd|com|cpl|dll|hta|jar|js|jse|lnk|msi|msp|pif|ps1|reg|scr|sys|vb|vbe|vbs|wsf|wsh)$/i;
export const blockedAttachment = (name: string) => BLOCKED.test(name.trim());

const EMAIL = /^[^\s@<>()",;:\\[\]]+@[^\s@<>()",;:\\[\]]+\.[a-z0-9-]{2,}$/i;

/** "Ad Soyad <a@b.com>, c@d.com" biçimindeki alıcı listesini çözer. */
export function parseAddressList(input: string): { list: MailAddress[]; invalid: string[] } {
  const list: MailAddress[] = [];
  const invalid: string[] = [];
  const parts = input.match(/(?:"[^"]*"|[^,;\n])+/g) ?? [];
  for (const raw of parts) {
    const p = raw.trim();
    if (!p) continue;
    const m = /^(.*)<([^<>]+)>$/.exec(p);
    const email = (m ? m[2] : p).trim().toLowerCase();
    const name = m ? m[1].trim().replace(/^"|"$/g, "").trim() : "";
    if (!EMAIL.test(email) || email.length > 320) invalid.push(p.slice(0, 80));
    else if (!list.some((x) => x.email === email)) list.push(name ? { email, name: name.slice(0, 200) } : { email });
  }
  return { list, invalid };
}

/** Başlık enjeksiyonuna karşı ad içindeki özel karakterler temizlenir. */
export const formatAddress = (a: MailAddress) => {
  const name = a.name?.replace(/[\r\n"<>\\]/g, " ").replace(/\s+/g, " ").trim();
  return name ? `"${name}" <${a.email}>` : a.email;
};
export const displayName = (a: MailAddress) => a.name || a.email;

const PREFIX = /^\s*(?:(?:re|ynt|yan|fw|fwd|ilt|cevap)\s*(?:\[\d+\])?\s*:\s*)+/i;
export const isReplySubject = (s: string) => PREFIX.test(s);
export const subjectKey = (s: string) => s.replace(PREFIX, "").replace(/\s+/g, " ").trim().toLocaleLowerCase("tr").slice(0, 500);
export const replySubject = (s: string) => `Re: ${s.replace(PREFIX, "").trim()}`.slice(0, 500);
export const forwardSubject = (s: string) => `Fwd: ${s.replace(PREFIX, "").trim()}`.slice(0, 500);

export const messageIds = (v: string | null | undefined) => Array.from(new Set(v?.match(/<[^<>\s]+>/g) ?? []));

/** HTML gövdeden önizleme ve arama için düz metin çıkarır (gösterimde kullanılmaz). */
export function htmlToText(html: string) {
  return html
    .replace(/<(style|script|head|title)\b[\s\S]*?<\/\1\s*>/gi, " ")
    .replace(/<br\s*\/?>|<\/(p|div|tr|li|h[1-6])\s*>/gi, "\n")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#39;/g, "'").replace(/&amp;/gi, "&")
    .replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
export const snippetOf = (text: string) => text.replace(/^>.*$/gm, " ").replace(/\s+/g, " ").trim().slice(0, 200);

/** Yanıtta alıntılanan önceki ileti (düz metin). */
export function quoteText(o: { when: string; who: string; text: string }) {
  const body = o.text.length > 20_000 ? `${o.text.slice(0, 20_000)}\n…` : o.text;
  return `${o.when} tarihinde ${o.who} yazdı:\n${body.split("\n").map((l) => `> ${l}`).join("\n")}`;
}

export const hasRemoteImages = (html: string) => /(?:src|background)\s*=\s*["']?\s*(?:https?:)?\/\/|url\(\s*["']?\s*(?:https?:)?\/\//i.test(html);

/**
 * Gelen HTML e-postayı yalıtılmış çerçevede (sandbox, betik yok) göstermek için hazırlar.
 * Asıl koruma sandbox ve içerik güvenlik politikasıdır; etiket temizliği ek katmandır.
 * Uzak görseller, okundu takibini önlemek için ancak yönetici isterse yüklenir.
 */
export function mailFrameHtml(html: string, o: { origin: string; images: boolean; cids: Record<string, string> }) {
  const clean = html
    .replace(/<(script|iframe|object|embed|applet|noscript)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<\/?(script|iframe|object|embed|applet|meta|base|link|form)\b[^>]*>/gi, "")
    .replace(/(href|src|action)\s*=\s*(["']?)\s*(?:javascript|vbscript)\s*:/gi, "$1=$2#")
    .replace(/cid:([^"'\s)>]+)/gi, (all, cid: string) => {
      let k = cid;
      try {
        k = decodeURIComponent(cid);
      } catch {}
      return o.cids[k] ? `${o.origin}/api/v1/eposta/ek/${o.cids[k]}?satirici=1` : all;
    });
  const img = `data: ${o.origin}/api/v1/eposta/ek/${o.images ? " https: http:" : ""}`;
  return `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src ${img}"><meta name="referrer" content="no-referrer"><base target="_blank"><style>html,body{margin:0;padding:0}body{font:15px/1.6 Inter,"Segoe UI",Arial,sans-serif;color:#241b2b;overflow-wrap:anywhere}img{max-width:100%;height:auto}table{max-width:100%}pre{white-space:pre-wrap}${o.images ? "" : `img[src^="http"]:not([src^="${o.origin}/"]),img[src^="//"]{display:none}`}</style>${clean}`;
}

export function formatBytes(n: number) {
  return n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toLocaleString("tr-TR", { maximumFractionDigits: 1 })} MB`;
}
