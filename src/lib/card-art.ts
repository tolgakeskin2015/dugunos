/**
 * Davetiye ve düğün sitesi süslemeleri: güller, anemon, okaliptüs, zeytin dalı, İznik çinisi, kına mandalası…
 *
 * Tüm çizimler burada matematiksel olarak üretilir; dışarıdan alınmış görsel, yazı tipi süsü veya lisanslı çizim yoktur.
 * Çizimler çiftin seçtiği vurgu rengine göre tonlanır. Aynı girdi her zaman aynı çizimi verir (sabit tohum).
 */
export type Matrix = [number, number, number, number, number, number];
export type ArtOp =
  | { k: "circle"; cx: number; cy: number; r: number; fill?: string; stroke?: string; sw?: number; o?: number; foil?: boolean }
  | { k: "path"; d: string; fill?: string; stroke?: string; sw?: number; o?: number; m?: Matrix; foil?: boolean };

const f = (n: number) => (Math.round(n * 10) / 10).toString();

// ───────────── Renk ─────────────

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** a'dan b'ye t oranında karışım (0 → a, 1 → b) */
export function mix(a: string, b: string, t: number) {
  const A = rgb(a);
  const B = rgb(b);
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}
/** Koyu zemin mi (algılanan parlaklık) */
export const isDark = (h: string) => {
  const [r, g, b] = rgb(h);
  return (r * 299 + g * 587 + b * 114) / 1000 < 128;
};
/** Yaldız (folyo) geçişinin renk durakları; SVG ve canvas aynı durakları kullanır. */
export const foilStops = (c: string): [number, string][] => [
  [0, mix(c, "#FFFFFF", 0.32)],
  [0.22, c],
  [0.42, mix(c, "#2A1A00", 0.22)],
  [0.58, mix(c, "#FFFFFF", 0.5)],
  [0.78, c],
  [1, mix(c, "#2A1A00", 0.15)],
];

export function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

// ───────────── Matris ve yol yardımcıları ─────────────

export const ID: Matrix = [1, 0, 0, 1, 0, 0];
export const mul = (a: Matrix, b: Matrix): Matrix => [
  a[0] * b[0] + a[2] * b[1],
  a[1] * b[0] + a[3] * b[1],
  a[0] * b[2] + a[2] * b[3],
  a[1] * b[2] + a[3] * b[3],
  a[0] * b[4] + a[2] * b[5] + a[4],
  a[1] * b[4] + a[3] * b[5] + a[5],
];
/** Taşı + döndür (derece) + ölçekle */
export const at = (x: number, y: number, deg = 0, s = 1): Matrix => {
  const r = (deg * Math.PI) / 180;
  return [Math.cos(r) * s, Math.sin(r) * s, -Math.sin(r) * s, Math.cos(r) * s, x, y];
};
const P = (m: Matrix, x: number, y: number) => `${f(m[0] * x + m[2] * y + m[4])} ${f(m[1] * x + m[3] * y + m[5])}`;
const pt = (m: Matrix, x: number, y: number): [number, number] => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
const scaleOf = (m: Matrix) => Math.hypot(m[0], m[1]);

/** Dairesel şekiller dönüşümden sonra da doğru kalsın diye dört kübik eğriyle çizilir. */
const disc = (m: Matrix, x: number, y: number, rx: number, ry = rx) => {
  const k = 0.5523;
  return `M${P(m, x + rx, y)}C${P(m, x + rx, y + ry * k)} ${P(m, x + rx * k, y + ry)} ${P(m, x, y + ry)}C${P(m, x - rx * k, y + ry)} ${P(m, x - rx, y + ry * k)} ${P(m, x - rx, y)}C${P(m, x - rx, y - ry * k)} ${P(m, x - rx * k, y - ry)} ${P(m, x, y - ry)}C${P(m, x + rx * k, y - ry)} ${P(m, x + rx, y - ry * k)} ${P(m, x + rx, y)}Z`;
};

/** Yaprak: (0,0)'dan yukarı doğru, len boyunda, wid genişliğinde */
const leaf = (m: Matrix, len: number, wid: number) => `M${P(m, 0, 0)}C${P(m, -wid * 0.75, -len * 0.28)} ${P(m, -wid * 0.6, -len * 0.78)} ${P(m, 0, -len)}C${P(m, wid * 0.6, -len * 0.78)} ${P(m, wid * 0.75, -len * 0.28)} ${P(m, 0, 0)}Z`;
/** Geniş, ucu hafif dalgalı taç yaprağı */
const petal = (m: Matrix, len: number, wid: number, notch = 0.06) =>
  `M${P(m, 0, 0)}C${P(m, -wid * 0.55, -len * 0.18)} ${P(m, -wid * 1.05, -len * 0.92)} ${P(m, -wid * 0.36, -len)}C${P(m, -wid * 0.14, -len * 1.04)} ${P(m, -wid * 0.08, -len * (1 - notch))} ${P(m, 0, -len * (1 - notch))}C${P(m, wid * 0.08, -len * (1 - notch))} ${P(m, wid * 0.14, -len * 1.04)} ${P(m, wid * 0.36, -len)}C${P(m, wid * 1.05, -len * 0.92)} ${P(m, wid * 0.55, -len * 0.18)} ${P(m, 0, 0)}Z`;

