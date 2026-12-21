import { ID, anemone, artPt, at, blossom, branch, butterfly, cornerBouquet, disc, girih, isDark, istanbul, lace, leafPath, lights, mandala, mix, mul, pampas, rng, rose, rosette, spray, tulip, wash, wreath, type Matrix, type Palette } from "./card-art";
import type { Area, CardOp, Colors, TemplateKey } from "./invitation-card";

/**
 * Davetiye şablonlarının süslemeleri. Kart 1000 birim genişliğindedir, yükseklik ürüne göre değişir (davetiye 1400, menü 2100).
 * Fotoğraflı şablonlar fotoğraf yoksa (basılı ürünler) sade bir çerçeveye döner.
 */
export type PhotoSrc = { src: string; w: number; h: number; fx?: number; fy?: number };
export type DecorCtx = { names?: [string, string]; photo?: PhotoSrc | null; /** fotoğraf alanı boş da olsa göster (tasarım ekranı) */ photoSlot?: boolean };
type Decor = { ops: CardOp[]; area: Area };

const W = 1000;
const LEAF: Partial<Record<TemplateKey, [string, string]>> = {
  gul: ["#8DA08A", "#B4C2AC"],
  bordo: ["#5C6B4F", "#7E8C6A"],
  okaliptus: ["#7E9C8C", "#A9C0B1"],
  suluboya: ["#8AA0A6", "#B3C4C6"],
  lavanta: ["#8C9F82", "#B2BFA5"],
  zeytin: ["#7C8B5A", "#A5B081"],
  cicekli_gece: ["#5F7F78", "#88A69B"],
  monogram: ["#8A9B84", "#B3BFA9"],
  foto_celenk: ["#7E9C8C", "#A9C0B1"],
  foto_kemer: ["#8DA08A", "#B4C2AC"],
  kelebek: ["#93A78E", "#BCCAB4"],
};
export const paletteOf = (t: TemplateKey, c: Colors): Palette => {
  const [leaf, leaf2] = LEAF[t] ?? [mix(c.accent, "#5E7A5E", 0.65), mix(c.accent, "#A5B8A0", 0.65)];
  return { petal: c.accent, leaf, leaf2, center: "#3A2733", bg: c.bg };
};

/** Dört köşe için aynalama matrisleri: sol üst, sağ üst, sol alt, sağ alt */
const corners = (H: number): Matrix[] => [
  [1, 0, 0, 1, 0, 0],
  [-1, 0, 0, 1, W, 0],
  [1, 0, 0, -1, 0, H],
  [-1, 0, 0, -1, W, H],
];

/** Fotoğrafı verilen kutuyu dolduracak biçimde yerleştirir (odak noktası korunur) ve şekle göre keser. */
function photoOp(p: PhotoSrc | null | undefined, box: { x: number; y: number; w: number; h: number }, clip: string, c: Colors, m?: Matrix): CardOp[] {
  if (!p) {
    const [cx, cy] = artPt(m ?? [1, 0, 0, 1, 0, 0], box.x + box.w / 2, box.y + box.h / 2);
    const tone = mix(c.bg, isDark(c.bg) ? "#FFFFFF" : c.accent, 0.2);
    return [
      { k: "path", d: clip, fill: tone, m },
      { k: "text", x: cx, y: cy, text: "Fotoğrafınızı ekleyin", font: "montserrat", size: 30, fill: mix(tone, isDark(tone) ? "#FFFFFF" : "#241B2B", 0.65), anchor: "middle" },
    ];
  }
  const s = Math.max(box.w / p.w, box.h / p.h);
  const w = p.w * s;
  const h = p.h * s;
  return [{ k: "image", src: p.src, x: box.x - (w - box.w) * (p.fx ?? 0.5), y: box.y - (h - box.h) * (p.fy ?? 0.4), w, h, clip, m }];
}

const rectPath = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const circlePath = (cx: number, cy: number, r: number) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const archPath = (x: number, top: number, w: number, bottom: number) => `M${x} ${bottom}V${top + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${top + w / 2}V${bottom}Z`;

const frame = (c: Colors, H: number, inset = 44): CardOp[] => [
  { k: "rect", x: inset, y: inset, w: W - inset * 2, h: H - inset * 2, stroke: c.accent, sw: 3, foil: true },
  { k: "rect", x: inset + 16, y: inset + 16, w: W - inset * 2 - 32, h: H - inset * 2 - 32, stroke: c.accent, sw: 1.2, o: 0.8 },
];

