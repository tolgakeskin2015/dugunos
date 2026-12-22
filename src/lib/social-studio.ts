import { BRAND } from "@/lib/brand";

/**
 * Sosyal medya stüdyosu: aynı tasarım tanımından tek görsel, kaydırmalı gönderi ya da hareketli video üretir.
 * Çizim tarayıcıdaki canvas'ta yapılır (ücretsiz, sunucuya yük bindirmez). Panel ve hazır içerik üretimi
 * (scripts/sosyal-uret.mjs) aynı kodu kullanır.
 */
export const STUDIO_SIZES = {
  dikey: { label: "Dikey 4:5", hint: "Akış gönderisi", w: 1080, h: 1350 },
  kare: { label: "Kare 1:1", hint: "Her yere uygun", w: 1080, h: 1080 },
  hikaye: { label: "Tam ekran 9:16", hint: "Reels, Shorts, TikTok", w: 1080, h: 1920 },
} as const;
export type StudioSize = keyof typeof STUDIO_SIZES;

export const STUDIO_LAYOUTS = {
  foto: { label: "Fotoğraflı", hint: "Tam ekran fotoğraf, altta başlık" },
  kart: { label: "Mürdüm kart", hint: "Üstte fotoğraf, altta metin" },
  liste: { label: "Liste", hint: "Numaralı maddeler" },
  soz: { label: "Büyük yazı", hint: "Soru ya da kısa söz" },
  kapanis: { label: "Kapanış", hint: "Logo ve site adresi" },
} as const;
export type StudioLayout = keyof typeof STUDIO_LAYOUTS;

export const STUDIO_PHOTOS: Record<string, string> = {
  "hero-cift": "Gün batımında çift",
  "mutlu-cift": "Çiçekler arasında çift",
  "kir-dugunu": "Kır düğünü çifti",
  "gelin-arabasi": "Gelin arabası",
  "deniz-dugunu": "Deniz kenarında düğün",
  "nikah-toreni": "Tören alanı",
  "nikah-masasi": "Nikâh masası",
  "balo-salonu": "Balo salonu",
  "yemekli-salon": "Yemekli salon",
  bahce: "Bahçe düzeni",
  gelinlik: "Gelinlik",
  alyans: "Alyans ve yüzük",
  fotograf: "Fotoğraf makinesi",
  ceyiz: "Çeyiz",
  "salon-ev": "Yeni ev, oturma odası",
  "beyaz-esya": "Yeni ev, mutfak",
  balayi: "Balayı iskelesi",
  villa: "Balayı villası",
  transfer: "Transfer",
};
export const STUDIO_MUSIC = { yok: "Müziksiz", romantik: "Romantik piyano", enerjik: "Enerjik" } as const;
export type StudioMusic = keyof typeof STUDIO_MUSIC;

export type StudioSlide = { layout: StudioLayout; photo?: string; eyebrow?: string; title: string; text?: string; items?: string[] };
export type StudioSpec = { size: StudioSize; slides: StudioSlide[]; music?: StudioMusic };
/** photo: hazır fotoğraf anahtarı ya da "blob:" / "/..." adresi (kendi fotoğrafı) */
export const photoSrc = (p: string) => (p in STUDIO_PHOTOS ? `/sosyal/foto/${p}.jpg` : p);

export type StudioAssets = { photos: Map<string, CanvasImageSource & { width: number; height: number }>; logo: CanvasImageSource; logoWhite: CanvasImageSource; heading: string; body: string };

const C = BRAND.colors;
const LOGO_RATIO = 800 / 192;
type Ctx = CanvasRenderingContext2D;

