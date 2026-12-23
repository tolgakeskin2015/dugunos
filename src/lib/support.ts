/** Destek hattı: sunucu ve tarayıcıda ortak kullanılan saf yardımcılar (birim testi vardır). */
import { slugify } from "@/lib/slug";

export type SupportStatus = "bot" | "waiting" | "human" | "closed";
export const SUPPORT_STATUS: Record<SupportStatus, { label: string; tone: "neutral" | "danger" | "success" | "brand" }> = {
  bot: { label: "Asistan yanıtladı", tone: "brand" },
  waiting: { label: "Yanıt bekliyor", tone: "danger" },
  human: { label: "Yanıtlandı", tone: "success" },
  closed: { label: "Kapandı", tone: "neutral" },
};
export type SupportLink = { href: string; label: string };
export type SupportMessage = { id: string; role: "visitor" | "bot" | "human"; body: string; links: SupportLink[]; at: string; helpful: boolean | null };
export type SupportState = {
  status: SupportStatus | null;
  messages: SupportMessage[];
  /** Asistan çözemedi: "ekibimize ileteyim mi" kartı açılsın */
  offerHuman: boolean;
  /** Giriş yapan kullanıcının bilgisi varsa ad ve e-posta sorulmaz */
  known: boolean;
};

export const MAX_QUESTION = 800;
/** Bir sohbette yapay zekânın vereceği en çok yanıt; sonrasında ekibe yönlendirilir */
export const MAX_BOT_REPLIES = 25;

export const SUPPORT_SETTINGS_KEY = "support.settings";
export type SupportSettings = { chat: boolean; mailDrafts: boolean; model: string };
export const DEFAULT_SUPPORT_SETTINGS: SupportSettings = { chat: false, mailDrafts: false, model: "@cf/google/gemma-4-26b-a4b-it" };

/** Cloudflare Workers AI modelleri: milyon belirteç başına nöron (developers.cloudflare.com/workers-ai/platform/pricing, 2026-12-23). */
export const SUPPORT_MODELS: Record<string, { label: string; input: number; output: number }> = {
  "@cf/google/gemma-4-26b-a4b-it": { label: "Gemma 4 26B", input: 9091, output: 27273 },
  "@cf/zai-org/glm-4.7-flash": { label: "GLM 4.7 Flash", input: 5500, output: 36400 },
  "@cf/openai/gpt-oss-20b": { label: "GPT-OSS 20B", input: 18182, output: 27273 },
  "@cf/mistralai/mistral-small-3.1-24b-instruct": { label: "Mistral Small 3.1", input: 31876, output: 50488 },
};
/** Günlük ücretsiz hak 10.000 nöron. Aşılırsa Cloudflare ücret yazar; bu yüzden çok altında durulur. */
export const DAILY_NEURON_CAP = 8000;
export const neuronsFor = (model: string, input: number, output: number) => {
  const m = SUPPORT_MODELS[model] ?? SUPPORT_MODELS[DEFAULT_SUPPORT_SETTINGS.model];
  return Math.ceil((input * m.input + output * m.output) / 1_000_000);
};

/**
 * Yapay zekâya giden metinden doğrudan kimlik bilgilerini çıkarır (KVKK aydınlatma metnindeki taahhüt).
 * `names`: bilinen ad soyad (e-posta gönderen, üye) metinde geçiyorsa o da gizlenir.
 */
export function redact(text: string, names: (string | null | undefined)[] = []) {
  let t = text
    .replace(/[^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,}/gi, "[e-posta]")
    .replace(/\bTR\s?\d{2}(?:\s?\d){22}\b/gi, "[iban]")
    .replace(/\b(?:\d[ -]?){15}\d\b/g, "[kart no]")
    .replace(/(?:\+|00)?(?:90[\s.-]?)?\(?0?[2-5]\d{2}\)?[\s.-]?\d{3}[\s.-]?\d{2}[\s.-]?\d{2}(?!\d)/g, "[telefon]")
    .replace(/\b[1-9]\d{9,10}\b/g, "[kimlik/vergi no]");
  for (const part of new Set(names.flatMap((n) => (n ?? "").split(/\s+/)).filter((p) => p.length >= 3))) {
    t = t.replace(new RegExp(`(?<![\\p{L}])${part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}])`, "giu"), "[ad]");
  }
  return t;
}