export function decorateExtra(t: TemplateKey, c: Colors, H: number, ctx: DecorCtx): Decor {
  const ops: CardOp[] = [];
  const p = paletteOf(t, c);
  const M = corners(H);
  switch (t) {
    case "gul": {
      ops.push({ k: "rect", x: 52, y: 52, w: W - 104, h: H - 104, stroke: mix(c.accent, "#B08D57", 0.6), sw: 2, foil: true });
      ops.push(...cornerBouquet(M[0], p, { full: true }), ...cornerBouquet(M[3], p, { full: true }));
      return { ops, area: { top: 330, bottom: H - 330, width: 700 } };
    }
    case "bordo": {
      ops.push(...cornerBouquet(M[1], p, { full: true }), ...cornerBouquet(M[2], p, { full: true }));
      ops.push({ k: "rect", x: 40, y: 40, w: W - 80, h: H - 80, stroke: "#C9A25E", sw: 2, foil: true, o: 0.9 });
      return { ops, area: { top: 330, bottom: H - 330, width: 700 } };
    }
    case "okaliptus": {
      for (const [m, seed] of [[M[0], 1], [M[1], 4]] as const) {
        ops.push(...branch(mul(m, at(-20, 30, 100)), 470, p, "okaliptus", -0.1, seed), ...branch(mul(m, at(20, -20, 128)), 400, p, "okaliptus", 0.12, seed + 1), ...branch(mul(m, at(-10, 60, 160)), 430, p, "egrelti", 0.12, seed + 2), ...branch(mul(m, at(0, 0, 146)), 330, p, "tomurcuk", -0.12, seed + 3));
      }
      for (const [m, seed] of [[M[2], 7], [M[3], 9]] as const) ops.push(...branch(mul(m, at(-20, 20, 108)), 400, p, "okaliptus", -0.12, seed), ...branch(mul(m, at(-10, 30, 146)), 300, p, "okaliptus", 0.12, seed + 1));
      return { ops, area: { top: 330, bottom: H - 240, width: 720 } };
    }
    case "suluboya": {
      ops.push(...wash(500, 90, 620, 210, c.accent, 3, 0.055), ...wash(180, 130, 330, 190, mix(c.accent, "#E9B7C6", 0.6), 5, 0.06), ...wash(820, H - 100, 380, 200, mix(c.accent, "#E9B7C6", 0.6), 8, 0.06), ...wash(420, H - 60, 560, 170, c.accent, 11, 0.055));
      ops.push(...spray(at(500, 170), p, { flower: "anemon", leaf: "yaprak", w: 330 }));
      ops.push(...spray(at(500, H - 120, 180, 0.66), p, { flower: "anemon", leaf: "yaprak", w: 300 }));
      return { ops, area: { top: 330, bottom: H - 235, width: 740 } };
    }
    case "lavanta": {
      for (const m of [M[2], M[3]])
        for (let i = 0; i < 9; i++) ops.push(...branch(mul(m, at(18 + i * 46, -40, 180 - 2 - i * 2.2)), 430 - i * 30 + (i % 3) * 26, p, "lavanta", -0.06 - i * 0.012, i + 1));
      ops.push(...spray(at(500, 130, 0, 0.62), { ...p, petal: mix(c.accent, "#FFFFFF", 0.15) }, { leaf: "yaprak", w: 330 }));
      return { ops, area: { top: 240, bottom: H - 350, width: 720 } };
    }
    case "zeytin": {
      ops.push(...branch(at(500, 178, 80), 330, p, "zeytin", -0.18, 1), ...branch(at(500, 178, -80), 330, p, "zeytin", 0.18, 2));
      ops.push(...branch(at(500, H - 178, 100), 330, p, "zeytin", 0.18, 3), ...branch(at(500, H - 178, -100), 330, p, "zeytin", -0.18, 4));
      ops.push({ k: "rect", x: 56, y: 56, w: W - 112, h: H - 112, r: 10, stroke: c.accent, sw: 1.6, foil: true });
      return { ops, area: { top: 280, bottom: H - 280, width: 700 } };
    }
    case "cicekli_gece": {
      const rnd = rng(23);
      for (let i = 0; i < 46; i++) ops.push({ k: "circle", cx: 60 + rnd() * 880, cy: 60 + rnd() * (H - 120), r: 1 + rnd() * 2, fill: "#E8CF9A", o: 0.2 + rnd() * 0.35 });
      ops.push(...cornerBouquet(M[0], p, { flower: "anemon" }), ...cornerBouquet(M[1], p, { flower: "anemon" }));
      ops.push(...spray(at(500, H - 110, 180, 0.9), p, { leaf: "yaprak", w: 360 }));
      return { ops, area: { top: 360, bottom: H - 250, width: 720 } };
    }
    case "kelebek": {
      ops.push(...wash(140, 180, 330, 260, c.accent, 4, 0.05), ...wash(870, H - 200, 340, 270, c.accent, 9, 0.05));
      ops.push(...branch(at(-20, 330, 40), 460, p, "egrelti", 0.2, 1), ...branch(at(1020, H - 330, 220), 460, p, "egrelti", 0.2, 2));
      for (const [x, y, r, a] of [[170, 190, 74, -24], [300, 110, 44, 18], [96, 330, 34, -40], [830, H - 190, 74, 28], [700, H - 110, 44, -14], [910, H - 330, 34, 34], [830, 150, 28, 22], [170, H - 160, 28, -18]] as const) ops.push(...butterfly(at(x, y, a), r, c.accent));
      return { ops, area: { top: 270, bottom: H - 270, width: 680 } };
    }
    case "cini": {
      const red = "#C2412D";
      const teal = "#1F8A8C";
      const line = mix(c.accent, "#0A1530", 0.35);
      const b = 132;
      // Bordür zemini + içerik alanı
      ops.push({ k: "path", d: `${rectPath(26, 26, W - 52, H - 52)}M${b + 26} ${b + 26}v${H - 2 * b - 52}h${W - 2 * b - 52}v${-(H - 2 * b - 52)}Z`, fill: mix(c.accent, "#FFFFFF", 0.88) });
      ops.push({ k: "rect", x: 26, y: 26, w: W - 52, h: H - 52, stroke: c.accent, sw: 5 }, { k: "rect", x: b + 26, y: b + 26, w: W - 2 * b - 52, h: H - 2 * b - 52, stroke: c.accent, sw: 5 }, { k: "rect", x: b + 38, y: b + 38, w: W - 2 * b - 76, h: H - 2 * b - 76, stroke: red, sw: 1.6 });
      const mid = 26 + b / 2;
      const strip = (m: Matrix, len: number) => {
        const n = Math.max(2, Math.round(len / 128));
        const step = len / n;
        let vine = `M0 0`;
        for (let i = 0; i < n; i++) vine += `Q${step * (i + 0.25)} ${i % 2 ? 46 : -46} ${step * (i + 0.5)} 0T${step * (i + 1)} 0`;
        ops.push({ k: "path", d: vine, stroke: teal, sw: 4, m });
        for (let i = 0; i < n; i++) {
          const x = step * (i + 0.5);
          if (i % 2 === 0) ops.push(...rosette(mul(m, at(x, 0)), 40, c.accent, red, line, "#FFFFFF"));
          else ops.push(...tulip(mul(m, at(x, 48)), 98, red, teal, line));
        }
      };
      strip(at(mid + 60, mid, 0), W - 2 * mid - 120);
      strip(at(W - mid, mid + 60, 90), H - 2 * mid - 120);
      strip(at(W - mid - 60, H - mid, 180), W - 2 * mid - 120);
      strip(at(mid, H - mid - 60, 270), H - 2 * mid - 120);
      for (const [x, y] of [[mid, mid], [W - mid, mid], [mid, H - mid], [W - mid, H - mid]]) ops.push(...rosette(at(x, y, 22.5), 54, red, c.accent, line, "#FFFFFF"));
      return { ops, area: { top: 230, bottom: H - 230, width: 560 } };
    }
    case "selcuklu": {
      const s = 118;
      const cols = 8;
      const x0 = (W - cols * s) / 2;
      const rows = Math.round((H - 56) / s);
      const sy = (H - 56) / rows;
      const k = sy / s;
      const side = girih(0, 0, 1, rows, s);
      const top = girih(s, 0, cols - 2, 1, s);
      const m = (dx: number, dy: number): Matrix => [1, 0, 0, k, x0 + dx, 28 + dy];
      for (const [d, dx, dy] of [[side, 0, 0], [side, (cols - 1) * s, 0], [top, 0, 0], [top, 0, (rows - 1) * sy]] as const) ops.push({ k: "path", d, stroke: c.accent, sw: 3, m: m(dx, dy), foil: true });
      ops.push({ k: "rect", x: x0, y: 28, w: cols * s, h: H - 56, stroke: c.accent, sw: 4, foil: true }, { k: "rect", x: x0 + s, y: 28 + sy, w: (cols - 2) * s, h: H - 56 - 2 * sy, stroke: c.accent, sw: 4, foil: true });
      return { ops, area: { top: 215, bottom: H - 215, width: 590 } };
    }
    case "kina": {
      const big = mandala(at(500, -30), 380);
      const low = mandala(at(500, H + 60), 330);
      for (const g of [big, low]) ops.push({ k: "path", d: g.line, stroke: c.accent, sw: 2.2, foil: true }, { k: "path", d: g.fill, fill: c.accent, foil: true });
      for (const x of [-10, 1010]) {
        const g = mandala(at(x, H / 2 + 40), 150);
        ops.push({ k: "path", d: g.line, stroke: c.accent, sw: 1.6, foil: true, o: 0.75 }, { k: "path", d: g.fill, fill: c.accent, foil: true, o: 0.75 });
      }
      return { ops, area: { top: 395, bottom: H - 300, width: 650 } };
    }
    case "artdeco": {
      ops.push({ k: "rect", x: 36, y: 36, w: W - 72, h: H - 72, stroke: c.accent, sw: 5, foil: true });
      let fan = "";
      let arcs = "";
      for (const m of M) {
        const [ox, oy, sx, sy] = [m[4] ? W - 36 : 36, m[5] ? H - 36 : 36, m[0], m[3]];
        for (let i = 0; i <= 8; i++) {
          const a = (i * 90 * Math.PI) / 8 / 180;
          fan += `M${ox + sx * Math.cos(a) * 60} ${oy + sy * Math.sin(a) * 60}L${ox + sx * Math.cos(a) * 190} ${oy + sy * Math.sin(a) * 190}`;
        }
        for (const r of [60, 190, 206]) arcs += `M${ox + sx * r} ${oy}A${r} ${r} 0 0 ${sx * sy > 0 ? 1 : 0} ${ox} ${oy + sy * r}`;
      }
      ops.push({ k: "path", d: fan, stroke: c.accent, sw: 2.4, foil: true }, { k: "path", d: arcs, stroke: c.accent, sw: 4, foil: true });
      let lines = "";
      for (const [y, d] of [[36, 1], [H - 36, -1]] as const)
        for (let i = -5; i <= 5; i++) lines += `M${500 + i * 9} ${y}L${500 + i * 30} ${y + d * (150 - Math.abs(i) * 13)}`;
      ops.push({ k: "path", d: lines, stroke: c.accent, sw: 2.4, foil: true });
      ops.push({ k: "path", d: `M250 36V60H750V36M250 ${H - 36}V${H - 60}H750V${H - 36}M60 250V${H - 250}M${W - 60} 250V${H - 250}`, stroke: c.accent, sw: 2, foil: true });
      return { ops, area: { top: 265, bottom: H - 265, width: 700 } };
    }
    case "dantel": {
      const lc = mix(c.bg, "#FFFFFF", 0.85);
      for (const [y, d] of [[0, 1], [H, -1]] as const) {
        const l = lace(W, y, d, 13);
        ops.push({ k: "path", d: l.fill, fill: mix(c.bg, "#241B2B", 0.12), o: 0.35, m: [1, 0, 0, 1, 0, d * 7] }, { k: "path", d: l.fill, fill: lc }, { k: "path", d: l.holes, fill: c.bg }, { k: "path", d: l.line, stroke: lc, sw: 3 });
      }
      ops.push({ k: "path", d: `M330 210H470M530 210H670M330 ${H - 210}H470M530 ${H - 210}H670`, stroke: c.accent, sw: 2, foil: true });
      for (const y of [210, H - 210]) ops.push({ k: "path", d: [0, 45, 90, 135, 180, 225, 270, 315].map((a) => leafPath(at(500, y, a), 24, 9)).join(""), fill: c.accent, foil: true });
      return { ops, area: { top: 260, bottom: H - 260, width: 740 } };
    }
    case "monogram": {
      const r = 172;
      const cy = 292;
      ops.push(...wreath(500, cy, r, p, "yaprak", true));
      const [a = "", b = ""] = (ctx.names ?? ["", ""]).map((n) => n.trim().slice(0, 1).toLocaleUpperCase("tr-TR"));
      if (a) ops.push({ k: "text", x: b ? 440 : 500, y: cy + 38, text: a, font: "cormorant", size: 128, fill: c.ink, anchor: "middle" });
      if (b) ops.push({ k: "text", x: 560, y: cy + 38, text: b, font: "cormorant", size: 128, fill: c.ink, anchor: "middle" }, { k: "path", d: `M500 ${cy - 66}V${cy + 66}`, stroke: c.accent, sw: 2.4, foil: true });
      ops.push({ k: "rect", x: 40, y: 40, w: W - 80, h: H - 80, stroke: c.accent, sw: 2, foil: true });
      return { ops, area: { top: 545, bottom: H - 110, width: 740 } };
    }
    case "pampas": {
      const arch = archPath(130, 90, 740, H - 90);
      ops.push({ k: "path", d: arch, fill: "#FFFFFF", o: 0.6 }, { k: "path", d: arch, stroke: c.accent, sw: 2.6, foil: true });
      const g = mix(c.accent, "#E9D3B4", 0.72);
      const put = (m: Matrix) => {
        [[40, 6, 520, 0.1], [96, 16, 440, 0.16], [-6, -4, 470, -0.03], [140, 28, 340, 0.2]].forEach(([x, a, l, b], i) => ops.push(...pampas(mul(m, at(x, 20, a)), l, g, b, i + 1)));
        ops.push(...branch(mul(m, at(70, 20, 30)), 300, { ...p, leaf: "#B8A07E", leaf2: "#D3C1A3" }, "egrelti", 0.2, 5));
        ops.push(...rose(mul(m, at(74, -34, 10)), 74, p, 4), ...rose(mul(m, at(176, -10, 50)), 52, p, 7), ...blossom(mul(m, at(126, -96, 0)), 28, p), ...blossom(mul(m, at(16, -124, 0)), 24, p));
      };
      put(M[2].map((v, i) => (i === 3 ? 1 : v)) as Matrix);
      put(M[3].map((v, i) => (i === 3 ? 1 : v)) as Matrix);
      return { ops, area: { top: 215, bottom: H - 330, width: 580 } };
    }
    case "sahil": {
      const wave = (y: number, amp: number, col: string, o: number, ph: number) => {
        let d = `M-60 ${H + 10}L-60 ${y}`;
        for (let i = 0; i < 6; i++) d += `q${50} ${(i + ph) % 2 ? amp : -amp} 100 0t100 0`;
        ops.push({ k: "path", d: `${d}V${H + 10}Z`, fill: col, o });
      };
      ops.push({ k: "circle", cx: 500, cy: 190, r: 78, fill: mix(c.accent, "#F6C98B", 0.85), o: 0.75 });
      let rays = "";
      for (let i = 0; i < 24; i++) rays += `M${500 + Math.cos((i * Math.PI) / 12) * 98} ${190 + Math.sin((i * Math.PI) / 12) * 98}L${500 + Math.cos((i * Math.PI) / 12) * (i % 2 ? 116 : 130)} ${190 + Math.sin((i * Math.PI) / 12) * (i % 2 ? 116 : 130)}`;
      ops.push({ k: "path", d: rays, stroke: mix(c.accent, "#E9A95B", 0.8), sw: 2.4 });
      const gull = (x: number, y: number, q: number) => `M${x - q} ${y}q${q * 0.5} ${-q * 0.55} ${q} 0q${q * 0.5} ${-q * 0.55} ${q} 0`;
      ops.push({ k: "path", d: gull(250, 200, 30) + gull(320, 150, 20) + gull(740, 170, 26), stroke: c.ink, sw: 2.6, o: 0.6 });
      const sea = c.accent;
      wave(H - 215, 26, mix(sea, "#FFFFFF", 0.7), 0.9, 0);
      wave(H - 165, 24, mix(sea, "#FFFFFF", 0.45), 0.85, 1);
      wave(H - 112, 22, mix(sea, "#FFFFFF", 0.2), 0.85, 0);
      wave(H - 58, 18, sea, 0.9, 1);
      return { ops, area: { top: 350, bottom: H - 285, width: 740 } };
    }
    case "istanbul": {
      const g = istanbul(at(0, H - 92));
      ops.push({ k: "circle", cx: 868, cy: 142, r: 58, fill: mix(c.accent, "#FFFFFF", 0.35), o: 0.55 });
      ops.push({ k: "path", d: g.fill, fill: c.accent, o: 0.92 }, { k: "path", d: g.line, stroke: c.accent, sw: 2.4, o: 0.9 });
      ops.push({ k: "rect", x: 0, y: H - 92, w: W, h: 92, fill: mix(c.accent, c.bg, 0.55), o: 0.7 });
      let rip = "";
      const rnd = rng(31);
      for (let i = 0; i < 34; i++) rip += `M${rnd() * 960} ${H - 82 + rnd() * 74}h${20 + rnd() * 60}`;
      ops.push({ k: "path", d: rip, stroke: c.bg, sw: 2, o: 0.6 });
      return { ops, area: { top: 150, bottom: H - 390, width: 760 } };
    }
    case "isiklar": {
      ops.push(...lights(-20, 60, 520, 40, 90, 11, c.accent), ...lights(480, 40, 1020, 70, 100, 11, c.accent), ...lights(-20, 200, 1020, 180, 70, 17, c.accent));
      const pl = { ...p, petal: "#F3E3D0", leaf: "#8FA088", leaf2: "#B5C2AB" };
      ops.push(...spray(at(500, H - 120, 180, 1.05), pl, { leaf: "okaliptus", w: 380 }));
      return { ops, area: { top: 370, bottom: H - 270, width: 740 } };
    }
    case "sade": {
      ops.push({ k: "path", d: archPath(90, 80, 820, H - 80), stroke: c.accent, sw: 2, foil: true });
      ops.push(...branch(at(500, H - 118, 72), 150, { ...p, leaf: c.accent, leaf2: mix(c.accent, c.bg, 0.4) }, "yaprak", -0.15, 1), ...branch(at(500, H - 118, -72), 150, { ...p, leaf: c.accent, leaf2: mix(c.accent, c.bg, 0.4) }, "yaprak", 0.15, 2));
      return { ops, area: { top: 270, bottom: H - 210, width: 640 } };
    }
    // ───────── Fotoğraflı şablonlar ─────────
    case "foto_tam": {
      if (!ctx.photo && !ctx.photoSlot) return { ops: frame(c, H), area: { top: 170, bottom: H - 170, width: 720 } };
      ops.push(...photoOp(ctx.photo, { x: 0, y: 0, w: W, h: ctx.photo ? H : 760 }, rectPath(0, 0, W, H), c));
      ops.push({ k: "fade", x: 0, y: H * 0.3, w: W, h: H * 0.7, color: c.bg, stops: [[0, 0], [0.35, 0.55], [0.7, 0.88], [1, 0.96]] });
      ops.push({ k: "rect", x: 36, y: 36, w: W - 72, h: H - 72, stroke: c.accent, sw: 2, foil: true, o: 0.9 });
      return { ops, area: { top: H * 0.53, bottom: H - 80, width: 800, inline: true } };
    }
    case "foto_kemer": {
      if (!ctx.photo && !ctx.photoSlot) return { ops: frame(c, H), area: { top: 170, bottom: H - 170, width: 720 } };
      const box = { x: 250, y: 90, w: 500, h: 560 };
      ops.push(...photoOp(ctx.photo, box, archPath(box.x, box.y, box.w, box.y + box.h), c), { k: "path", d: archPath(box.x - 18, box.y - 18, box.w + 36, box.y + box.h + 18), stroke: c.accent, sw: 2.6, foil: true });
      for (const sx of [1, -1] as const) {
        const m: Matrix = [sx, 0, 0, 1, sx > 0 ? 240 : 760, 640];
        ops.push(...branch(mul(m, at(0, 0, -28)), 330, p, "okaliptus", 0.16, 1), ...branch(mul(m, at(0, 0, -72)), 220, p, "yaprak", 0.16, 2), ...branch(mul(m, at(0, 10, 104)), 220, p, "okaliptus", 0.1, 3), ...rose(mul(m, at(0, -6, 10)), 72, p, 2), ...rose(mul(m, at(-66, 34, 50)), 46, p, 5), ...rose(mul(m, at(74, 34, 30)), 44, p, 7), ...blossom(mul(m, at(-18, -92, 0)), 28, p), ...blossom(mul(m, at(-84, -34, 0)), 22, p));
      }
      return { ops, area: { top: 735, bottom: H - 80, width: 800, inline: true } };
    }
    case "foto_celenk": {
      if (!ctx.photo && !ctx.photoSlot) return { ops: frame(c, H), area: { top: 170, bottom: H - 170, width: 720 } };
      const cy = 375;
      ops.push(...photoOp(ctx.photo, { x: 270, y: cy - 230, w: 460, h: 460 }, circlePath(500, cy, 230), c), ...wreath(500, cy, 256, p, "okaliptus", true));
      return { ops, area: { top: 740, bottom: H - 90, width: 800, inline: true } };
    }
    case "foto_polaroid": {
      if (!ctx.photo && !ctx.photoSlot) return { ops: frame(c, H), area: { top: 170, bottom: H - 170, width: 720 } };
      const m = at(500, 372, -4);
      ops.push(...wash(500, 360, 620, 400, c.accent, 6, 0.04));
      ops.push(...branch(at(210, 610, -20), 480, p, "egrelti", -0.14, 1), ...branch(at(790, 610, 20), 480, p, "egrelti", 0.14, 2));
      ops.push({ k: "path", d: rectPath(-262, -282, 536, 588), fill: "#241B2B", o: 0.1, m }, { k: "path", d: rectPath(-270, -294, 540, 588), fill: "#FFFFFF", stroke: "#E8E1DA", sw: 1.5, m });
      ops.push(...photoOp(ctx.photo, { x: -242, y: -266, w: 484, h: 470 }, rectPath(-242, -266, 484, 470), c, m));
      ops.push({ k: "path", d: `M-74 -318h148l-8 48h-132Z`, fill: mix(c.accent, "#FFFFFF", 0.45), o: 0.75, m });
      ops.push(...rose(at(268, 650, 10), 56, p, 2), ...rose(at(738, 640, 40), 50, p, 5), ...blossom(at(330, 676, 0), 26, p), ...blossom(at(680, 672, 0), 24, p));
      return { ops, area: { top: 755, bottom: H - 80, width: 800, inline: true } };
    }
    case "foto_yirtik": {
      if (!ctx.photo && !ctx.photoSlot) return { ops: frame(c, H), area: { top: 170, bottom: H - 170, width: 720 } };
      const edge = (dy: number, seed: number) => {
        const rnd = rng(seed);
        let d = "";
        for (let x = W; x >= 0; x -= 20) d += `L${x} ${(690 + dy + Math.sin(x / 130) * 16 + (rnd() - 0.5) * 15).toFixed(1)}`;
        return d;
      };
      ops.push({ k: "path", d: `M0 0H${W}${edge(26, 77)}Z`, fill: mix(c.bg, "#FFFFFF", 0.75) }, { k: "path", d: `M0 640H${W}${edge(32, 77)}Z`, fill: "#241B2B", o: 0.07 });
      ops.push({ k: "path", d: `M0 0H${W}${edge(20, 77)}Z`, fill: mix(c.bg, "#FFFFFF", 0.8) });
      ops.push(...photoOp(ctx.photo, { x: 0, y: 0, w: W, h: 712 }, `M0 0H${W}${edge(0, 41)}Z`, c));
      return { ops, area: { top: 760, bottom: H - 80, width: 820, inline: true } };
    }
    case "foto_cerceve": {
      if (!ctx.photo && !ctx.photoSlot) return { ops: frame(c, H), area: { top: 170, bottom: H - 170, width: 720 } };
      ops.push(...photoOp(ctx.photo, { x: 90, y: 90, w: 820, h: 590 }, rectPath(90, 90, 820, 590), c));
      ops.push({ k: "rect", x: 68, y: 68, w: 864, h: 634, stroke: c.accent, sw: 2, foil: true });
      return { ops, area: { top: 750, bottom: H - 90, width: 800, inline: true } };
    }
    default:
      return { ops: frame(c, H), area: { top: 170, bottom: H - 170, width: 720 } };
  }
}

