import { z } from "zod";
import { decorateExtra, type DecorCtx, type PhotoSrc } from "./card-decor";
import { isDark, mix } from "./card-art";

/**
 * Davetiye tasarım aracı: şablonlar, tasarım doğrulaması ve çizim düzeni.
 *
 * Düzen (cardLayout) saf bir fonksiyondur ve basit çizim komutları üretir. Aynı komutlar
 * sayfada SVG olarak, indirirken de <canvas> üzerinde çizilir; böylece ekranda görülen ile
 * indirilen görsel/PDF birebir aynı olur. Şablonlardaki süslemeler card-art.ts ve card-decor.ts içinde
 * üretilen özgün çizimlerdir (dışarıdan alınmış görsel veya lisanslı çizim yoktur).
 */

export const CARD_W = 1000;
export const CARD_H = 1400;
/** Baskı ölçüsü: 13 × 18 cm (yaygın davetiye ölçüsü, oran 1:1,4) */
export const PRINT_MM = { w: 127, h: 177.8 } as const;

export const CARD_FONTS = {
  greatvibes: { label: "Great Vibes (el yazısı)", kind: "script", width: 0.42 },
  alexbrush: { label: "Alex Brush (el yazısı)", kind: "script", width: 0.4 },
  dancing: { label: "Dancing Script (el yazısı)", kind: "script", width: 0.47 },
  pinyon: { label: "Pinyon Script (hat yazısı)", kind: "script", width: 0.42 },
  parisienne: { label: "Parisienne (el yazısı)", kind: "script", width: 0.44 },
  playfair: { label: "Playfair Display (klasik)", kind: "serif", width: 0.53 },
  cormorant: { label: "Cormorant Garamond (zarif)", kind: "serif", width: 0.47 },
  cinzel: { label: "Cinzel (büyük harf)", kind: "caps", width: 0.72 },
  marcellus: { label: "Marcellus (zarif büyük harf)", kind: "caps", width: 0.68 },
  montserrat: { label: "Montserrat (modern)", kind: "sans", width: 0.6 },
  josefin: { label: "Josefin Sans (ince modern)", kind: "sans", width: 0.52 },
} as const;
export type FontKey = keyof typeof CARD_FONTS;
const FONT_KEYS = Object.keys(CARD_FONTS) as [FontKey, ...FontKey[]];

export type Colors = { bg: string; ink: string; accent: string };

export const TEMPLATE_GROUPS = {
  cicekli: "Çiçekli",
  fotografli: "Fotoğraflı",
  turk: "Türk motifli",
  klasik: "Klasik ve sade",
  luks: "Yaldızlı ve koyu",
  dogal: "Bohem ve doğal",
} as const;
export type TemplateGroup = keyof typeof TEMPLATE_GROUPS;

type TemplateDef = { label: string; group: TemplateGroup; colors: Colors; nameFont: FontKey; bodyFont: FontKey; heading: string; photo?: boolean };
const H1 = "Evleniyoruz";
const H2 = "Düğünümüze davetlisiniz";

