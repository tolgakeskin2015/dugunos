import { z } from "zod";

/**
 * Düğün sitesinin zengin içeriği: kapak fotoğrafı, anılar, galeri, ekip, misafir bilgileri ve "bizi ne kadar tanıyorsun" oyunu.
 * Proje başına couple_tool_data içinde (key: SITE_CONTENT_KEY) JSON olarak tutulur. Boş bölümler sitede hiç görünmez;
 * çiftin yerine içerik uydurulmaz, yalnızca doldurmayı kolaylaştıran başlık önerileri sunulur.
 */
export const SITE_CONTENT_KEY = "wedding_site";
export const LIMITS = { memories: 20, gallery: 60, party: 20, info: 12, quiz: 10 } as const;

const uuid = z.string().uuid();
const text = (max: number) => z.string().trim().max(max).default("");

/** Fotoğraf: özel dosya (media_assets) + küçük boy kopyası. w/h yalnızca yer tutucu oranı içindir. */
export const sitePhotoSchema = z.object({
  id: uuid,
  thumb: uuid,
  w: z.number().int().min(1).max(10_000),
  h: z.number().int().min(1).max(10_000),
});
export type SitePhoto = z.infer<typeof sitePhotoSchema>;
const photo = sitePhotoSchema.nullable().default(null);
/** İstemcide üretilen satır anahtarı (React listesi ve sıralama için) */
const key = z.string().regex(/^[a-z0-9-]{1,40}$/i);

export const siteContentSchema = z.object({
  cover: photo,
  /** Kapak fotoğrafında ekranda kalacak dikey bölge (0 üst – 100 alt) */
  coverY: z.number().int().min(0).max(100).default(35),
  /** Anılar, galeri, ekip ve oyun yalnızca kişiye özel davetiye bağlantısında görünsün */
  guestsOnly: z.boolean().default(false),
  memories: z.array(z.object({ key, title: text(80), date: text(40), text: text(800), photo })).max(LIMITS.memories).default([]),
  gallery: z.array(z.object({ key, photo: sitePhotoSchema, caption: text(120) })).max(LIMITS.gallery).default([]),
  party: z.array(z.object({ key, name: text(80), role: text(60), note: text(300), photo })).max(LIMITS.party).default([]),
  info: z.array(z.object({ key, title: text(100), text: text(800) })).max(LIMITS.info).default([]),
  quiz: z.array(z.object({ key, q: text(140), a: text(200) })).max(LIMITS.quiz).default([]),
});
export type SiteContent = z.infer<typeof siteContentSchema>;

export const emptyContent = (): SiteContent => siteContentSchema.parse({});

export function parseSiteContent(v: unknown): SiteContent {
  const r = siteContentSchema.safeParse(v ?? {});
  return r.success ? r.data : emptyContent();
}

/** İçerikte kullanılan tüm dosya kimlikleri (asıl + küçük) */
export function photoIds(c: SiteContent): string[] {
  const all = [c.cover, ...c.memories.map((m) => m.photo), ...c.gallery.map((g) => g.photo), ...c.party.map((p) => p.photo)].filter((p): p is SitePhoto => !!p);
  return [...new Set(all.flatMap((p) => [p.id, p.thumb]))];
}

/** Sayfada gösterilecek içerik: başlığı/metni boş bırakılmış satırlar ayıklanır, gizlilik ayarı uygulanır. */
export function visibleContent(c: SiteContent, viewer: "misafir" | "genel"): SiteContent {
  const hide = viewer === "genel" && c.guestsOnly;
  return {
    ...c,
    memories: hide ? [] : c.memories.filter((m) => m.title || m.text || m.photo),
    gallery: hide ? [] : c.gallery,
    party: hide ? [] : c.party.filter((p) => p.name),
    quiz: hide ? [] : c.quiz.filter((q) => q.q && q.a),
    info: c.info.filter((i) => i.title && i.text),
  };
}

/** Doldurma rehberi: hangi bölümler hazır */
export function completion(c: SiteContent) {
  const v = visibleContent(c, "misafir");
  const steps = [
    { id: "kapak", label: "Kapak fotoğrafı", done: !!c.cover },
    { id: "anilar", label: "En az 3 anı", done: v.memories.length >= 3 },
    { id: "galeri", label: "En az 6 fotoğraflık galeri", done: v.gallery.length >= 6 },
    { id: "ekip", label: "Aile ve ekip", done: v.party.length >= 2 },
    { id: "bilgi", label: "Misafir bilgileri", done: v.info.length >= 2 },
    { id: "oyun", label: "Bizi ne kadar tanıyorsun?", done: v.quiz.length >= 3 },
  ];
  return { steps, percent: Math.round((steps.filter((s) => s.done).length / steps.length) * 100) };
}

// ───────────── Doldurmayı kolaylaştıran öneriler (yalnızca başlık ve yönlendirme; hazır hikâye yazılmaz) ─────────────

export const MEMORY_IDEAS = [
  { title: "İlk karşılaşma", hint: "Nerede tanıştınız? İlk izleniminiz neydi?" },
  { title: "İlk buluşma", hint: "Nereye gittiniz, ne konuştunuz, kim daha heyecanlıydı?" },
  { title: "İlk tatilimiz", hint: "Unutamadığınız bir an ya da komik bir aksilik…" },
  { title: "Evlilik teklifi", hint: "Nerede, nasıl oldu? O an ne hissettiniz?" },
  { title: "Kız isteme ve söz", hint: "Tuzlu kahve içildi mi? Aileler ilk ne konuştu?" },
  { title: "Nişanımız", hint: "O günden aklınızda kalan en güzel an" },
  { title: "Birlikte ilk evimiz", hint: "Anahtarı aldığınız gün, ilk eşyanız…" },
  { title: "Düğüne giderken", hint: "Hazırlıklardan bir anı ya da misafirlerinize bir söz" },
] as const;

export const ROLE_IDEAS = ["Gelinin annesi", "Gelinin babası", "Damadın annesi", "Damadın babası", "Nikâh şahidi", "Nedime", "Sağdıç", "Kardeş", "Yakın arkadaş"] as const;

export const INFO_IDEAS = [
  { title: "Kıyafet önerisi", hint: "ör. Kır düğünü olduğu için ince topuk yerine rahat ayakkabı öneririz." },
  { title: "Ulaşım ve otopark", hint: "ör. Mekânın ücretsiz otoparkı var; metro durağına 10 dakika yürüme mesafesinde." },
  { title: "Servis saatleri", hint: "ör. Servis saat 17.30'da … önünden kalkacak." },
  { title: "Konaklama", hint: "ör. Şehir dışından gelenler için yakın oteller…" },
  { title: "Çocuklu misafirler", hint: "ör. Çocuklar için oyun alanı bulunuyor." },
  { title: "Fotoğraf çekimi", hint: "ör. Tören sırasında telefonlarımızı kapalı tutalım." },
  { title: "Hava durumu", hint: "ör. Akşam serin olabiliyor; yanınıza bir şal alın." },
  { title: "İletişim", hint: "ör. Sorularınız için arayabileceğiniz kişi" },
] as const;

export const QUIZ_IDEAS = ["İlk kim “seni seviyorum” dedi?", "İlk buluşmada nereye gittik?", "Hangimiz daha çok geç kalır?", "Evde yemeği kim yapıyor?", "Birlikte izlediğimiz ilk film neydi?", "Hangimiz daha inatçı?", "Balayı için nereyi hayal ediyoruz?", "Tartışınca ilk kim barışır?"] as const;