// ───────────── Küçük ürünler (masa kartı, isimlik, etiket) ─────────────

const FLORAL = new Set<TemplateKey>(["gul", "bordo", "suluboya", "cicekli_gece", "monogram", "pampas", "foto_kemer", "foto_celenk", "foto_polaroid", "isiklar"]);
const GREEN = new Set<TemplateKey>(["okaliptus", "zeytin", "lavanta", "kelebek", "sade"]);

/** Yatay küçük kartların süslemesi */
export function decorateSmallExtra(t: TemplateKey, c: Colors, H: number): CardOp[] {
  const p = paletteOf(t, c);
  const M = corners(H);
  const k = H / 700;
  const ops: CardOp[] = [];
  if (FLORAL.has(t)) {
    const s: Matrix = [0.62 * k, 0, 0, 0.62 * k, 0, 0];
    ops.push(...cornerBouquet(mul(M[0], s), p, { flower: t === "suluboya" || t === "cicekli_gece" ? "anemon" : "gul" }), ...cornerBouquet(mul(M[3], s), p, { flower: t === "suluboya" || t === "cicekli_gece" ? "anemon" : "gul" }));
  } else if (GREEN.has(t)) {
    const kind = t === "zeytin" ? "zeytin" : t === "lavanta" ? "lavanta" : t === "kelebek" ? "egrelti" : "okaliptus";
    for (const [m, i] of [[M[0], 1], [M[3], 4]] as const) ops.push(...branch(mul(m, at(-10, 20, 104)), 330 * k + 40, p, kind, -0.1, i), ...branch(mul(m, at(10, -10, 146)), 300 * k + 30, p, kind, 0.12, i + 1));
    if (t === "kelebek") ops.push(...butterfly(at(W - 130, 110 * k, 24), 46 * k + 8, c.accent), ...butterfly(at(120, H - 100 * k, -20), 40 * k + 8, c.accent));
  } else if (t === "cini") {
    ops.push({ k: "rect", x: 26, y: 26, w: W - 52, h: H - 52, stroke: c.accent, sw: 5 }, { k: "rect", x: 42, y: 42, w: W - 84, h: H - 84, stroke: "#C2412D", sw: 1.6 });
    for (const [x, y] of [[74, 74], [W - 74, 74], [74, H - 74], [W - 74, H - 74]]) ops.push(...rosette(at(x, y, 22.5), 52, "#C2412D", c.accent, mix(c.accent, "#0A1530", 0.35), "#FFFFFF"));
  } else if (t === "kina") {
    for (const m of M) {
      const g = mandala(at(m[4], m[5]), 190 * k + 30);
      ops.push({ k: "path", d: g.line, stroke: c.accent, sw: 1.8, foil: true }, { k: "path", d: g.fill, fill: c.accent, foil: true });
    }
  } else if (t === "istanbul") {
    const g = istanbul([k, 0, 0, k, (W * (1 - k)) / 2, H - 20]);
    ops.push({ k: "path", d: g.fill, fill: c.accent, o: 0.22 }, { k: "path", d: g.line, stroke: c.accent, sw: 2, o: 0.22 });
  } else ops.push(...frame(c, H, 26));
  return ops;
}

