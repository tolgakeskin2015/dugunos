import { decorateRoundExtra, decorateSmallExtra } from "./card-decor";
import { CARD_FONTS, CARD_W, decorate, fitSize, readable, wrapText, type Area, type CardDesign, type CardLayout, type CardOp, type Colors, type FontKey, type TemplateKey } from "./invitation-card";

/**
 * Davetiyeyle aynı tasarımda (şablon, renk, yazı tipi) basılı ürünler: nikâh şekeri etiketi, masa kartı,
 * isimlik, menü kartı ve karşılama panosu. Her ürün tek kart olarak çizilir; PDF'te baskı sayfasına dizilir.
 */

export const PRODUCTS = {
  etiket: { label: "Nikâh şekeri etiketi", icon: "Gift", h: 1000, round: true, hint: "Yuvarlak etiket; A4 sayfaya dizilir, kesim çizgisi çemberdir." },
  masa: { label: "Masa kartı", icon: "LayoutGrid", h: 700, round: false, hint: "Her masa için bir kart, 14,8 × 10,5 cm (A6); A4'e 4 adet." },
  isimlik: { label: "İsimlik", icon: "UserRound", h: 560, round: false, hint: "Misafir başına bir kart, 9 × 5 cm; A4'e 10 adet." },
  menu: { label: "Menü kartı", icon: "ScrollText", h: 2100, round: false, hint: "10 × 21 cm; A4'e yan yana 2 adet." },
  pano: { label: "Karşılama panosu", icon: "Image", h: 1400, round: false, hint: "50 × 70 cm afiş; matbaada bastırın." },
} as const;
export type ProductKey = keyof typeof PRODUCTS;

/** Baskı yerleşimi (mm). Sayfa A4 dikey (210 × 297) veya ürünün kendi ölçüsü. */
export const SHEETS: Record<ProductKey, { page: { w: number; h: number }; item: { w: number; h: number }; cols: number; rows: number }> = {
  etiket: { page: { w: 210, h: 297 }, item: { w: 50, h: 50 }, cols: 3, rows: 5 },
  masa: { page: { w: 210, h: 297 }, item: { w: 148, h: 105 }, cols: 1, rows: 2 },
  isimlik: { page: { w: 210, h: 297 }, item: { w: 90, h: 50 }, cols: 2, rows: 5 },
  menu: { page: { w: 210, h: 297 }, item: { w: 100, h: 210 }, cols: 2, rows: 1 },
  pano: { page: { w: 500, h: 700 }, item: { w: 500, h: 700 }, cols: 1, rows: 1 },
};

/** Etiket çapı seçilebilir (mm) */
export const STICKER_SIZES = [40, 50, 60] as const;

export function sheetFor(product: ProductKey, stickerMm: number = 50) {
  const base = SHEETS[product];
  if (product !== "etiket") return base;
  const d = STICKER_SIZES.includes(stickerMm as 40 | 50 | 60) ? stickerMm : 50;
  const gap = 6;
  return { ...base, item: { w: d, h: d }, cols: Math.floor((210 - 20 + gap) / (d + gap)), rows: Math.floor((297 - 20 + gap) / (d + gap)) };
}