export const CARD_TEMPLATES = {
  gul: { label: "Gül bahçesi", group: "cicekli", colors: { bg: "#FFFBF9", ink: "#4A2F3A", accent: "#DB94A4" }, nameFont: "greatvibes", bodyFont: "cormorant", heading: H1 },
  foto_kemer: { label: "Çiçekli kemer", group: "fotografli", photo: true, colors: { bg: "#FFFCF9", ink: "#44313A", accent: "#D79AA0" }, nameFont: "greatvibes", bodyFont: "cormorant", heading: H1 },
  cini: { label: "İznik çinisi", group: "turk", colors: { bg: "#FFFFFF", ink: "#1B2B55", accent: "#1F4E9E" }, nameFont: "playfair", bodyFont: "cormorant", heading: H2 },
  artdeco: { label: "Art deco", group: "luks", colors: { bg: "#17171C", ink: "#F5EBD6", accent: "#CFA75B" }, nameFont: "marcellus", bodyFont: "josefin", heading: H1 },
  okaliptus: { label: "Okaliptüs", group: "cicekli", colors: { bg: "#FBFCFA", ink: "#2F4038", accent: "#6F8F7D" }, nameFont: "pinyon", bodyFont: "cormorant", heading: H2 },
  foto_tam: { label: "Tam sayfa fotoğraf", group: "fotografli", photo: true, colors: { bg: "#231A22", ink: "#FFFFFF", accent: "#E3C08A" }, nameFont: "greatvibes", bodyFont: "montserrat", heading: H1 },
  suluboya: { label: "Suluboya anemon", group: "cicekli", colors: { bg: "#FFFFFF", ink: "#34405A", accent: "#8FA3C9" }, nameFont: "alexbrush", bodyFont: "cormorant", heading: H2 },
  selcuklu: { label: "Selçuklu yıldızı", group: "turk", colors: { bg: "#123B38", ink: "#F6EEDC", accent: "#D0A85C" }, nameFont: "marcellus", bodyFont: "cormorant", heading: H2 },
  zarif: { label: "Zarif çerçeve", group: "klasik", colors: { bg: "#FCF9F7", ink: "#30202B", accent: "#B08D57" }, nameFont: "greatvibes", bodyFont: "cormorant", heading: H1 },
  pampas: { label: "Pampas kemeri", group: "dogal", colors: { bg: "#F5ECE1", ink: "#51392B", accent: "#C98B6B" }, nameFont: "parisienne", bodyFont: "cormorant", heading: H1 },
  foto_celenk: { label: "Çelenkli portre", group: "fotografli", photo: true, colors: { bg: "#FBFCF9", ink: "#33413A", accent: "#D9A5A0" }, nameFont: "pinyon", bodyFont: "cormorant", heading: H2 },
  bordo: { label: "Bordo güller", group: "luks", colors: { bg: "#FBF4EE", ink: "#4B1626", accent: "#9C2A44" }, nameFont: "pinyon", bodyFont: "cormorant", heading: H1 },
  kina: { label: "Kına mandalası", group: "turk", colors: { bg: "#6B1226", ink: "#FBEBD0", accent: "#E0B25C" }, nameFont: "parisienne", bodyFont: "cormorant", heading: "Kına gecemize davetlisiniz" },
  dantel: { label: "Dantel", group: "klasik", colors: { bg: "#EFE3DA", ink: "#4B3A36", accent: "#A98467" }, nameFont: "pinyon", bodyFont: "cormorant", heading: H2 },
  cicekli_gece: { label: "Çiçekli gece", group: "luks", colors: { bg: "#17243A", ink: "#F8F1E6", accent: "#D9A8B0" }, nameFont: "greatvibes", bodyFont: "cormorant", heading: H1 },
  istanbul: { label: "İstanbul silueti", group: "turk", colors: { bg: "#FDF5EE", ink: "#2E3A55", accent: "#3F5276" }, nameFont: "playfair", bodyFont: "cormorant", heading: H2 },
  monogram: { label: "Monogram çelenk", group: "klasik", colors: { bg: "#FFFDFA", ink: "#3A3530", accent: "#C89B8C" }, nameFont: "cormorant", bodyFont: "cormorant", heading: H1 },
  foto_polaroid: { label: "Polaroid", group: "fotografli", photo: true, colors: { bg: "#F8F3EC", ink: "#463730", accent: "#C99A82" }, nameFont: "dancing", bodyFont: "josefin", heading: H1 },
  zeytin: { label: "Zeytin dalı", group: "dogal", colors: { bg: "#FAF9F2", ink: "#3B4128", accent: "#A48A4E" }, nameFont: "cormorant", bodyFont: "cormorant", heading: H2 },
  lavanta: { label: "Lavanta", group: "dogal", colors: { bg: "#FBFAFD", ink: "#43385C", accent: "#8E7CB8" }, nameFont: "alexbrush", bodyFont: "cormorant", heading: H2 },
  foto_yirtik: { label: "Yırtık kâğıt", group: "fotografli", photo: true, colors: { bg: "#F1E9DF", ink: "#3D2F2A", accent: "#A9694F" }, nameFont: "parisienne", bodyFont: "josefin", heading: H1 },
  sahil: { label: "Sahil", group: "dogal", colors: { bg: "#FFFCF6", ink: "#1F4A5B", accent: "#3E8CA3" }, nameFont: "dancing", bodyFont: "josefin", heading: H2 },
  isiklar: { label: "Işıklar altında", group: "luks", colors: { bg: "#2C2530", ink: "#FBF1E0", accent: "#F0C274" }, nameFont: "greatvibes", bodyFont: "josefin", heading: H2 },
  kelebek: { label: "Kelebekler", group: "cicekli", colors: { bg: "#FDFBFE", ink: "#3C3558", accent: "#9C93CF" }, nameFont: "alexbrush", bodyFont: "cormorant", heading: H1 },
  foto_cerceve: { label: "Modern çerçeve", group: "fotografli", photo: true, colors: { bg: "#FFFFFF", ink: "#232323", accent: "#B08D57" }, nameFont: "marcellus", bodyFont: "josefin", heading: H1 },
  sade: { label: "Sade kemer", group: "klasik", colors: { bg: "#FBFAF7", ink: "#33302C", accent: "#9A8567" }, nameFont: "marcellus", bodyFont: "josefin", heading: H1 },
  botanik: { label: "Botanik", group: "dogal", colors: { bg: "#F6F7F2", ink: "#2F3A2F", accent: "#6B8F71" }, nameFont: "alexbrush", bodyFont: "cormorant", heading: H2 },
  kemer: { label: "Pudra kemer", group: "klasik", colors: { bg: "#F4DCE5", ink: "#30202B", accent: "#A82D60" }, nameFont: "playfair", bodyFont: "playfair", heading: H1 },
  modern: { label: "Modern", group: "klasik", colors: { bg: "#FFFFFF", ink: "#1F1F1F", accent: "#A82D60" }, nameFont: "cinzel", bodyFont: "montserrat", heading: H2 },
  gece: { label: "Gece mavisi", group: "luks", colors: { bg: "#1E2A44", ink: "#F5EFE3", accent: "#D4B26A" }, nameFont: "greatvibes", bodyFont: "cormorant", heading: H1 },
  bohem: { label: "Bohem", group: "dogal", colors: { bg: "#F7F1EA", ink: "#4A3428", accent: "#C0714F" }, nameFont: "dancing", bodyFont: "montserrat", heading: H2 },
} as const satisfies Record<string, TemplateDef>;
export type TemplateKey = keyof typeof CARD_TEMPLATES;
const TEMPLATE_KEYS = Object.keys(CARD_TEMPLATES) as [TemplateKey, ...TemplateKey[]];
/** Şablon çiftin fotoğrafını kullanıyor mu */
export const isPhotoTemplate = (t: TemplateKey) => !!(CARD_TEMPLATES[t] as TemplateDef).photo;