export type Palette = { petal: string; leaf: string; leaf2: string; center: string; bg: string };

// ───────────── Çiçekler ─────────────

/** Katmanlı bahçe gülü */
export function rose(m: Matrix, r: number, p: Palette, seed = 3): ArtOp[] {
  const rnd = rng(seed * 7919 + 11);
  const ops: ArtOp[] = [];
  const s = scaleOf(m);
  const light = mix(p.petal, "#FFFFFF", 0.5);
  const deep = mix(p.petal, "#3A0A1E", 0.3);
  const rings = [
    { n: 6, len: 1, wid: 0.72, fill: light, off: 0 },
    { n: 6, len: 0.84, wid: 0.6, fill: mix(light, p.petal, 0.35), off: 30 },
    { n: 5, len: 0.66, wid: 0.5, fill: mix(light, p.petal, 0.65), off: 12 },
    { n: 5, len: 0.48, wid: 0.4, fill: p.petal, off: 40 },
    { n: 4, len: 0.32, wid: 0.3, fill: mix(p.petal, deep, 0.35), off: 8 },
  ];
  for (const g of rings) {
    for (let i = 0; i < g.n; i++) {
      const a = g.off + (i * 360) / g.n + (rnd() - 0.5) * 14;
      const mm = mul(m, at(0, 0, a));
      const len = r * g.len * (0.94 + rnd() * 0.12);
      ops.push({ k: "path", d: petal(mm, len, r * g.wid, 0.05), fill: g.fill, stroke: mix(g.fill, deep, 0.32), sw: Math.max(0.6, r * 0.012 * s), o: 0.96 });
    }
    // Katmanın içine düşen gölge
    ops.push({ k: "path", d: disc(m, 0, 0, r * g.len * 0.5), fill: deep, o: 0.07 });
  }
  // Gonca: iç içe kıvrımlar
  let d = "";
  for (let i = 0; i < 3; i++) {
    const q = r * (0.2 - i * 0.055);
    const mm = mul(m, at(0, 0, seed * 40 + i * 130));
    d += `M${P(mm, -q, 0)}C${P(mm, -q, -q * 1.25)} ${P(mm, q, -q * 1.25)} ${P(mm, q, 0)}C${P(mm, q, q * 0.8)} ${P(mm, -q * 0.2, q)} ${P(mm, -q * 0.5, q * 0.35)}`;
  }
  ops.push({ k: "path", d, stroke: deep, sw: Math.max(0.8, r * 0.028 * s), o: 0.75 });
  return ops;
}

/** Anemon: açık renkli geniş yapraklar, koyu göbek */
export function anemone(m: Matrix, r: number, p: Palette, seed = 1): ArtOp[] {
  const rnd = rng(seed * 104729 + 5);
  const s = scaleOf(m);
  const ops: ArtOp[] = [];
  const base = mix(p.petal, "#FFFFFF", 0.72);
  for (let ring = 0; ring < 2; ring++)
    for (let i = 0; i < 6; i++) {
      const mm = mul(m, at(0, 0, i * 60 + ring * 30 + (rnd() - 0.5) * 10));
      const fill = ring ? mix(base, "#FFFFFF", 0.35) : base;
      ops.push({ k: "path", d: petal(mm, r * (ring ? 0.86 : 1), r * 0.62, 0.04), fill, stroke: mix(p.petal, "#5A3A48", 0.2), sw: Math.max(0.6, r * 0.01 * s), o: 0.97 });
      ops.push({ k: "path", d: `M${P(mm, 0, -r * 0.24)}L${P(mm, 0, -r * 0.62)}M${P(mm, -r * 0.07, -r * 0.24)}L${P(mm, -r * 0.13, -r * 0.52)}M${P(mm, r * 0.07, -r * 0.24)}L${P(mm, r * 0.13, -r * 0.52)}`, stroke: p.petal, sw: Math.max(0.5, r * 0.012 * s), o: 0.4 });
    }
  let dots = "";
  let lines = "";
  for (let i = 0; i < 26; i++) {
    const mm = mul(m, at(0, 0, (i * 360) / 26));
    const q = r * (0.27 + rnd() * 0.07);
    lines += `M${P(mm, 0, -r * 0.12)}L${P(mm, 0, -q)}`;
    dots += disc(mm, 0, -q, r * 0.022);
  }
  ops.push({ k: "path", d: lines, stroke: p.center, sw: Math.max(0.5, r * 0.01 * s), o: 0.8 }, { k: "path", d: dots, fill: p.center }, { k: "path", d: disc(m, 0, 0, r * 0.14), fill: p.center }, { k: "path", d: disc(m, -r * 0.03, -r * 0.04, r * 0.05), fill: mix(p.center, "#FFFFFF", 0.35), o: 0.7 });
  return ops;
}