/** Bir sayfadaki kartların konumları (mm, sol üstten). Kartlar sayfada ortalanır, aralarında boşluk bırakılır. */
export function sheetPositions(sheet: ReturnType<typeof sheetFor>) {
  const { page, item, cols, rows } = sheet;
  if (cols * rows === 1) return [{ x: (page.w - item.w) / 2, y: (page.h - item.h) / 2 }];
  const gapX = cols > 1 ? Math.min(6, (page.w - 20 - cols * item.w) / (cols - 1)) : 0;
  const gapY = rows > 1 ? Math.min(6, (page.h - 20 - rows * item.h) / (rows - 1)) : 0;
  const totalW = cols * item.w + (cols - 1) * gapX;
  const totalH = rows * item.h + (rows - 1) * gapY;
  const x0 = (page.w - totalW) / 2;
  const y0 = (page.h - totalH) / 2;
  const out: { x: number; y: number }[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push({ x: x0 + c * (item.w + gapX), y: y0 + r * (item.h + gapY) });
  return out;
}

export type ProductInput = {
  /** Etiket ve panoda üst satır (ör. "Teşekkürler", "Hoş geldiniz") */
  top: string;
  /** Etiket ve panoda alt satır */
  line: string;
  /** Kısa tarih (ör. 12.06.2027) */
  date: string;
  /** Masa adları (her satır bir masa) */
  tables: string;
  /** İsimlik: misafir adları (her satır: "Ad Soyad | Masa 5" ya da yalnızca ad) */
  names: string;
  /** Menü: her satır bir yemek; boş satır bölüm ayırır, "#" ile başlayan satır bölüm başlığıdır */
  menu: string;
};

export function defaultProductInput(weddingDate: string | null | undefined): ProductInput {
  const date = weddingDate ? weddingDate.split("-").reverse().join(".") : "";
  return {
    top: "Teşekkürler",
    line: "Mutluluğumuza ortak olduğunuz için",
    date,
    tables: "",
    names: "",
    menu: "",
  };
}

export const PRODUCT_DEFAULT_TOP: Partial<Record<ProductKey, { top: string; line: string }>> = {
  etiket: { top: "Teşekkürler", line: "Mutluluğumuza ortak olduğunuz için" },
  pano: { top: "Hoş geldiniz", line: "Bu mutlu günümüzde yanımızda olduğunuz için teşekkür ederiz" },
};

const upper = (s: string) => s.toLocaleUpperCase("tr-TR");

/** Küçük ve yatay kartlar için sade süsleme (şablona göre) */
function decorateSmall(t: TemplateKey, c: Colors, H: number): { ops: CardOp[]; area: Area } {
  const W = CARD_W;
  const ops: CardOp[] = [];
  const k = H / 700;
  switch (t) {
    case "zarif":
      ops.push({ k: "rect", x: 26, y: 26, w: W - 52, h: H - 52, stroke: c.accent, sw: 3 }, { k: "rect", x: 40, y: 40, w: W - 80, h: H - 80, stroke: c.accent, sw: 1.2 });
      break;
    case "botanik": {
      const leaf = "M0 0 C14 -16 40 -16 56 0 C40 16 14 16 0 0 Z";
      for (let i = 0; i < 5; i++) {
        ops.push({ k: "path", d: leaf, fill: c.accent, o: i % 2 ? 0.55 : 0.85, m: rotM(-35 + i * 14, 60 + i * 34 * k, 70 * k + (i % 2) * 18 * k, 0.8 * k + 0.3) });
        ops.push({ k: "path", d: leaf, fill: c.accent, o: i % 2 ? 0.55 : 0.85, m: rotM(215 - i * 14, W - 60 - i * 34 * k, H - 70 * k - (i % 2) * 18 * k, 0.8 * k + 0.3) });
      }
      ops.push({ k: "rect", x: 30, y: 30, w: W - 60, h: H - 60, r: 18, stroke: c.accent, sw: 1.2, o: 0.6 });
      break;
    }
    case "kemer":
      ops.push({ k: "rect", x: 40, y: 40, w: W - 80, h: H - 80, r: Math.min(160, H / 3), fill: "#FFFFFF", o: 0.72 }, { k: "rect", x: 40, y: 40, w: W - 80, h: H - 80, r: Math.min(160, H / 3), stroke: c.accent, sw: 3 });
      break;
    case "modern":
      ops.push({ k: "rect", x: 70, y: 60, w: W - 140, h: 2, fill: c.ink }, { k: "rect", x: 70, y: H - 62, w: W - 140, h: 2, fill: c.ink });
      break;
    case "gece": {
      let seed = 11;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
      for (let i = 0; i < 40; i++) {
        const x = 50 + rnd() * (W - 100);
        const y = 50 + rnd() * (H - 100);
        if (x > 150 && x < W - 150 && y > 110 && y < H - 110) continue;
        ops.push({ k: "circle", cx: x, cy: y, r: 1.5 + rnd() * 2.5, fill: c.accent, o: 0.4 + rnd() * 0.5 });
      }
      ops.push({ k: "rect", x: 30, y: 30, w: W - 60, h: H - 60, r: 8, stroke: c.accent, sw: 2, o: 0.6 });
      break;
    }
    case "bohem":
      [150, 110, 70].forEach((r, i) => ops.push({ k: "path", d: `M${W - r - 40} ${H} A${r} ${r} 0 0 1 ${W + r - 40} ${H}`, stroke: c.accent, sw: 22, o: 0.3 + i * 0.25 }));
      ops.push({ k: "circle", cx: 110, cy: 100, r: 30, fill: c.accent, o: 0.85 });
      break;
    default:
      ops.push(...decorateSmallExtra(t, c, H));
  }
  return { ops, area: { top: 80, bottom: H - 80, width: 760 } };
}

function decorateRound(t: TemplateKey, c: Colors): { ops: CardOp[]; area: Area } {
  const ops: CardOp[] = [{ k: "circle", cx: 500, cy: 500, r: 492, stroke: c.accent, sw: 6 }, { k: "circle", cx: 500, cy: 500, r: 455, stroke: c.accent, sw: 1.5, o: 0.7 }];
  if (t === "botanik") {
    const leaf = "M0 0 C14 -16 40 -16 56 0 C40 16 14 16 0 0 Z";
    for (let i = 0; i < 6; i++) ops.push({ k: "path", d: leaf, fill: c.accent, o: i % 2 ? 0.55 : 0.85, m: rotM(i < 3 ? -20 - i * 25 : 200 + (i - 3) * 25, i < 3 ? 380 - i * 40 : 620 + (i - 3) * 40, 160 + (i % 3) * 30, 1) });
  } else if (t === "gece") {
    ops.push({ k: "path", d: "M520 110 A50 50 0 1 0 520 196 A40 40 0 1 1 520 110 Z", fill: c.accent });
  } else if (t === "bohem") {
    ops.push({ k: "circle", cx: 500, cy: 150, r: 34, fill: c.accent, o: 0.85 });
  } else if (t === "zarif" || t === "kemer") {
    ops.push({ k: "circle", cx: 500, cy: 140, r: 9, fill: c.accent });
  } else if (t !== "modern") ops.push(...decorateRoundExtra(t, c));
  return { ops, area: { top: 230, bottom: 820, width: 660 } };
}

function rotM(deg: number, x: number, y: number, s = 1): [number, number, number, number, number, number] {
  const r = (deg * Math.PI) / 180;
  return [Math.cos(r) * s, Math.sin(r) * s, -Math.sin(r) * s, Math.cos(r) * s, x, y];
}

type Item = { text: string; font: FontKey; size: number; fill: string; gapAfter?: number; weight?: number; italic?: boolean; ls?: number; o?: number; single?: boolean; min?: number };

/** Öğeleri alana dikey ortalar; sığmazsa orantılı küçültür. */
function stack(items: Item[], area: Area): CardOp[] {
  const run = (s: number) => {
    const blocks: { lines: string[]; it: Item; size: number; lh: number; gap: number }[] = [];
    for (const it of items) {
      if (!it.text) continue;
      const ls = (it.ls ?? 0) * s;
      let size = it.size * s;
      let lines: string[];
      if (it.single) {
        size = fitSize(it.text, it.font, size, area.width, (it.min ?? 24) * s, ls);
        lines = [it.text];
      } else lines = wrapText(it.text, it.font, size, area.width, ls);
      const lh = size * (CARD_FONTS[it.font].kind === "script" ? 1.1 : 1.35);
      blocks.push({ lines, it, size, lh, gap: (it.gapAfter ?? 0) * s });
    }
    const total = blocks.reduce((a, b) => a + b.lines.length * b.lh + b.gap, 0);
    return { blocks, total };
  };
  const avail = area.bottom - area.top;
  let s = 1;
  let r = run(s);
  for (let i = 0; i < 8 && r.total > avail; i++) {
    s *= Math.max(0.5, avail / r.total) * 0.98;
    r = run(s);
  }
  let y = area.top + Math.max(0, (avail - r.total) / 2);
  const ops: CardOp[] = [];
  for (const b of r.blocks) {
    b.lines.forEach((l, i) => ops.push({ k: "text", x: CARD_W / 2, y: y + i * b.lh + b.size * 0.85, text: l, font: b.it.font, size: b.size, fill: b.it.fill, weight: b.it.weight, italic: b.it.italic, ls: b.it.ls ? b.it.ls * s : undefined, o: b.it.o, anchor: "middle" }));
    y += b.lines.length * b.lh + b.gap;
  }
  return ops;
}

/** Menü metnini bölümlere ayırır: "#Başlık" satırları başlık, boş satır bölüm ayracı. */
export function parseMenu(text: string): { title: string | null; items: string[] }[] {
  const out: { title: string | null; items: string[] }[] = [];
  let cur: { title: string | null; items: string[] } | null = null;
  for (const raw of text.split(/\r?\n/).slice(0, 60)) {
    const l = raw.trim().slice(0, 80);
    if (!l) {
      cur = null;
      continue;
    }
    if (l.startsWith("#")) {
      cur = { title: l.replace(/^#+\s*/, ""), items: [] };
      out.push(cur);
      continue;
    }
    if (!cur) {
      cur = { title: null, items: [] };
      out.push(cur);
    }
    cur.items.push(l);
  }
  return out.filter((g) => g.title || g.items.length);
}

/** "Ayşe Yılmaz | Masa 5" → { name, table } */
export function parseNameLines(text: string, max = 400): { name: string; table: string | null }[] {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, max)
    .map((l) => {
      const [name, table] = l.split("|").map((x) => x.trim());
      return { name: name.slice(0, 60), table: table ? table.slice(0, 30) : null };
    })
    .filter((x) => x.name);
}

export const parseTables = (text: string) =>
  text
    .split(/\r?\n/)
    .map((l) => l.trim().slice(0, 40))
    .filter(Boolean)
    .slice(0, 150);

/**
 * Ürün kartını çizer. variant: masa kartında masa adı, isimlikte misafir satırı.
 */
export function productLayout(product: ProductKey, d: CardDesign, input: ProductInput, variant?: { table?: string; guest?: { name: string; table: string | null } }): CardLayout {
  const c = d.colors;
  const accent = readable(c.accent, c.bg);
  const H = PRODUCTS[product].h;
  const nameKind = CARD_FONTS[d.nameFont].kind;
  const caps = (s: string) => (nameKind === "caps" ? upper(s) : s);
  const bodyCaps = (s: string) => (CARD_FONTS[d.bodyFont].kind === "caps" ? upper(s) : s);
  const couple = [d.name1, d.name2].filter(Boolean).join("\u2002&\u2002");
  const deco = product === "etiket" ? decorateRound(d.template, c) : product === "pano" || product === "menu" ? decorate(d.template, c, H) : decorateSmall(d.template, c, H);
  let items: Item[] = [];

  switch (product) {
    case "etiket":
      items = [
        { text: upper(input.top), font: d.bodyFont, size: 46, fill: accent, ls: 6, weight: 600, gapAfter: 20, single: true },
        { text: caps(couple), font: d.nameFont, size: nameKind === "script" ? 130 : 84, fill: c.ink, gapAfter: 22, single: true, min: 40 },
        { text: bodyCaps(input.line), font: d.bodyFont, size: 40, fill: c.ink, o: 0.85, gapAfter: 16 },
        { text: input.date, font: d.bodyFont, size: 44, fill: accent, weight: 600 },
      ];
      break;
    case "masa":
      items = [
        { text: upper("Masa"), font: d.bodyFont, size: 34, fill: accent, ls: 8, weight: 600, gapAfter: 6 },
        { text: caps(variant?.table ?? "1"), font: d.nameFont, size: nameKind === "script" ? 200 : 150, fill: c.ink, gapAfter: 24, single: true, min: 50 },
        { text: caps(couple), font: d.nameFont, size: nameKind === "script" ? 60 : 38, fill: c.ink, o: 0.85, single: true, gapAfter: 4 },
        { text: input.date, font: d.bodyFont, size: 28, fill: accent },
      ];
      break;
    case "isimlik":
      items = [
        { text: caps(variant?.guest?.name ?? "Misafir Adı"), font: d.nameFont, size: nameKind === "script" ? 130 : 84, fill: c.ink, gapAfter: 14, single: true, min: 36 },
        { text: variant?.guest?.table ? bodyCaps(variant.guest.table) : "", font: d.bodyFont, size: 40, fill: accent, weight: 600, ls: 3 },
      ];
      break;
    case "menu": {
      const groups = parseMenu(input.menu);
      items = [
        { text: upper("Menü"), font: d.bodyFont, size: 54, fill: accent, ls: 12, weight: 600, gapAfter: 18 },
        { text: caps(couple), font: d.nameFont, size: nameKind === "script" ? 120 : 70, fill: c.ink, gapAfter: 12, single: true },
        { text: input.date, font: d.bodyFont, size: 36, fill: c.ink, o: 0.8, gapAfter: 90 },
      ];
      groups.forEach((g, gi) => {
        if (g.title) items.push({ text: upper(g.title), font: d.bodyFont, size: 40, fill: accent, weight: 600, ls: 4, gapAfter: 14 });
        g.items.forEach((it, i) => items.push({ text: bodyCaps(it), font: d.bodyFont, size: 46, fill: c.ink, gapAfter: i === g.items.length - 1 ? (gi === groups.length - 1 ? 0 : 70) : 14 }));
      });
      if (!groups.length) items.push({ text: "Menünüzü yazın", font: d.bodyFont, size: 34, fill: c.ink, o: 0.5, italic: true });
      break;
    }
    case "pano":
      items = [
        { text: upper(input.top), font: d.bodyFont, size: 44, fill: accent, ls: 10, weight: 600, gapAfter: 50 },
        { text: caps(d.name1), font: d.nameFont, size: nameKind === "script" ? 170 : 110, fill: c.ink, single: true, min: 50 },
        { text: d.name2 ? "&" : "", font: nameKind === "script" ? d.nameFont : "cormorant", size: 90, fill: accent, italic: nameKind !== "script" },
        { text: caps(d.name2), font: d.nameFont, size: nameKind === "script" ? 170 : 110, fill: c.ink, single: true, min: 50, gapAfter: 50 },
        { text: bodyCaps(input.line), font: d.bodyFont, size: 38, fill: c.ink, o: 0.85, gapAfter: 34 },
        { text: input.date, font: d.bodyFont, size: 46, fill: accent, weight: 600 },
      ];
      break;
  }
  return { w: CARD_W, h: H, bg: c.bg, ops: [...deco.ops, ...stack(items, deco.area)], clip: PRODUCTS[product].round ? "circle" : undefined };
}

/** Ürünün PDF'e girecek kart listesi (masa ve isimlikte satır başına bir kart, diğerlerinde tek kart sayfayı doldurur). */
export function productCards(product: ProductKey, d: CardDesign, input: ProductInput): CardLayout[] {
  if (product === "masa") {
    const t = parseTables(input.tables);
    return (t.length ? t : ["1"]).map((table) => productLayout("masa", d, input, { table }));
  }
  if (product === "isimlik") {
    const n = parseNameLines(input.names);
    return n.map((guest) => productLayout("isimlik", d, input, { guest }));
  }
  return [productLayout(product, d, input)];
}