/** Her şablona uygulanabilen hazır renk uyumları */
export const COLOR_SETS: { label: string; colors: Colors }[] = [
  { label: "Pudra", colors: { bg: "#FFFBF9", ink: "#4A2F3A", accent: "#DB94A4" } },
  { label: "Bordo", colors: { bg: "#FBF4EE", ink: "#4B1626", accent: "#9C2A44" } },
  { label: "Adaçayı", colors: { bg: "#FAFBF7", ink: "#2F4038", accent: "#7F9B86" } },
  { label: "Tozlu mavi", colors: { bg: "#FFFFFF", ink: "#34405A", accent: "#8FA3C9" } },
  { label: "Lila", colors: { bg: "#FCFAFE", ink: "#43385C", accent: "#9A88C4" } },
  { label: "Terrakota", colors: { bg: "#F8EFE6", ink: "#51392B", accent: "#C4765A" } },
  { label: "Şampanya", colors: { bg: "#FBF7F0", ink: "#463A2A", accent: "#B8955A" } },
  { label: "Lacivert altın", colors: { bg: "#17243A", ink: "#F8F1E6", accent: "#D4B26A" } },
  { label: "Zümrüt altın", colors: { bg: "#123B38", ink: "#F6EEDC", accent: "#D0A85C" } },
  { label: "Siyah altın", colors: { bg: "#17171C", ink: "#F5EBD6", accent: "#CFA75B" } },
];

/** Davetiye türleri: seçilince üst başlık ve davet metni hazır metinle doldurulur (çift değiştirebilir). */
export const INVITE_TYPES = {
  dugun: { label: "Düğün", heading: "Düğünümüze davetlisiniz", message: "Hayatımızın en özel gününde sizleri de aramızda görmekten mutluluk duyarız." },
  nikah: { label: "Nikâh", heading: "Nikâhımıza davetlisiniz", message: "Nikâh törenimizde sizleri de aramızda görmekten mutluluk duyarız." },
  kina: { label: "Kına gecesi", heading: "Kına gecemize davetlisiniz", message: "Kınamızı birlikte yakmak ve bu güzel geceyi sizinle paylaşmak isteriz." },
  nisan: { label: "Nişan", heading: "Nişanlanıyoruz", message: "Hayatımızı birleştirme yolundaki ilk adımımızda sizleri de aramızda görmek isteriz." },
  soz: { label: "Söz", heading: "Söz törenimize davetlisiniz", message: "Ailelerimizin huzurunda söz alacağımız bu özel günde yanımızda olmanızı isteriz." },
} as const;
export type InviteType = keyof typeof INVITE_TYPES;

const hex = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Renk #RRGGBB biçiminde olmalı.");
const line = (max: number) => z.string().trim().max(max).default("");

const cardPhotoSchema = z.object({
  id: z.string().uuid(),
  w: z.number().int().min(1).max(10_000),
  h: z.number().int().min(1).max(10_000),
  /** Odak noktası (0–1): kırpılırken ekranda kalacak bölge */
  fx: z.number().min(0).max(1).default(0.5),
  fy: z.number().min(0).max(1).default(0.4),
});
export type CardPhoto = z.infer<typeof cardPhotoSchema>;

export const cardDesignSchema = z.object({
  template: z.enum(TEMPLATE_KEYS),
  colors: z.object({ bg: hex, ink: hex, accent: hex }),
  nameFont: z.enum(FONT_KEYS),
  bodyFont: z.enum(FONT_KEYS),
  heading: line(60),
  name1: line(40),
  name2: line(40),
  familyLeft: line(80),
  familyRight: line(80),
  message: line(300),
  dateText: line(60),
  timeText: line(40),
  venue: line(80),
  address: line(120),
  footer: line(100),
  /** Düğün sitesine giden karekod (basılı davetiye için) */
  qr: z.boolean().default(false),
  /** Kişiye özel bağlantıda "Sayın …" satırı */
  greetGuest: z.boolean().default(true),
  /** Kişiye özel davetiye bağlantısında gösterilsin mi */
  attach: z.boolean().default(true),
  /** Misafir bağlantısında kart zarfın içinden çıksın mı */
  envelope: z.boolean().default(true),
  /** Fotoğraflı şablonlarda kullanılan fotoğraf (özel dosya; yalnızca davetiye bağlantısından görünür) */
  photo: cardPhotoSchema.nullable().default(null),
});
export type CardDesign = z.infer<typeof cardDesignSchema>;