const plain = (s: string) => slugify(s.replace(/['’`]/g, "")).replace(/-/g, " ");

/** Kişi doğrudan bir insanla görüşmek istiyor. */
export function wantsHuman(text: string) {
  const t = plain(text);
  return /\b(insan(la|a|i|lar)?|temsilci\w*|yetkili\w*|canli destek|musteri hizmet\w*|gercek (kisi|biri)\w*|operator\w*)\b/.test(t) && /\b(bagla\w*|gorus\w*|konus\w*|istiyor\w*|istiyom|aktar\w*|ulas\w*|yonlendir\w*|lazim|var mi|canli destek|temsilci\w*)\b/.test(t);
}

/** Her zaman insana kalması gereken konular: şikâyet, para anlaşmazlığı, hukuk, kişisel veri talebi. */
export function isSensitive(text: string) {
  return /\b(sikayet\w*|dolandir\w*|magdur\w*|avukat\w*|savci\w*|mahkeme\w*|dava ac\w*|ihtar\w*|tuketici hakem\w*|(para|kapora|odeme|ucret)\w* (iade\w*|geri)|iade etm\w*|sahte|verilerimi sil\w*|telefon\w* (cik|ac)mi\w*|hesabim (calin|ele gecir)\w*)\b/.test(plain(text));
}

const STOP = new Set("acaba ama ben benim bir biz bize bu cok da daha de diye en eger fakat gibi hem hic icin ile ise iste kadar ki mi mu mı nasil ne neden nedir nerede o olan olur olarak sey siz size sizin su ve veya ya yani var yok bana beni slm selam merhaba lutfen tesekkurler istiyorum istiyom".split(" "));
/** Türkçe ekler için kaba gövde: sadeleştir, dolgu kelimeleri at, ilk 5 harfi al. */
export function tokens(text: string): string[] {
  return [...new Set(plain(text).split(" ").filter((w) => w.length > 1 && !STOP.has(w)).map((w) => w.slice(0, 5)))];
}

export type Doc = { id: string; strong: string; weak: string };
/** Kelime eşleşmesiyle sıralama: nadir kelime daha değerlidir. coverage = sorudaki anlamın ne kadarı karşılandı (0–1). */
export function rank<T extends Doc>(query: string, docs: { doc: T; strong: Set<string>; weak: Set<string> }[], limit: number): { doc: T; score: number; coverage: number }[] {
  const q = tokens(query);
  if (!q.length || !docs.length) return [];
  const idf = new Map(q.map((t) => [t, Math.log(1 + docs.length / (1 + docs.filter((d) => d.strong.has(t) || d.weak.has(t)).length))]));
  const total = [...idf.values()].reduce((a, b) => a + b, 0) || 1;
  return docs
    .map(({ doc, strong, weak }) => {
      let score = 0;
      let cover = 0;
      for (const t of q) {
        if (strong.has(t)) { score += 2 * idf.get(t)!; cover += idf.get(t)!; }
        else if (weak.has(t)) score += idf.get(t)! * 0.7;
      }
      // Kısa ve tam isabetli başlık, uzun başlıktaki rastlantısal eşleşmeden önce gelsin
      return { doc, score: score / Math.sqrt(4 + strong.size), coverage: cover / total };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
export const indexDoc = <T extends Doc>(doc: T) => ({ doc, strong: new Set(tokens(doc.strong)), weak: new Set(tokens(doc.weak)) });

/**
 * Model yanıtını çözer. Sözleşme: kullandığı bilgiler [B1] biçiminde, çözemediğinde [INSAN].
 * Biçim işaretleri ve dış bağlantılar atılır; site içi bağlantılar yalnızca bizim verdiğimiz bilgilerden düğme olarak eklenir.
 */
export function parseReply(raw: string): { text: string; sources: number[]; human: boolean } {
  const body = raw.replace(/<think>[\s\S]*?(<\/think>|$)/gi, "");
  const human = /\[\s*[İIi]NSAN\s*\]/i.test(body);
  const sources = [...new Set([...body.matchAll(/\[([^\]]*)\]/g)].flatMap((m) => [...m[1].matchAll(/\bB\s?(\d{1,2})\b/g)].map((x) => Number(x[1]))))];
  const text = body
    .replace(/\[\s*[İIi]NSAN\s*\]/gi, " ")
    .replace(/[([]\s*B\s?\d{1,2}(?:\s*(?:,|ve)\s*B?\s?\d{1,2})*\s*[)\]]/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/\*\*|__|`/g, "")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/^\s*[*-]\s+/gm, "• ")
    .replace(/[ \t]+/g, " ")
    .replace(/ +([.,!?;:])/g, "$1")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return { text, sources, human };
}

/** Türkçe dışı yazı sistemi, boş ya da kesik yanıt gösterilmez. */
export const usableReply = (text: string) => text.length >= 2 && text.length <= 2500 && !/[\u0400-\u04ff\u0590-\u06ff\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/.test(text);

/** Yanıtlarda alta eklenen eski yazışmayı atar; yalnızca yeni yazılan kısım kalır. */
export function stripQuoted(text: string) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const cut = lines.findIndex((l, i) => i > 0 && (/^\s*-{2,}\s*(orijinal|özgün|original|iletilen|forwarded)/i.test(l) || /(tarihinde şunu yazdı|şunları yazdı|wrote):?\s*$/i.test(l) || (/^\s*(kimden|from):/i.test(l) && lines.slice(i, i + 5).some((x) => /^\s*(tarih|gönder|date|sent|konu|subject)/i.test(x)))));
  return (cut > 0 ? lines.slice(0, cut) : lines).filter((l) => !/^\s*>/.test(l)).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

/** E-posta taslağı yanıtı: ilk satır sınıf, kalanı metin. Anlaşılmayan yanıt taslak olarak kullanılmaz. */
export function parseMailDraft(raw: string): { kind: "soru"; text: string } | { kind: "hassas" | "reklam" | "bos" } {
  const m = raw.replace(/<think>[\s\S]*?(<\/think>|$)/gi, "").trim().match(/^[\s*#[\]:.-]*(SORU|HASSAS|REKLAM)(?!\p{L})[\s*#\]:.-]*([\s\S]*)$/u);
  if (!m) return { kind: "bos" };
  if (m[1] !== "SORU") return { kind: m[1] === "HASSAS" ? "hassas" : "reklam" };
  const text = parseReply(m[2])
    .text.replace(/\[[^\]\n]{1,30}\]/g, "")
    .replace(/^(sayın|merhaba|merhabalar|selam)[^\n]{0,60}[,!.]\s*\n+/i, "")
    .replace(/\n+\s*(saygılarımızla|saygılarımla|iyi günler dileriz|sevgiler)[\s\S]{0,120}$/i, "")
    .trim();
  return text.length >= 20 && usableReply(text) ? { kind: "soru", text } : { kind: "bos" };
}