/** Küçük beş yapraklı çiçek */
export function blossom(m: Matrix, r: number, p: Palette): ArtOp[] {
  let d = "";
  for (let i = 0; i < 5; i++) d += petal(mul(m, at(0, 0, i * 72)), r, r * 0.62, 0.14);
  return [
    { k: "path", d, fill: mix(p.petal, "#FFFFFF", 0.35), stroke: mix(p.petal, "#3A0A1E", 0.2), sw: Math.max(0.5, r * 0.03 * scaleOf(m)), o: 0.96 },
    { k: "path", d: disc(m, 0, 0, r * 0.2), fill: mix("#E2B04A", p.petal, 0.2) },
  ];
}

// ───────────── Dallar ─────────────

type BranchKind = "yaprak" | "okaliptus" | "zeytin" | "egrelti" | "lavanta" | "tomurcuk";

/** (0,0)'dan yukarı doğru, bend kadar eğilen dal. */
export function branch(m: Matrix, len: number, p: Palette, kind: BranchKind = "yaprak", bend = 0.25, seed = 1): ArtOp[] {
  const rnd = rng(seed * 6151 + 17);
  const s = scaleOf(m);
  const cx = bend * len;
  // Kuadratik eğri: (0,0) → kontrol (0,-0.55len) → (cx,-len)
  const pos = (t: number) => [cx * t * t, -(1.1 * len * t * (1 - t) + len * t * t)] as const;
  const ang = (t: number) => (Math.atan2(2 * cx * t, 1.1 * len * (1 - 2 * t) + 2 * len * t) * 180) / Math.PI;
  const stem: ArtOp = { k: "path", d: `M${P(m, 0, 0)}Q${P(m, 0, -0.55 * len)} ${P(m, cx, -len)}`, stroke: mix(p.leaf, "#2A1F10", 0.25), sw: Math.max(1, len * 0.008 * s) };
  let a = "";
  let b = "";
  let vein = "";
  let dots = "";
  const conf = {
    yaprak: { n: 7, l: 0.24, w: 0.085, spread: 48 },
    okaliptus: { n: 8, l: 0.15, w: 0.13, spread: 62 },
    zeytin: { n: 9, l: 0.21, w: 0.042, spread: 38 },
    egrelti: { n: 15, l: 0.2, w: 0.03, spread: 58 },
    lavanta: { n: 9, l: 0.07, w: 0.035, spread: 34 },
    tomurcuk: { n: 6, l: 0.12, w: 0.04, spread: 40 },
  }[kind];
  for (let i = 0; i < conf.n; i++) {
    const t0 = kind === "lavanta" ? 0.55 : 0.12;
    const t = t0 + ((i + 0.5) / conf.n) * (1 - t0);
    const [x, y] = pos(t);
    const taper = kind === "egrelti" ? Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.12)) : 1 - t * 0.42;
    for (const side of [-1, 1]) {
      const mm = mul(m, at(x, y, ang(t) + side * (conf.spread + (rnd() - 0.5) * 14)));
      const L = len * conf.l * taper * (0.9 + rnd() * 0.2);
      const W = len * conf.w * taper;
      const d = leaf(mm, L, W);
      if ((i + (side > 0 ? 1 : 0)) % 2) a += d;
      else b += d;
      if (kind === "yaprak" || kind === "okaliptus") vein += `M${P(mm, 0, -L * 0.08)}L${P(mm, 0, -L * 0.86)}`;
      if (kind === "zeytin" && i % 3 === 1 && side > 0) dots += disc(mm, len * 0.03, -len * 0.06, len * 0.022, len * 0.03);
      if (kind === "tomurcuk") dots += disc(mm, 0, -L, len * 0.028);
    }
  }
  const [ex, ey] = pos(1);
  const tip = mul(m, at(ex, ey, ang(1)));
  if (kind !== "tomurcuk") a += leaf(tip, len * conf.l * 0.62, len * conf.w * 0.62);
  else dots += disc(tip, 0, 0, len * 0.03);
  const flower = kind === "lavanta";
  const out: ArtOp[] = [stem, { k: "path", d: b, fill: flower ? mix(p.petal, "#FFFFFF", 0.25) : p.leaf2, o: 0.92 }, { k: "path", d: a, fill: flower ? p.petal : p.leaf, o: 0.92 }];
  if (vein) out.push({ k: "path", d: vein, stroke: mix(p.leaf2, "#FFFFFF", 0.5), sw: Math.max(0.5, len * 0.003 * s), o: 0.55 });
  if (dots) out.push({ k: "path", d: dots, fill: kind === "zeytin" ? mix(p.leaf, "#241B2B", 0.55) : mix(p.petal, "#FFFFFF", 0.2) });
  return out;
}