/** Kayıtlı tasarımı güvenle okur (eski/bozuk kayıtta null). */
export function parseCardDesign(v: unknown): CardDesign | null {
  const r = cardDesignSchema.safeParse(v);
  return r.success ? r.data : null;
}

export type CardSource = {
  names: string[];
  weddingDate?: string | null;
  weddingTime?: string | null;
  venueName?: string | null;
  venueAddress?: string | null;
  place?: string | null;
};

export function formatCardDate(iso: string | null | undefined) {
  if (!iso) return "";
  const d = new Date(`${iso}T12:00:00+03:00`);
  return new Intl.DateTimeFormat("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long", year: "numeric", weekday: "long" }).format(d);
}

/** Çiftin düğün bilgilerinden doldurulmuş başlangıç tasarımı. Hiçbir bilgi uydurulmaz; boş alanlar boş kalır. */
export function defaultCardDesign(template: TemplateKey, src: CardSource): CardDesign {
  const t = CARD_TEMPLATES[template];
  const [n1 = "", n2 = ""] = src.names.map((x) => x.trim()).filter(Boolean);
  return {
    template,
    colors: { ...t.colors },
    nameFont: t.nameFont,
    bodyFont: t.bodyFont,
    heading: t.heading,
    name1: n1.slice(0, 40),
    name2: n2.slice(0, 40),
    familyLeft: "",
    familyRight: "",
    message: "Hayatımızın en özel gününde sizleri de aramızda görmekten mutluluk duyarız.",
    dateText: formatCardDate(src.weddingDate),
    timeText: src.weddingTime ? `Saat ${src.weddingTime}` : "",
    venue: (src.venueName ?? "").slice(0, 80),
    address: (src.venueAddress || src.place || "").slice(0, 120),
    footer: "",
    qr: false,
    greetGuest: true,
    attach: true,
    envelope: true,
    photo: null,
  };
}

/** Şablon değişince renk ve yazı tipleri şablonunkine döner; yazılar korunur. */
export function switchTemplate(d: CardDesign, template: TemplateKey): CardDesign {
  const t = CARD_TEMPLATES[template];
  const heading = Object.values(CARD_TEMPLATES).some((x) => x.heading === d.heading) ? t.heading : d.heading;
  return { ...d, template, colors: { ...t.colors }, nameFont: t.nameFont, bodyFont: t.bodyFont, heading };
}

// ───────────── Çizim komutları ─────────────

export type Matrix = [number, number, number, number, number, number];
/** foil: renk yerine yaldız geçişi kullanılır (durakları card-art.ts › foilStops) */
export type CardOp =
  | { k: "rect"; x: number; y: number; w: number; h: number; r?: number; fill?: string; stroke?: string; sw?: number; o?: number; foil?: boolean }
  | { k: "circle"; cx: number; cy: number; r: number; fill?: string; stroke?: string; sw?: number; o?: number; foil?: boolean }
  | { k: "path"; d: string; fill?: string; stroke?: string; sw?: number; o?: number; m?: Matrix; foil?: boolean }
  | { k: "text"; x: number; y: number; text: string; font: FontKey; size: number; fill: string; weight?: number; italic?: boolean; ls?: number; anchor?: "middle" | "start" | "end"; o?: number }
  | { k: "image"; src: string; x: number; y: number; w: number; h: number; clip: string; m?: Matrix }
  /** Yukarıdan aşağı saydamlık geçişi (fotoğraf üstünde okunaklılık). stops: [konum, saydamlık] */
  | { k: "fade"; x: number; y: number; w: number; h: number; color: string; stops: [number, number][] };

/** clip: "circle" → yuvarlak etiket (dışı beyaz kalır) */
export type CardLayout = { w: number; h: number; bg: string; ops: CardOp[]; clip?: "circle" };
export type QrMatrix = { size: number; data: boolean[] };

/** Yaklaşık metin genişliği (yazı tipine göre ortalama harf genişliği). Taşmayı önlemek için temkinli. */
export function textWidth(text: string, font: FontKey, size: number, ls = 0) {
  return text.length * (CARD_FONTS[font].width * size + ls);
}

/** Metni verilen genişliğe sığacak satırlara böler; elle yazılan satır sonları korunur. */
export function wrapText(text: string, font: FontKey, size: number, maxW: number, ls = 0): string[] {
  const out: string[] = [];
  for (const para of text.split(/\r?\n/)) {
    const words = para.trim().split(/\s+/).filter(Boolean);
    let cur = "";
    for (const w of words) {
      const next = cur ? `${cur} ${w}` : w;
      if (cur && textWidth(next, font, size, ls) > maxW) {
        out.push(cur);
        cur = w;
      } else cur = next;
    }
    if (cur) out.push(cur);
  }
  return out;
}