/** Yuvarlak etiketin süslemesi (1000 × 1000) */
export function decorateRoundExtra(t: TemplateKey, c: Colors): CardOp[] {
  const p = paletteOf(t, c);
  if (FLORAL.has(t)) return [...spray(at(500, 150, 0, 0.72), p, { flower: t === "suluboya" || t === "cicekli_gece" ? "anemon" : "gul" })];
  if (GREEN.has(t)) {
    const kind = t === "zeytin" ? "zeytin" : t === "lavanta" ? "lavanta" : "okaliptus";
    return [...branch(at(500, 170, 78), 230, p, kind, -0.16, 1), ...branch(at(500, 170, -78), 230, p, kind, 0.16, 2)];
  }
  if (t === "cini") return rosette(at(500, 150), 58, c.accent, "#C2412D", mix(c.accent, "#0A1530", 0.35), "#FFFFFF");
  if (t === "kina") {
    const g = mandala(at(500, 60), 170);
    return [{ k: "path", d: g.line, stroke: c.accent, sw: 1.8, foil: true }, { k: "path", d: g.fill, fill: c.accent, foil: true }];
  }
  return [{ k: "path", d: disc(ID, 500, 140, 9), fill: c.accent, foil: true }];
}

// ───────────── Düğün sitesi süslemesi ─────────────