/** Pampas otu: uzun tüylü başak */
export function pampas(m: Matrix, len: number, color: string, bend = 0.2, seed = 1): ArtOp[] {
  const rnd = rng(seed * 3571 + 3);
  const s = scaleOf(m);
  const cx = bend * len;
  const strokes = ["", "", ""];
  for (let i = 0; i < 130; i++) {
    const t = 0.36 + 0.64 * (i / 130);
    const x = cx * t * t;
    const y = -(1.1 * len * t * (1 - t) + len * t * t);
    const u = (t - 0.36) / 0.64;
    const w = len * 0.17 * Math.sin(Math.PI * Math.min(1, u * 0.86 + 0.12)) * (0.6 + rnd() * 0.6);
    const side = i % 2 ? 1 : -1;
    const up = len * (0.09 + rnd() * 0.07);
    strokes[i % 3] += `M${P(m, x, y)}Q${P(m, x + side * w * 0.45, y - up * 0.9)} ${P(m, x + side * w, y - up * 0.55)}`;
  }
  return [
    { k: "path", d: `M${P(m, 0, 0)}Q${P(m, 0, -0.55 * len)} ${P(m, cx, -len)}`, stroke: mix(color, "#4A3428", 0.35), sw: Math.max(1.2, len * 0.008 * s) },
    { k: "path", d: strokes[0], stroke: mix(color, "#4A3428", 0.14), sw: Math.max(1, len * 0.008 * s), o: 0.6 },
    { k: "path", d: strokes[1], stroke: color, sw: Math.max(1, len * 0.01 * s), o: 0.65 },
    { k: "path", d: strokes[2], stroke: mix(color, "#FFFFFF", 0.5), sw: Math.max(1, len * 0.008 * s), o: 0.8 },
  ];
}

// ───────────── Düzenlemeler ─────────────

/** Sol üst köşeye oturan buket; (0,0) köşedir, sağa ve aşağı uzanır. Diğer köşeler aynalanarak elde edilir. */
export function cornerBouquet(m: Matrix, p: Palette, o: { flower?: "gul" | "anemon"; leaf?: BranchKind; full?: boolean } = {}): ArtOp[] {
  const L = o.leaf ?? "yaprak";
  const main = o.flower === "anemon" ? anemone : rose;
  const ops: ArtOp[] = [];
  const br = (x: number, y: number, deg: number, len: number, k: BranchKind, bend: number, seed: number) => ops.push(...branch(mul(m, at(x, y, deg)), len, p, k, bend, seed));
  br(150, 70, 84, 330, L, 0.12, 1);
  br(70, 150, 186, 330, L, -0.12, 2);
  br(170, 110, 104, 250, "tomurcuk", 0.18, 3);
  br(110, 170, 166, 250, "tomurcuk", -0.18, 4);
  br(150, 150, 135, 190, L, 0.08, 5);
  if (o.full) {
    br(230, 60, 96, 330, "egrelti", -0.1, 6);
    br(60, 230, 174, 330, "egrelti", 0.1, 7);
  }
  ops.push(...blossom(mul(m, at(292, 88, 20)), 34, p), ...blossom(mul(m, at(88, 292, 50)), 34, p));
  ops.push(...rose(mul(m, at(222, 78, 40)), 66, p, 5), ...rose(mul(m, at(78, 222, 10)), 66, p, 8));
  ops.push(...main(mul(m, at(116, 112, 0)), 104, p, 2));
  ops.push(...blossom(mul(m, at(196, 172, 0)), 27, p), ...blossom(mul(m, at(228, 142, 30)), 19, p), ...blossom(mul(m, at(160, 214, 30)), 19, p));
  return ops;
}