/** Tek satırlık metni sığana kadar küçültür (en az min). */
export function fitSize(text: string, font: FontKey, size: number, maxW: number, min: number, ls = 0) {
  let s = size;
  while (s > min && textWidth(text, font, s, ls) > maxW) s -= 2;
  return s;
}

const upper = (s: string) => s.toLocaleUpperCase("tr-TR");

/** inline: isimler tek satırda yazılır (fotoğraflı şablonlarda yer kazanmak için) */
export type Area = { top: number; bottom: number; width: number; inline?: boolean };

const rot = (deg: number, x: number, y: number, s = 1): Matrix => {
  const r = (deg * Math.PI) / 180;
  return [Math.cos(r) * s, Math.sin(r) * s, -Math.sin(r) * s, Math.cos(r) * s, x, y];
};

/** Şablon süslemeleri ve içerik alanı */
export function decorate(t: TemplateKey, c: Colors, H: number = CARD_H, ctx: DecorCtx = {}): { ops: CardOp[]; area: Area } {
  const W = CARD_W;
  const ops: CardOp[] = [];
  switch (t) {
    case "zarif": {
      ops.push({ k: "rect", x: 40, y: 40, w: W - 80, h: H - 80, stroke: c.accent, sw: 3 });
      ops.push({ k: "rect", x: 58, y: 58, w: W - 116, h: H - 116, stroke: c.accent, sw: 1.2 });
      const corner = "M0 70 C0 30 30 0 70 0 M18 92 C14 46 46 14 92 18 M28 28 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0";
      const mats: Matrix[] = [
        [1, 0, 0, 1, 76, 76],
        [-1, 0, 0, 1, W - 76, 76],
        [1, 0, 0, -1, 76, H - 76],
        [-1, 0, 0, -1, W - 76, H - 76],
      ];
      for (const m of mats) ops.push({ k: "path", d: corner, stroke: c.accent, sw: 2, m });
      return { ops, area: { top: 170, bottom: H - 170, width: 720 } };
    }
    case "botanik": {
      const leaf = "M0 0 C14 -16 40 -16 56 0 C40 16 14 16 0 0 Z";
      const sprig = (cy: number, flip: boolean) => {
        const sy = flip ? -1 : 1;
        ops.push({ k: "path", d: `M290 ${cy} Q500 ${cy - 46 * sy} 710 ${cy}`, stroke: c.accent, sw: 2.5 });
        for (let i = 0; i < 9; i++) {
          const x = 310 + i * 47;
          const tt = (x - 290) / 420;
          const y = cy - 92 * sy * tt * (1 - tt);
          const up = i % 2 === 0;
          const ang = (up ? -55 : 55) * sy + (x < 500 ? -18 : 18);
          ops.push({ k: "path", d: leaf, fill: c.accent, o: up ? 0.85 : 0.55, m: rot(ang, x, y, 0.9 + (i % 3) * 0.12) });
        }
        ops.push({ k: "circle", cx: 500, cy: cy - 24 * sy, r: 9, fill: c.accent, o: 0.9 });
      };
      sprig(150, false);
      sprig(H - 150, true);
      ops.push({ k: "rect", x: 70, y: 70, w: W - 140, h: H - 140, r: 24, stroke: c.accent, sw: 1.2, o: 0.6 });
      return { ops, area: { top: 230, bottom: H - 230, width: 720 } };
    }
    case "kemer": {
      ops.push({ k: "path", d: `M120 ${H - 80} L120 520 A380 380 0 0 1 880 520 L880 ${H - 80} Z`, fill: "#FFFFFF", o: 0.72 });
      ops.push({ k: "path", d: `M120 ${H - 80} L120 520 A380 380 0 0 1 880 520 L880 ${H - 80} Z`, stroke: c.accent, sw: 3 });
      ops.push({ k: "path", d: `M140 ${H - 100} L140 520 A360 360 0 0 1 860 520 L860 ${H - 100} Z`, stroke: c.accent, sw: 1, o: 0.7 });
      ops.push({ k: "circle", cx: 500, cy: 205, r: 8, fill: c.accent });
      return { ops, area: { top: 260, bottom: H - 150, width: 640 } };
    }
    case "modern": {
      ops.push({ k: "rect", x: 80, y: 120, w: W - 160, h: 2, fill: c.ink });
      ops.push({ k: "rect", x: 80, y: H - 122, w: W - 160, h: 2, fill: c.ink });
      ops.push({ k: "rect", x: 470, y: 108, w: 60, h: 26, fill: c.bg });
      ops.push({ k: "circle", cx: 500, cy: 121, r: 7, fill: c.accent });
      return { ops, area: { top: 200, bottom: H - 200, width: 760 } };
    }
    case "gece": {
      // Sabit tohumlu sözde rastgele yıldızlar (her çizimde aynı yerde)
      let seed = 7;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
      for (let i = 0; i < 70; i++) {
        const x = 70 + rnd() * (W - 140);
        const y = 70 + rnd() * (H - 140);
        if (x > 170 && x < W - 170 && y > 250 && y < H - 200) continue;
        ops.push({ k: "circle", cx: x, cy: y, r: 1.5 + rnd() * 2.5, fill: c.accent, o: 0.4 + rnd() * 0.5 });
      }
      ops.push({ k: "path", d: "M540 120 A70 70 0 1 0 540 240 A56 56 0 1 1 540 120 Z", fill: c.accent, o: 0.95 });
      ops.push({ k: "rect", x: 50, y: 50, w: W - 100, h: H - 100, r: 8, stroke: c.accent, sw: 2, o: 0.6 });
      return { ops, area: { top: 290, bottom: H - 180, width: 700 } };
    }
    case "bohem": {
      const radii = [320, 260, 200, 140];
      radii.forEach((r, i) => ops.push({ k: "path", d: `M${500 - r} ${H} A${r} ${r} 0 0 1 ${500 + r} ${H}`, stroke: c.accent, sw: 34, o: 0.25 + i * 0.22 }));
      ops.push({ k: "circle", cx: 820, cy: 170, r: 52, fill: c.accent, o: 0.85 });
      for (let i = 0; i < 12; i++) {
        const a = (i * 30 * Math.PI) / 180;
        ops.push({ k: "path", d: `M${820 + Math.cos(a) * 66} ${170 + Math.sin(a) * 66} L${820 + Math.cos(a) * 88} ${170 + Math.sin(a) * 88}`, stroke: c.accent, sw: 4, o: 0.85 });
      }
      return { ops, area: { top: 285, bottom: H - 360, width: 740 } };
    }
    default:
      return decorateExtra(t, c, H, ctx);
  }
}