export type SiteArt = "gul" | "anemon" | "okaliptus" | "zeytin" | "egrelti" | "yildiz" | "yaldiz" | "yok";

/** Düğün sitesinin kapak ve bölüm köşeleri (440 × 440 kutu, sol üst köşe). */
export function siteCornerArt(art: SiteArt, accent: string, bg: string): CardOp[] {
  const p: Palette = { petal: accent, leaf: "#8DA08A", leaf2: "#B4C2AC", center: "#3A2733", bg };
  switch (art) {
    case "gul":
      return cornerBouquet(ID, p, { full: true });
    case "anemon":
      return cornerBouquet(ID, p, { flower: "anemon" });
    case "okaliptus":
      return [...branch(at(-20, 30, 100), 440, p, "okaliptus", -0.1, 1), ...branch(at(20, -20, 128), 390, p, "okaliptus", 0.12, 2), ...branch(at(-10, 60, 162), 410, p, "egrelti", 0.1, 3)];
    case "zeytin": {
      const z = { ...p, leaf: "#7C8B5A", leaf2: "#A5B081" };
      return [...branch(at(-20, 30, 102), 430, z, "zeytin", -0.08, 1), ...branch(at(0, 0, 134), 380, z, "zeytin", 0.1, 2), ...branch(at(20, -20, 164), 420, z, "zeytin", 0.08, 3)];
    }
    case "egrelti":
      return [...pampas(at(-10, 30, 112), 420, mix(accent, "#E9D3B4", 0.72), -0.06, 1), ...pampas(at(30, -20, 152), 420, mix(accent, "#E9D3B4", 0.72), 0.06, 2), ...branch(at(0, 0, 134), 360, { ...p, leaf: "#B8A07E", leaf2: "#D3C1A3" }, "egrelti", 0.1, 3), ...rose(at(60, 60), 70, p, 3), ...anemone(at(150, 40, 20), 40, p, 2)];
    case "yildiz": {
      const rnd = rng(7);
      return Array.from({ length: 60 }, () => ({ k: "circle", cx: rnd() * 440, cy: rnd() * 440, r: 0.8 + rnd() * 2.2, fill: accent, o: 0.3 + rnd() * 0.6 }) as CardOp);
    }
    case "yaldiz": {
      let d = "";
      for (let i = 0; i <= 8; i++) {
        const a = (i * 90 * Math.PI) / 8 / 180;
        d += `M${20 + Math.cos(a) * 50} ${20 + Math.sin(a) * 50}L${20 + Math.cos(a) * 180} ${20 + Math.sin(a) * 180}`;
      }
      for (const r of [50, 180, 194]) d += `M${20 + r} 20A${r} ${r} 0 0 1 20 ${20 + r}`;
      return [{ k: "path", d: `${d}M20 440V20H440`, stroke: accent, sw: 2, foil: true }];
    }
    case "yok":
      return [];
  }
}