/** Yatay çiçek demeti (üst/alt orta süsleme); (0,0) demetin ortasıdır. */
export function spray(m: Matrix, p: Palette, o: { flower?: "gul" | "anemon"; leaf?: BranchKind; w?: number } = {}): ArtOp[] {
  const w = o.w ?? 300;
  const main = o.flower === "anemon" ? anemone : rose;
  const L = o.leaf ?? "okaliptus";
  return [
    ...branch(mul(m, at(40, 0, 80)), w, p, L, 0.14, 1),
    ...branch(mul(m, at(-40, 0, -80)), w, p, L, -0.14, 2),
    ...branch(mul(m, at(30, 10, 104)), w * 0.75, p, "tomurcuk", -0.2, 3),
    ...branch(mul(m, at(-30, 10, -104)), w * 0.75, p, "tomurcuk", 0.2, 4),
    ...branch(mul(m, at(30, -10, 58)), w * 0.55, p, L, 0.1, 5),
    ...branch(mul(m, at(-30, -10, -58)), w * 0.55, p, L, -0.1, 6),
    ...rose(mul(m, at(86, 8, 20)), 50, p, 4),
    ...rose(mul(m, at(-86, 8, 60)), 50, p, 6),
    ...main(mul(m, at(0, 0, 0)), 78, p, 2),
    ...blossom(mul(m, at(140, 4, 0)), 22, p),
    ...blossom(mul(m, at(-140, 4, 40)), 22, p),
  ];
}

/** Yaprak çelengi. gap: üstte/altta açık bırakılan derece */
export function wreath(cx: number, cy: number, r: number, p: Palette, kind: BranchKind = "okaliptus", flowers = true): ArtOp[] {
  const ops: ArtOp[] = [{ k: "circle", cx, cy, r, stroke: p.leaf, sw: 1.6, o: 0.5 }];
  for (let i = 0; i < 10; i++) {
    const a = i * 36 + 8;
    const x = cx + Math.cos((a * Math.PI) / 180) * r;
    const y = cy + Math.sin((a * Math.PI) / 180) * r;
    ops.push(...branch(at(x, y, a + 180 - 14), r * 0.66, p, i % 3 === 2 ? "tomurcuk" : kind, 0.24, i + 1));
  }
  if (flowers) {
    for (const [a, q, k] of [[52, 0.2, 0], [80, 0.27, 1], [106, 0.17, 0], [232, 0.17, 0], [256, 0.22, 1]] as const) {
      const M = at(cx + Math.cos((a * Math.PI) / 180) * r, cy + Math.sin((a * Math.PI) / 180) * r, a);
      ops.push(...(k ? rose(M, r * q, p, a) : blossom(M, r * q * 0.7, p)));
    }
  }
  return ops;
}

/** Suluboya leke: üst üste binen saydam bulutsu şekiller */
export function wash(x: number, y: number, rx: number, ry: number, color: string, seed = 1, o = 0.1): ArtOp[] {
  const rnd = rng(seed * 9301 + 49);
  return Array.from({ length: 9 }, (_, j) => {
    const n = 12;
    const k = 0.62 + j * 0.055;
    const pts = Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      const q = k * (0.82 + rnd() * 0.36);
      return [x + Math.cos(a) * rx * q, y + Math.sin(a) * ry * q] as const;
    });
    let d = "";
    for (let i = 0; i < n; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[(i + 1) % n];
      const mx = (x0 + x1) / 2;
      const my = (y0 + y1) / 2;
      d += i ? `Q${f(x0)} ${f(y0)} ${f(mx)} ${f(my)}` : `M${f((pts[n - 1][0] + x0) / 2)} ${f((pts[n - 1][1] + y0) / 2)}Q${f(x0)} ${f(y0)} ${f(mx)} ${f(my)}`;
    }
    return { k: "path", d: `${d}Z`, fill: j % 3 === 2 ? mix(color, "#FFFFFF", 0.3) : color, o } as ArtOp;
  });
}

// ───────────── Türk motifleri ─────────────

/** İznik lalesi, (0,0) sap dibi, yukarı doğru */
export function tulip(m: Matrix, h: number, petalC: string, leafC: string, line: string): ArtOp[] {
  const s = scaleOf(m);
  const sw = Math.max(1, h * 0.012 * s);
  return [
    { k: "path", d: `M${P(m, 0, 0)}Q${P(m, h * 0.03, -h * 0.3)} ${P(m, 0, -h * 0.55)}`, stroke: leafC, sw: sw * 2 },
    { k: "path", d: `M${P(m, 0, 0)}C${P(m, -h * 0.3, -h * 0.08)} ${P(m, -h * 0.28, -h * 0.42)} ${P(m, -h * 0.13, -h * 0.55)}C${P(m, -h * 0.16, -h * 0.32)} ${P(m, -h * 0.08, -h * 0.14)} ${P(m, 0, 0)}ZM${P(m, 0, 0)}C${P(m, h * 0.3, -h * 0.06)} ${P(m, h * 0.3, -h * 0.34)} ${P(m, h * 0.17, -h * 0.46)}C${P(m, h * 0.18, -h * 0.26)} ${P(m, h * 0.08, -h * 0.12)} ${P(m, 0, 0)}Z`, fill: leafC },
    { k: "path", d: `M${P(m, 0, -h * 0.5)}C${P(m, -h * 0.2, -h * 0.52)} ${P(m, -h * 0.17, -h * 0.82)} ${P(m, -h * 0.1, -h * 1.0)}C${P(m, -h * 0.07, -h * 0.9)} ${P(m, -h * 0.04, -h * 0.84)} ${P(m, 0, -h * 0.8)}C${P(m, h * 0.04, -h * 0.84)} ${P(m, h * 0.07, -h * 0.9)} ${P(m, h * 0.1, -h * 1.0)}C${P(m, h * 0.17, -h * 0.82)} ${P(m, h * 0.2, -h * 0.52)} ${P(m, 0, -h * 0.5)}Z`, fill: petalC, stroke: line, sw },
    { k: "path", d: leaf(mul(m, at(0, -h * 0.53)), h * 0.42, h * 0.13), fill: mix(petalC, "#FFFFFF", 0.22), stroke: line, sw },
  ];
}