const lum = (h: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
/** Rengi, zemin üzerinde en az min kontrastına ulaşana kadar koyulaştırır (koyu zeminde açar). */
export function readable(color: string, bg: string, min = 4.5) {
  const to = isDark(bg) ? "#FFFFFF" : "#1E1420";
  let out = color;
  for (let i = 1; i <= 20 && contrast(out, bg) < min; i++) out = mix(color, to, i / 20);
  return out;
}

type Block = { h: number; draw: (y: number, s: number) => CardOp[] };

/**
 * Tasarımdan çizim komutlarını üretir. İçerik, şablonun içerik alanına dikey olarak ortalanır;
 * sığmazsa tüm yazılar orantılı küçültülür.
 */
export function cardLayout(d: CardDesign, opts: { guestName?: string | null; qr?: QrMatrix | null; photo?: PhotoSrc | null } = {}): CardLayout {
  const c = d.colors;
  const deco = decorate(d.template, c, CARD_H, { names: [d.name1, d.name2], photo: opts.photo, photoSlot: true });
  // Açık tonlu vurgu rengi (ör. pudra) süslemede kalır; yazıda okunaklı olması için zemine göre koyulaştırılır/açılır
  const textAccent = readable(c.accent, c.bg);
  const { area } = deco;
  const nameKind = CARD_FONTS[d.nameFont].kind;
  const bodyKind = CARD_FONTS[d.bodyFont].kind;
  const bodyUpper = bodyKind === "caps";
  const qr = d.qr && opts.qr ? opts.qr : null;

  const build = (s: number): Block[] => {
    const blocks: Block[] = [];
    // Cormorant küçük harfleri alçak bir yazı tipidir; telefonda okunaklı kalması için büyütülür
    const bs = s * (d.bodyFont === "cormorant" ? 1.17 : 1);
    const W = area.width;
    const txt = (y: number, text: string, font: FontKey, size: number, fill: string, extra: Partial<Extract<CardOp, { k: "text" }>> = {}): CardOp => ({ k: "text", x: CARD_W / 2, y, text, font, size, fill, anchor: "middle", ...extra });
    const lines = (text: string, font: FontKey, size: number, fill: string, lh: number, extra: Partial<Extract<CardOp, { k: "text" }>> = {}, gap = 0) => {
      const ls = extra.ls ?? 0;
      const arr = wrapText(text, font, size, W, ls);
      if (!arr.length) return;
      blocks.push({ h: arr.length * lh + gap, draw: (y) => arr.map((l, i) => txt(y + size * 0.8 + i * lh, l, font, size, fill, extra)) });
    };
    const space = (h: number) => blocks.push({ h, draw: () => [] });

    if (d.heading) {
      const size = 26 * bs;
      lines(upper(d.heading), d.bodyFont, size, textAccent, size * 1.5, { ls: 6 * s, weight: 600 });
      space(34 * s);
    }

    if (d.familyLeft || d.familyRight) {
      const size = 24 * bs;
      const both = d.familyLeft && d.familyRight;
      if (both) {
        const colW = W / 2 - 20;
        const L = wrapText(d.familyLeft, d.bodyFont, size, colW);
        const R = wrapText(d.familyRight, d.bodyFont, size, colW);
        const n = Math.max(L.length, R.length);
        const lh = size * 1.35;
        blocks.push({
          h: n * lh,
          draw: (y) => [
            ...L.map((l, i) => txt(y + size * 0.8 + i * lh, l, d.bodyFont, size, c.ink, { x: CARD_W / 2 - W / 4, o: 0.85 })),
            ...R.map((l, i) => txt(y + size * 0.8 + i * lh, l, d.bodyFont, size, c.ink, { x: CARD_W / 2 + W / 4, o: 0.85 })),
          ],
        });
      } else lines(d.familyLeft || d.familyRight, d.bodyFont, size, c.ink, size * 1.35, { o: 0.85 });
      space(30 * s);
    }

    const names = [d.name1, d.name2].filter(Boolean);
    const single = names.join(nameKind === "script" ? " & " : "  &  ");
    if (names.length === 2 && area.inline) {
      const ls = nameKind === "caps" ? 5 * s : 0;
      const text = nameKind === "caps" ? upper(single) : single;
      const size = fitSize(text, d.nameFont, (nameKind === "script" ? 104 : nameKind === "caps" ? 62 : 74) * s, W, 34 * s, ls);
      blocks.push({ h: size * 1.2, draw: (y) => [txt(y + size * 0.88, text, d.nameFont, size, c.ink, { ls, weight: nameKind === "serif" ? 600 : 400 })] });
      space(20 * s);
    } else if (names.length) {
      const base = (nameKind === "script" ? 118 : nameKind === "caps" ? 70 : 84) * s;
      const shown = nameKind === "caps" ? names.map(upper) : names;
      const ls = nameKind === "caps" ? 8 * s : 0;
      const size = Math.min(...shown.map((n) => fitSize(n, d.nameFont, base, W, 40 * s, ls)));
      const amp = size * 0.55;
      const lh = size * (nameKind === "script" ? 1.02 : 1.12);
      const ampH = names.length > 1 ? amp * 1.25 : 0;
      blocks.push({
        h: lh * names.length + ampH,
        draw: (y) => {
          const out: CardOp[] = [txt(y + size * 0.82, shown[0], d.nameFont, size, c.ink, { ls, weight: nameKind === "serif" ? 600 : 400 })];
          if (shown[1]) {
            out.push(txt(y + lh + amp * 0.9, "&", d.nameFont === "cinzel" || d.nameFont === "montserrat" ? "cormorant" : d.nameFont, amp, textAccent, { italic: nameKind !== "script" }));
            out.push(txt(y + lh + ampH + size * 0.82, shown[1], d.nameFont, size, c.ink, { ls, weight: nameKind === "serif" ? 600 : 400 }));
          }
          return out;
        },
      });
      space(30 * s);
      blocks.push({
        h: 20 * s,
        draw: (y) => [
          { k: "rect", x: CARD_W / 2 - 110 * s, y: y + 9 * s, w: 80 * s, h: 1.5, fill: c.accent },
          { k: "circle", cx: CARD_W / 2, cy: y + 10 * s, r: 5 * s, fill: c.accent },
          { k: "rect", x: CARD_W / 2 + 30 * s, y: y + 9 * s, w: 80 * s, h: 1.5, fill: c.accent },
        ],
      });
      space(30 * s);
    }

    if (opts.guestName && d.greetGuest) {
      const size = 30 * bs;
      lines(`Sayın ${opts.guestName}`, d.bodyFont, size, c.ink, size * 1.4, { italic: bodyKind === "serif", weight: 600 });
      space(10 * s);
    }

    if (d.message) {
      const size = 32 * bs;
      lines(bodyUpper ? upper(d.message) : d.message, d.bodyFont, size, c.ink, size * 1.42, { o: 0.9 });
      space(34 * s);
    }

    if (d.dateText) {
      const size = 42 * bs;
      lines(bodyUpper ? upper(d.dateText) : d.dateText, d.bodyFont, size, textAccent, size * 1.3, { weight: 600 });
    }
    if (d.timeText) {
      const size = 30 * bs;
      lines(bodyUpper ? upper(d.timeText) : d.timeText, d.bodyFont, size, c.ink, size * 1.35);
    }
    if (d.dateText || d.timeText) space(28 * s);

    if (d.venue) {
      const size = 32 * bs;
      lines(upper(d.venue), d.bodyFont, size, c.ink, size * 1.35, { weight: 600, ls: 2 * s });
    }
    if (d.address) {
      const size = 24 * bs;
      lines(d.address, d.bodyFont, size, c.ink, size * 1.4, { o: 0.75 });
    }
    if (d.footer) {
      space(26 * s);
      const size = 25 * bs;
      lines(bodyUpper ? upper(d.footer) : d.footer, d.bodyFont, size, textAccent, size * 1.4, { italic: bodyKind === "serif" });
    }

    if (qr) {
      space(30 * s);
      const box = 150 * s;
      blocks.push({
        h: box + 40 * s,
        draw: (y) => {
          const pad = 10 * s;
          const x0 = CARD_W / 2 - box / 2;
          const cell = (box - pad * 2) / qr.size;
          let p = "";
          for (let r = 0; r < qr.size; r++)
            for (let col = 0; col < qr.size; col++)
              if (qr.data[r * qr.size + col]) p += `M${(x0 + pad + col * cell).toFixed(2)} ${(y + pad + r * cell).toFixed(2)}h${cell.toFixed(2)}v${cell.toFixed(2)}h${(-cell).toFixed(2)}Z`;
          return [
            { k: "rect", x: x0, y, w: box, h: box, r: 8 * s, fill: "#FFFFFF" },
            { k: "path", d: p, fill: "#1A1A1A" },
            txt(y + box + 28 * s, "Düğün sitemiz için okutun", d.bodyFont, 19 * s, c.ink, { o: 0.75 }),
          ];
        },
      });
    }
    return blocks;
  };

  const avail = area.bottom - area.top;
  let s = 1;
  let blocks = build(s);
  let total = blocks.reduce((a, b) => a + b.h, 0);
  for (let i = 0; i < 6 && total > avail; i++) {
    s *= Math.max(0.6, avail / total) * 0.98;
    blocks = build(s);
    total = blocks.reduce((a, b) => a + b.h, 0);
  }
  let y = area.top + Math.max(0, (avail - total) / 2);
  const content: CardOp[] = [];
  for (const b of blocks) {
    content.push(...b.draw(y, s));
    y += b.h;
  }
  return { w: CARD_W, h: CARD_H, bg: c.bg, ops: [...deco.ops, ...content] };
}

// ───────────── PDF (tek sayfa, JPEG görsel) ─────────────

export type PdfImage = { jpeg: Uint8Array; px: { w: number; h: number } };
export type PdfPage = { w: number; h: number; items: { img: number; x: number; y: number; w: number; h: number }[]; guides?: boolean };

/**
 * JPEG görsellerden çok sayfalı PDF üretir (harici kütüphane gerekmez). Ölçüler mm, konumlar sol üstten.
 * guides: her kartın çevresine ince gri kesim çizgisi çizer.
 */
export function imagesToPdf(images: PdfImage[], pages: PdfPage[]): Uint8Array {
  const pt = (v: number) => Math.round(((v * 72) / 25.4) * 100) / 100;
  const enc = new TextEncoder();
  const parts: Uint8Array[] = [];
  const offsets: number[] = [];
  let len = 0;
  const push = (b: Uint8Array | string) => {
    const u = typeof b === "string" ? enc.encode(b) : b;
    parts.push(u);
    len += u.length;
  };
  // Nesne numaraları: 1 katalog, 2 sayfalar, sonra görseller, sonra her sayfa için (sayfa, içerik)
  const imgBase = 3;
  const pageBase = imgBase + images.length;
  const total = pageBase + pages.length * 2 - 1;
  const obj = (n: number, body: string) => {
    offsets[n] = len;
    push(`${n} 0 obj\n${body}\nendobj\n`);
  };
  push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
  obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  obj(2, `<< /Type /Pages /Kids [${pages.map((_, i) => `${pageBase + i * 2} 0 R`).join(" ")}] /Count ${pages.length} >>`);
  images.forEach((im, i) => {
    offsets[imgBase + i] = len;
    push(`${imgBase + i} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${im.px.w} /Height ${im.px.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${im.jpeg.length} >>\nstream\n`);
    push(im.jpeg);
    push("\nendstream\nendobj\n");
  });
  pages.forEach((pg, i) => {
    const W = pt(pg.w);
    const H = pt(pg.h);
    const used = [...new Set(pg.items.map((it) => it.img))];
    let content = "";
    for (const it of pg.items) {
      const x = pt(it.x);
      const y = pt(pg.h - it.y - it.h);
      content += `q ${pt(it.w)} 0 0 ${pt(it.h)} ${x} ${y} cm /Im${it.img} Do Q\n`;
      if (pg.guides) content += `q 0.75 G 0.3 w ${x} ${y} ${pt(it.w)} ${pt(it.h)} re S Q\n`;
    }
    const xo = used.map((u) => `/Im${u} ${imgBase + u} 0 R`).join(" ");
    obj(pageBase + i * 2, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << ${xo} >> >> /Contents ${pageBase + i * 2 + 1} 0 R >>`);
    obj(pageBase + i * 2 + 1, `<< /Length ${content.length} >>\nstream\n${content}endstream`);
  });
  const xref = len;
  let x = `xref\n0 ${total + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= total; i++) x += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  push(`${x}trailer\n<< /Size ${total + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  const out = new Uint8Array(len);
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}

/** Tek görselden tek sayfalık PDF (sayfa = görsel ölçüsü). */
export function jpegToPdf(jpeg: Uint8Array, px: { w: number; h: number }, mm: { w: number; h: number } = PRINT_MM): Uint8Array {
  return imagesToPdf([{ jpeg, px }], [{ w: mm.w, h: mm.h, items: [{ img: 0, x: 0, y: 0, w: mm.w, h: mm.h }] }]);
}

/** İndirilen dosya adı: "elif-ahmet-davetiye.png" */
export function cardFileName(d: Pick<CardDesign, "name1" | "name2">, ext: "png" | "pdf") {
  const base = [d.name1, d.name2]
    .filter(Boolean)
    .join("-")
    .toLocaleLowerCase("tr-TR")
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${base || "dugun"}-davetiye.${ext}`;
}