/** Slaydın videoda ekranda kalma süresi: okumaya yetecek kadar, en az 3 sn. */
export function slideSeconds(s: StudioSlide) {
  const words = [s.eyebrow, s.title, s.text, ...(s.items ?? [])].filter(Boolean).join(" ").split(/\s+/).length;
  return Math.round(Math.min(9, Math.max(3, 1.6 + words * 0.3)) * 10) / 10;
}
export const FADE = 0.45;
export function studioDuration(spec: StudioSpec) {
  return spec.slides.reduce((t, s) => t + slideSeconds(s), 0);
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => 1 - Math.pow(1 - clamp(v), 3);

function wrap(ctx: Ctx, text: string, width: number): string[] {
  const lines: string[] = [];
  for (const para of text.split("\n")) {
    let line = "";
    for (const word of para.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(next).width > width) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    if (line) lines.push(line);
  }
  return lines;
}

type Block = { lines: string[]; size: number; lh: number; h: number; font: string };
/** Metni alana sığdırır: satır sayısı ya da tek kelime taşarsa yazıyı küçültür. */
function fit(ctx: Ctx, text: string | undefined, o: { family: string; weight: number; size: number; min: number; width: number; maxLines: number; lead: number }): Block {
  if (!text?.trim()) return { lines: [], size: 0, lh: 0, h: 0, font: "" };
  let size = o.size;
  for (;;) {
    const font = `${o.weight} ${size}px ${o.family}`;
    ctx.font = font;
    const lines = wrap(ctx, text.trim(), o.width);
    const ok = lines.length <= o.maxLines && lines.every((l) => ctx.measureText(l).width <= o.width);
    if (ok || size <= o.min) return { lines, size, lh: Math.round(size * o.lead), h: Math.round(lines.length * size * o.lead), font };
    size -= 2;
  }
}

function drawBlock(ctx: Ctx, b: Block, x: number, y: number, color: string, align: CanvasTextAlign, p = 1) {
  if (!b.lines.length) return;
  ctx.save();
  ctx.font = b.font;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = color;
  // Satırlar sırayla belirir
  b.lines.forEach((l, i) => {
    const q = ease(p * (1 + b.lines.length * 0.25) - i * 0.25);
    ctx.globalAlpha = q;
    ctx.fillText(l, x, y + i * b.lh + b.size * 0.92 + (1 - q) * 36);
  });
  ctx.restore();
}

/** Dar kırpmada kişilerin ve ana öğenin kadrajda kalması için yatay odak (0–1). */
const FOCUS_X: Record<string, number | undefined> = {
  "hero-cift": 0.77,
  "mutlu-cift": 0.63,
  "gelin-arabasi": 0.32,
  transfer: 0.35,
  villa: 0.38,
  bahce: 0.72,
  "balo-salonu": 0.72,
  "yemekli-salon": 0.72,
};

function cover(ctx: Ctx, img: CanvasImageSource & { width: number; height: number }, x: number, y: number, w: number, h: number, zoom = 1, focusX = 0.5, focusY = 0.45) {
  const scale = Math.max(w / img.width, h / img.height) * zoom;
  const sw = w / scale;
  const sh = h / scale;
  const sx = Math.min(img.width - sw, Math.max(0, img.width * focusX - sw / 2));
  ctx.drawImage(img, sx, (img.height - sh) * focusY, sw, sh, x, y, w, h);
}

function round(ctx: Ctx, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function pill(ctx: Ctx, a: StudioAssets, text: string, x: number, y: number, p: number, colors: { bg: string; fg: string }, center = false) {
  ctx.save();
  ctx.font = `600 30px ${a.body}`;
  const w = ctx.measureText(text).width + 56;
  const left = center ? x - w / 2 : x;
  ctx.globalAlpha = ease(p);
  ctx.fillStyle = colors.bg;
  round(ctx, left, y, w, 62, 31);
  ctx.fill();
  ctx.fillStyle = colors.fg;
  ctx.textBaseline = "middle";
  ctx.fillText(text, left + 28, y + 33);
  ctx.restore();
}

function logo(ctx: Ctx, img: CanvasImageSource, x: number, y: number, h: number, align: "left" | "center" = "left") {
  const w = h * LOGO_RATIO;
  ctx.drawImage(img, align === "center" ? x - w / 2 : x, y, w, h);
}

/**
 * Tek bir slaydı çizer. t verilmezse son hâli (durağan görsel), verilirse o saniyedeki kare çizilir.
 * Tam ekran boyutta üst ve alt kenarlar boş bırakılır: uygulamaların düğmeleri yazıların üstüne binmez.
 */
export function drawSlide(ctx: Ctx, spec: StudioSpec, index: number, a: StudioAssets, t?: number) {
  const { w: W, h: H } = STUDIO_SIZES[spec.size];
  const s = spec.slides[index];
  const still = t === undefined;
  const at = (start: number, len = 0.6) => (still ? 1 : clamp((t - start) / len));
  const zoom = still ? 1 : 1.02 + 0.07 * (t / slideSeconds(s));
  const M = 84;
  const story = spec.size === "hikaye";
  const top = story ? 210 : 72;
  const bottom = H - (story ? 390 : 84);
  const img = s.photo ? a.photos.get(s.photo) : undefined;
  const width = W - M * 2;
  const H1 = { family: a.heading, weight: 700, min: 44, width, lead: 1.14 };
  const T = { family: a.body, weight: 500, min: 28, width, lead: 1.42 };

  ctx.save();
  if (s.layout === "foto") {
    ctx.fillStyle = C.plum;
    ctx.fillRect(0, 0, W, H);
    if (img) cover(ctx, img, 0, 0, W, H, zoom, FOCUS_X[s.photo ?? ""]);
    // Yazının okunması için mürdüm perde
    const g = ctx.createLinearGradient(0, H * 0.3, 0, H);
    g.addColorStop(0, "rgba(66,0,67,0)");
    g.addColorStop(0.45, "rgba(66,0,67,0.62)");
    g.addColorStop(1, "rgba(66,0,67,0.94)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    const g2 = ctx.createLinearGradient(0, 0, 0, top + 160);
    g2.addColorStop(0, "rgba(66,0,67,0.6)");
    g2.addColorStop(1, "rgba(66,0,67,0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, W, top + 160);
    logo(ctx, a.logoWhite, M, top, 64);
    const title = fit(ctx, s.title, { ...H1, size: 92, maxLines: 4 });
    const text = fit(ctx, s.text, { ...T, size: 38, maxLines: 5 });
    const y = bottom - title.h - (text.h ? text.h + 28 : 0);
    if (s.eyebrow) pill(ctx, a, s.eyebrow, M, y - 96, at(0.15), { bg: C.pink, fg: C.white });
    drawBlock(ctx, title, M, y, C.white, "left", at(0.3, 0.8));
    drawBlock(ctx, text, M, y + title.h + 28, C.powder, "left", at(0.75, 0.8));
  } else if (s.layout === "kart") {
    ctx.fillStyle = C.plum;
    ctx.fillRect(0, 0, W, H);
    // Hikâyede fotoğraf üstten kenarlara kadar uzanır; akışta çerçeveli durur
    const px = story ? 0 : 60;
    const py = story ? 0 : 60;
    const ph = Math.round(H * (story ? 0.52 : spec.size === "kare" ? 0.42 : 0.47));
    ctx.save();
    round(ctx, px, story ? -80 : py, W - px * 2, story ? ph + 80 : ph, story ? 72 : 48);
    ctx.clip();
    ctx.fillStyle = C.powder;
    ctx.fillRect(px, py, W - px * 2, ph);
    if (img) cover(ctx, img, px, py, W - px * 2, ph, zoom, FOCUS_X[s.photo ?? ""]);
    if (story) {
      const g = ctx.createLinearGradient(0, 0, 0, top + 200);
      g.addColorStop(0, "rgba(66,0,67,0.7)");
      g.addColorStop(1, "rgba(66,0,67,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, top + 200);
      logo(ctx, a.logoWhite, M, top, 64);
    }
    ctx.restore();
    const foot = story ? bottom : H - 72 - 52;
    const y0 = py + ph + (s.eyebrow ? 40 : 56);
    if (s.eyebrow) pill(ctx, a, s.eyebrow, M, y0, at(0.1), { bg: C.pink, fg: C.white });
    const y = y0 + (s.eyebrow ? 92 : 0);
    const room = foot - 30 - y;
    let size = story ? 86 : 76;
    let title = fit(ctx, s.title, { ...H1, size, maxLines: 3 });
    let text = fit(ctx, s.text, { ...T, size: story ? 42 : 37, maxLines: 5 });
    while (title.h + 24 + text.h > room && size > 46) {
      size -= 4;
      title = fit(ctx, s.title, { ...H1, size, maxLines: 4 });
      text = fit(ctx, s.text, { ...T, size: Math.max(28, Math.round(size * 0.48)), maxLines: 7 });
    }
    drawBlock(ctx, title, M, y, C.white, "left", at(0.25, 0.8));
    drawBlock(ctx, text, M, y + title.h + 24, C.powder, "left", at(0.7, 0.8));
    if (!story) {
      logo(ctx, a.logoWhite, M, H - 72 - 48, 52);
      footer(ctx, a, W - M, H - 72 - 22, C.powder);
    }
  } else if (s.layout === "liste") {
    ctx.fillStyle = C.powder;
    ctx.fillRect(0, 0, W, H);
    const cardTop = story ? top - 40 : 48;
    const cardBottom = story ? bottom + 60 : H - 48;
    ctx.fillStyle = C.white;
    round(ctx, 48, cardTop, W - 96, cardBottom - cardTop, 56);
    ctx.fill();
    logo(ctx, a.logo, M + 12, cardTop + 48, 52);
    let y = cardTop + 148;
    const inner = width - 24;
    const title = fit(ctx, s.title, { ...H1, size: 66, maxLines: 3, width: inner });
    drawBlock(ctx, title, M + 12, y, C.plum, "left", at(0.1, 0.7));
    y += title.h + 34;
    const items = (s.items ?? []).filter((x) => x.trim()).slice(0, 7);
    const footH = 84;
    const room = cardBottom - footH - y;
    let size = 40;
    const layout = () => items.map((x) => fit(ctx, x, { ...T, size, min: size, width: inner - 92, maxLines: 9, lead: 1.32 }));
    let blocks = layout();
    const rowH = (b: Block) => Math.max(66, b.h);
    let gap = 26;
    while (size > 26 && blocks.reduce((n, b) => n + rowH(b) + gap, 0) > room) {
      size -= 2;
      gap = Math.max(14, gap - 1);
      blocks = layout();
    }
    // Boşluk kalırsa maddeler alana dengeli yayılır
    const used = blocks.reduce((n, b) => n + rowH(b), 0);
    gap = Math.min(84, Math.max(gap, (room - used) / Math.max(1, blocks.length)));
    y += Math.min(40, Math.max(0, (room - used - gap * blocks.length) / 2));
    blocks.forEach((b, i) => {
      const p = at(0.45 + i * 0.35, 0.55);
      ctx.save();
      ctx.globalAlpha = ease(p);
      ctx.fillStyle = C.pink;
      ctx.beginPath();
      ctx.arc(M + 12 + 32, y + rowH(b) / 2, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = C.white;
      ctx.font = `700 32px ${a.heading}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(i + 1), M + 12 + 32, y + rowH(b) / 2 + 2);
      ctx.restore();
      drawBlock(ctx, b, M + 12 + 92, y + (rowH(b) - b.h) / 2, C.ink, "left", p);
      y += rowH(b) + gap;
    });
    footer(ctx, a, W - M - 12, cardBottom - 50, C.muted);
  } else if (s.layout === "soz") {
    ctx.fillStyle = C.powder;
    ctx.fillRect(0, 0, W, H);
    // Logodaki iki halkaya gönderme yapan sade kurumsal desen
    ctx.save();
    ctx.strokeStyle = "rgba(255,0,94,0.10)";
    ctx.lineWidth = 44;
    const cy = story ? H * 0.2 : H * 0.12;
    for (const cx of [W * 0.78, W * 1.02]) {
      ctx.beginPath();
      ctx.arc(cx, cy, 190, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    const title = fit(ctx, s.title, { ...H1, size: 104, maxLines: 6 });
    const text = fit(ctx, s.text, { ...T, size: 42, maxLines: 6 });
    const total = (s.eyebrow ? 98 : 0) + title.h + (text.h ? 36 + text.h : 0);
    let y = Math.max(top, (top + bottom - 90 - total) / 2);
    if (s.eyebrow) {
      pill(ctx, a, s.eyebrow, M, y, at(0.1), { bg: C.white, fg: C.plum });
      y += 98;
    }
    drawBlock(ctx, title, M, y, C.plum, "left", at(0.2, 0.9));
    drawBlock(ctx, text, M, y + title.h + 36, C.ink, "left", at(0.8, 0.8));
    logo(ctx, a.logo, M, bottom - 52, 56);
    footer(ctx, a, W - M, bottom - 22, C.plum);
  } else {
    ctx.fillStyle = C.plum;
    ctx.fillRect(0, 0, W, H);
    const title = fit(ctx, s.title, { ...H1, size: 76, maxLines: 4 });
    const text = fit(ctx, s.text, { ...T, size: 38, maxLines: 5 });
    const total = 118 + 72 + title.h + (text.h ? 28 + text.h : 0) + 64 + 104;
    let y = (H - total) / 2 - (story ? 60 : 0);
    ctx.save();
    ctx.globalAlpha = ease(at(0, 0.6));
    logo(ctx, a.logoWhite, W / 2, y, 118, "center");
    ctx.restore();
    y += 118 + 72;
    drawBlock(ctx, title, W / 2, y, C.white, "center", at(0.3, 0.8));
    y += title.h + 28;
    drawBlock(ctx, text, W / 2, y, C.powder, "center", at(0.7, 0.8));
    y += (text.h ? text.h : -28) + 64;
    ctx.save();
    ctx.globalAlpha = ease(at(1, 0.6));
    ctx.font = `700 46px ${a.heading}`;
    const bw = ctx.measureText(BRAND.domain).width + 120;
    ctx.fillStyle = C.pink;
    round(ctx, (W - bw) / 2, y, bw, 104, 52);
    ctx.fill();
    ctx.fillStyle = C.white;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(BRAND.domain, W / 2, y + 55);
    ctx.restore();
  }
  ctx.restore();
}

function footer(ctx: Ctx, a: StudioAssets, x: number, y: number, color: string) {
  ctx.save();
  ctx.font = `600 30px ${a.body}`;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(BRAND.domain, x, y);
  ctx.restore();
}

/** Videonun verilen saniyesindeki kareyi çizer; slaytlar arasında yumuşak geçiş yapar. */
export function drawVideoFrame(ctx: Ctx, spec: StudioSpec, a: StudioAssets, time: number) {
  let start = 0;
  for (let i = 0; i < spec.slides.length; i++) {
    const len = slideSeconds(spec.slides[i]);
    if (time < start + len || i === spec.slides.length - 1) {
      const t = time - start;
      if (i > 0 && t < FADE) {
        drawSlide(ctx, spec, i - 1, a, slideSeconds(spec.slides[i - 1]) + t);
        ctx.save();
        ctx.globalAlpha = 1;
        // Yeni slayt ayrı tuvalde çizilip saydamlıkla bindirilir (iç saydamlıklar bozulmaz)
        const layer = scratch(ctx.canvas.width, ctx.canvas.height);
        drawSlide(layer.ctx, spec, i, a, t);
        ctx.globalAlpha = ease(t / FADE);
        ctx.drawImage(layer.canvas, 0, 0);
        ctx.restore();
      } else drawSlide(ctx, spec, i, a, t);
      return;
    }
    start += len;
  }
}
let layerCache: { canvas: HTMLCanvasElement; ctx: Ctx } | null = null;
function scratch(w: number, h: number) {
  if (!layerCache) {
    const canvas = document.createElement("canvas");
    layerCache = { canvas, ctx: canvas.getContext("2d")! };
  }
  if (layerCache.canvas.width !== w || layerCache.canvas.height !== h) {
    layerCache.canvas.width = w;
    layerCache.canvas.height = h;
  }
  return layerCache;
}

async function loadImage(src: string): Promise<HTMLImageElement> {
  const img = new Image();
  img.src = src;
  await img.decode();
  return img;
}

const imageCache = new Map<string, Promise<HTMLImageElement>>();
const cached = (src: string) => {
  let p = imageCache.get(src);
  if (!p) {
    p = loadImage(src);
    p.catch(() => imageCache.delete(src));
    imageCache.set(src, p);
  }
  return p;
};

export async function loadStudioAssets(spec: StudioSpec): Promise<StudioAssets> {
  const css = getComputedStyle(document.documentElement);
  const heading = css.getPropertyValue("--font-poppins").trim() || "Poppins, sans-serif";
  const body = css.getPropertyValue("--font-inter").trim() || "Inter, sans-serif";
  // Yedek yazı tipi (Arial) bazı cihazlarda yoktur; tek bir yazı tipi hatası çizimi durdurmaz
  const tr = "ABCçğıöşüÇĞİÖŞÜâ0123";
  const [logoImg, logoWhite] = await Promise.all([
    cached("/og/logo-primary.png"),
    cached("/og/logo-white.png"),
    ...[`700 60px ${heading}`, `500 40px ${body}`, `600 30px ${body}`].map((f) => document.fonts.load(f, tr).catch(() => null)),
  ]);
  const photos: StudioAssets["photos"] = new Map();
  await Promise.all(
    Array.from(new Set(spec.slides.map((s) => s.photo).filter((p): p is string => !!p))).map(async (p) => {
      const img = await cached(photoSrc(p)).catch(() => null);
      if (img) photos.set(p, img);
    }),
  );
  return { photos, logo: logoImg as HTMLImageElement, logoWhite: logoWhite as HTMLImageElement, heading, body };
}

export function studioCanvas(size: StudioSize) {
  const canvas = document.createElement("canvas");
  canvas.width = STUDIO_SIZES[size].w;
  canvas.height = STUDIO_SIZES[size].h;
  return { canvas, ctx: canvas.getContext("2d", { alpha: false })! };
}
const toJpeg = (canvas: HTMLCanvasElement) =>
  new Promise<Blob>((res, rej) => canvas.toBlob((b) => (b ? res(b) : rej(new Error("Görsel oluşturulamadı."))), "image/jpeg", 0.9));

export async function renderSlides(spec: StudioSpec): Promise<Blob[]> {
  const assets = await loadStudioAssets(spec);
  const { canvas, ctx } = studioCanvas(spec.size);
  const out: Blob[] = [];
  for (let i = 0; i < spec.slides.length; i++) {
    drawSlide(ctx, spec, i, assets);
    out.push(await toJpeg(canvas));
  }
  return out;
}