/** Çini rozeti: iç içe taç yapraklar */
export function rosette(m: Matrix, r: number, a: string, b: string, line: string, bg: string): ArtOp[] {
  const sw = Math.max(1, r * 0.03 * scaleOf(m));
  let d1 = "";
  let d2 = "";
  for (let i = 0; i < 8; i++) d1 += petal(mul(m, at(0, 0, i * 45)), r, r * 0.42, 0.18);
  for (let i = 0; i < 8; i++) d2 += leaf(mul(m, at(0, 0, i * 45 + 22.5)), r * 0.62, r * 0.24);
  return [
    { k: "path", d: d1, fill: a, stroke: line, sw },
    { k: "path", d: d2, fill: bg, stroke: line, sw },
    { k: "path", d: disc(m, 0, 0, r * 0.24), fill: b, stroke: line, sw },
    { k: "path", d: disc(m, 0, 0, r * 0.09), fill: bg },
  ];
}

/** Sekiz kollu Selçuklu yıldızı örgüsü (dikdörtgen bant) */
export function girih(x0: number, y0: number, cols: number, rows: number, s: number): string {
  let d = "";
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const x = x0 + (c + 0.5) * s;
      const y = y0 + (r + 0.5) * s;
      for (const off of [0, 45]) {
        const q = s * 0.36;
        const pts = [0, 90, 180, 270].map((a) => {
          const t = ((a + off + 45) * Math.PI) / 180;
          return `${f(x + Math.cos(t) * q * Math.SQRT2 * 0.98)} ${f(y + Math.sin(t) * q * Math.SQRT2 * 0.98)}`;
        });
        d += `M${pts.join("L")}Z`;
      }
      const e = s * 0.5;
      const i = s * 0.36;
      d += `M${f(x)} ${f(y - e)}L${f(x + (e - i))} ${f(y - i)}M${f(x)} ${f(y - e)}L${f(x - (e - i))} ${f(y - i)}M${f(x)} ${f(y + e)}L${f(x + (e - i))} ${f(y + i)}M${f(x)} ${f(y + e)}L${f(x - (e - i))} ${f(y + i)}`;
      d += `M${f(x - e)} ${f(y)}L${f(x - i)} ${f(y - (e - i))}M${f(x - e)} ${f(y)}L${f(x - i)} ${f(y + (e - i))}M${f(x + e)} ${f(y)}L${f(x + i)} ${f(y - (e - i))}M${f(x + e)} ${f(y)}L${f(x + i)} ${f(y + (e - i))}`;
    }
  return d;
}

/** Kına mandalası (ince çizgi) */
export function mandala(m: Matrix, r: number): { line: string; fill: string } {
  let line = "";
  let fill = "";
  const ring = (n: number, r0: number, r1: number, w: number, off = 0, solid = false) => {
    for (let i = 0; i < n; i++) {
      const mm = mul(m, at(0, 0, (i * 360) / n + off));
      const mb = mul(mm, at(0, -r0));
      line += leaf(mb, r1 - r0, w);
      if (solid) fill += leaf(mul(mm, at(0, -r0 - (r1 - r0) * 0.18)), (r1 - r0) * 0.6, w * 0.45);
      else line += leaf(mul(mm, at(0, -r0 - (r1 - r0) * 0.12)), (r1 - r0) * 0.66, w * 0.5);
    }
  };
  const dots = (n: number, q: number, s: number, off = 0) => {
    for (let i = 0; i < n; i++) fill += disc(mul(m, at(0, 0, (i * 360) / n + off)), 0, -q, s);
  };
  for (const q of [0.14, 0.17, 0.4, 0.43, 0.7, 0.73]) line += disc(m, 0, 0, r * q);
  fill += disc(m, 0, 0, r * 0.06);
  ring(8, r * 0.05, r * 0.14, r * 0.05);
  ring(12, r * 0.17, r * 0.4, r * 0.1, 0, true);
  dots(12, r * 0.36, r * 0.012, 15);
  ring(20, r * 0.43, r * 0.62, r * 0.075, 0, true);
  dots(20, r * 0.66, r * 0.014, 9);
  ring(28, r * 0.73, r * 0.93, r * 0.085, 0, true);
  dots(28, r * 0.97, r * 0.013, 0);
  dots(28, r * 0.89, r * 0.009, 6.43);
  return { line, fill };
}

/** Dantel kenar: tekrar eden kemer ve delikler. Yatay bant, y kenarı; dir=1 içeri aşağı doğru. */
export function lace(W: number, y: number, dir: 1 | -1, n = 14): { fill: string; holes: string; line: string } {
  const s = W / n;
  let fill = `M0 ${f(y)}`;
  let holes = "";
  let line = "";
  for (let i = 0; i < n; i++) {
    const x = i * s;
    fill += `${i ? "" : `L0 ${f(y + dir * 46)}`}Q${f(x + s / 2)} ${f(y + dir * 120)} ${f(x + s)} ${f(y + dir * 46)}`;
    const c = at(x + s / 2, y + dir * 48);
    for (let j = 0; j < 6; j++) holes += leaf(mul(c, at(0, 0, j * 60 + 30)), s * 0.24, s * 0.1);
    for (const [dx, dy, q] of [[-0.32, 12, 4], [0.32, 12, 4], [0, 14, 5]] as const) holes += disc(ID, x + s / 2 + dx * s, y + dir * dy, q);
    line += `M${f(x + 6)} ${f(y + dir * 52)}Q${f(x + s / 2)} ${f(y + dir * 132)} ${f(x + s - 6)} ${f(y + dir * 52)}`;
    holes += disc(ID, x + s, y + dir * 34, 4);
  }
  return { fill: `${fill}L${W} ${f(y)}Z`, holes, line };
}

/** İstanbul silueti (özgün sade çizim): kubbe, minare, kule, köprü. Taban y=0, genişlik 1000 */
export function istanbul(m: Matrix): { fill: string; line: string } {
  let d = "";
  const box = (x: number, w: number, h: number) => (d += `M${P(m, x, 0)}L${P(m, x, -h)}L${P(m, x + w, -h)}L${P(m, x + w, 0)}Z`);
  const dome = (x: number, r: number, h: number) => (d += `M${P(m, x - r, -h)}C${P(m, x - r, -h - r * 1.1)} ${P(m, x + r, -h - r * 1.1)} ${P(m, x + r, -h)}ZM${P(m, x - 1.5, -h - r * 0.8)}L${P(m, x, -h - r * 0.8 - 22)}L${P(m, x + 1.5, -h - r * 0.8)}Z`);
  const minaret = (x: number, h: number) => {
    box(x - 4, 8, h);
    box(x - 7, 14, 4);
    d += `M${P(m, x - 8, -h * 0.72)}L${P(m, x + 8, -h * 0.72)}L${P(m, x + 6, -h * 0.72 + 7)}L${P(m, x - 6, -h * 0.72 + 7)}Z`;
    d += `M${P(m, x - 5, -h)}L${P(m, x, -h - 34)}L${P(m, x + 5, -h)}Z`;
  };
  // Cami
  box(96, 188, 46);
  box(130, 120, 70);
  dome(190, 58, 70);
  dome(122, 26, 46);
  dome(258, 26, 46);
  for (const x of [84, 296]) minaret(x, 168);
  for (const x of [112, 268]) minaret(x, 138);
  // Şehir dokusu
  for (const [x, w, h] of [[306, 26, 34], [330, 34, 50], [362, 22, 40], [382, 30, 58], [410, 24, 36], [476, 30, 46], [504, 26, 62], [528, 32, 40], [0, 34, 26], [32, 30, 38], [58, 26, 30]] as const) box(x, w, h);
  // Galata Kulesi
  box(436, 38, 128);
  box(430, 50, 0);
  d += `M${P(m, 430, -118)}L${P(m, 480, -118)}L${P(m, 480, -130)}L${P(m, 430, -130)}ZM${P(m, 433, -130)}L${P(m, 455, -192)}L${P(m, 477, -130)}Z`;
  // Köprü ayakları
  box(640, 9, 150);
  box(660, 9, 150);
  box(890, 9, 150);
  box(910, 9, 150);
  for (const y of [146, 100]) d += `M${P(m, 640, -y)}L${P(m, 669, -y)}L${P(m, 669, -y + 6)}L${P(m, 640, -y + 6)}ZM${P(m, 890, -y)}L${P(m, 919, -y)}L${P(m, 919, -y + 6)}L${P(m, 890, -y + 6)}Z`;
  d += `M${P(m, 552, -46)}L${P(m, 1000, -46)}L${P(m, 1000, -40)}L${P(m, 552, -40)}Z`;
  let line = `M${P(m, 552, -46)}Q${P(m, 610, -70)} ${P(m, 654, -148)}Q${P(m, 780, 40)} ${P(m, 905, -148)}Q${P(m, 950, -70)} ${P(m, 1000, -52)}`;
  for (let x = 680; x < 890; x += 14) {
    const t = (x - 654) / 251;
    const y = (1 - t) * (1 - t) * -148 + 2 * t * (1 - t) * 40 + t * t * -148;
    line += `M${P(m, x, y)}L${P(m, x, -46)}`;
  }
  // Martılar
  for (const [x, y, q] of [[560, 250, 16], [600, 276, 12], [530, 286, 10]] as const) line += `M${P(m, x - q, -y)}Q${P(m, x - q * 0.4, -y - q * 0.7)} ${P(m, x, -y)}Q${P(m, x + q * 0.4, -y - q * 0.7)} ${P(m, x + q, -y)}`;
  return { fill: d, line };
}

/** Kelebek (üstten görünüş) */
export function butterfly(m: Matrix, r: number, c: string): ArtOp[] {
  const s = scaleOf(m);
  let w = "";
  let w2 = "";
  for (const k of [-1, 1]) {
    w += `M${P(m, 0, -r * 0.1)}C${P(m, k * r * 0.3, -r * 0.9)} ${P(m, k * r * 1.15, -r * 0.95)} ${P(m, k * r, -r * 0.35)}C${P(m, k * r * 0.95, r * 0.05)} ${P(m, k * r * 0.4, r * 0.08)} ${P(m, 0, 0)}Z`;
    w2 += `M${P(m, 0, 0)}C${P(m, k * r * 0.5, 0)} ${P(m, k * r * 0.9, r * 0.25)} ${P(m, k * r * 0.62, r * 0.66)}C${P(m, k * r * 0.4, r * 0.9)} ${P(m, k * r * 0.1, r * 0.4)} ${P(m, 0, r * 0.1)}Z`;
  }
  return [
    { k: "path", d: w2, fill: mix(c, "#FFFFFF", 0.35), stroke: mix(c, "#241B2B", 0.3), sw: Math.max(0.6, r * 0.02 * s), o: 0.9 },
    { k: "path", d: w, fill: mix(c, "#FFFFFF", 0.12), stroke: mix(c, "#241B2B", 0.3), sw: Math.max(0.6, r * 0.02 * s), o: 0.92 },
    { k: "path", d: `${leaf(mul(m, at(0, r * 0.42)), r * 0.75, r * 0.07)}M${P(m, 0, -r * 0.3)}Q${P(m, -r * 0.1, -r * 0.6)} ${P(m, -r * 0.24, -r * 0.66)}M${P(m, 0, -r * 0.3)}Q${P(m, r * 0.1, -r * 0.6)} ${P(m, r * 0.24, -r * 0.66)}`, fill: mix(c, "#241B2B", 0.7), stroke: mix(c, "#241B2B", 0.7), sw: Math.max(0.6, r * 0.02 * s) },
  ];
}

/** Işık dizisi: iki nokta arasında sarkan kablo ve ampuller */
export function lights(x0: number, y0: number, x1: number, y1: number, sag: number, n: number, c: string): ArtOp[] {
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2 + sag * 2;
  const ops: ArtOp[] = [{ k: "path", d: `M${f(x0)} ${f(y0)}Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`, stroke: c, sw: 2, o: 0.55 }];
  let bulbs = "";
  let halo = "";
  let halo2 = "";
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const x = (1 - t) ** 2 * x0 + 2 * t * (1 - t) * cx + t * t * x1;
    const y = (1 - t) ** 2 * y0 + 2 * t * (1 - t) * cy + t * t * y1;
    bulbs += `M${f(x - 3)} ${f(y)}L${f(x + 3)} ${f(y)}L${f(x + 3)} ${f(y + 7)}L${f(x - 3)} ${f(y + 7)}Z${disc(ID, x, y + 16, 8, 10)}`;
    halo += disc(ID, x, y + 16, 20);
    halo2 += disc(ID, x, y + 16, 34);
  }
  ops.push({ k: "path", d: halo2, fill: c, o: 0.09 }, { k: "path", d: halo, fill: c, o: 0.18 }, { k: "path", d: bulbs, fill: mix(c, "#FFFFFF", 0.45) });
  return ops;
}

export { P as artPoint, pt as artPt, disc, leaf as leafPath };
