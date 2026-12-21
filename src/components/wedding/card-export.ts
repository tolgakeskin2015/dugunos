"use client";
import { cardFileName, imagesToPdf, jpegToPdf, type CardDesign, type CardLayout, type PdfImage, type PdfPage } from "@/lib/invitation-card";
import { foilStops } from "@/lib/card-art";
import { sheetPositions, type sheetFor } from "@/lib/print-products";
import { CARD_FONT_FAMILY } from "./card-fonts";

/** Düzeni canvas'a çizer. scale=2 → 2000×2800 piksel (13×18 cm baskı için ~400 dpi). */
export async function renderCardCanvas(layout: CardLayout, scale = 2): Promise<HTMLCanvasElement> {
  const used = new Set(layout.ops.flatMap((o) => (o.k === "text" ? [`${o.italic ? "italic " : ""}${o.weight ?? 400} 40px ${CARD_FONT_FAMILY[o.font]}`] : [])));
  await Promise.all([...used].map((f) => document.fonts.load(f).catch(() => null)));
  const images = new Map<string, HTMLImageElement>();
  await Promise.all(
    [...new Set(layout.ops.flatMap((o) => (o.k === "image" ? [o.src] : [])))].map(async (src) => {
      const im = new Image();
      im.src = src;
      await im.decode();
      images.set(src, im);
    }),
  );
  const cv = document.createElement("canvas");
  cv.width = layout.w * scale;
  cv.height = layout.h * scale;
  const ctx = cv.getContext("2d")!;
  ctx.scale(scale, scale);
  // JPEG saydamlığı siyaha çevirdiği için önce beyaz zemin
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, layout.w, layout.h);
  if (layout.clip === "circle") {
    ctx.beginPath();
    ctx.arc(layout.w / 2, layout.h / 2, Math.min(layout.w, layout.h) / 2, 0, Math.PI * 2);
    ctx.clip();
  }
  ctx.fillStyle = layout.bg;
  ctx.fillRect(0, 0, layout.w, layout.h);
  const foil = (c: string) => {
    const g = ctx.createLinearGradient(0, 0, layout.w, layout.h);
    for (const [o, col] of foilStops(c)) g.addColorStop(o, col);
    return g;
  };
  const paint = (fill?: string, stroke?: string, sw?: number, path?: Path2D, shiny?: boolean) => {
    if (fill) {
      ctx.fillStyle = shiny ? foil(fill) : fill;
      if (path) ctx.fill(path);
      else ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = shiny ? foil(stroke) : stroke;
      ctx.lineWidth = sw ?? 1;
      ctx.lineCap = "round";
      if (path) ctx.stroke(path);
      else ctx.stroke();
    }
  };
  for (const op of layout.ops) {
    ctx.save();
    ctx.globalAlpha = "o" in op ? (op.o ?? 1) : 1;
    if (op.k === "rect") {
      ctx.beginPath();
      if (op.r) ctx.roundRect(op.x, op.y, op.w, op.h, op.r);
      else ctx.rect(op.x, op.y, op.w, op.h);
      paint(op.fill, op.stroke, op.sw, undefined, op.foil);
    } else if (op.k === "circle") {
      ctx.beginPath();
      ctx.arc(op.cx, op.cy, op.r, 0, Math.PI * 2);
      paint(op.fill, op.stroke, op.sw, undefined, op.foil);
    } else if (op.k === "path") {
      if (op.m) ctx.transform(...op.m);
      paint(op.fill, op.stroke, op.sw, new Path2D(op.d), op.foil);
    } else if (op.k === "image") {
      if (op.m) ctx.transform(...op.m);
      ctx.clip(new Path2D(op.clip));
      ctx.drawImage(images.get(op.src)!, op.x, op.y, op.w, op.h);
    } else if (op.k === "fade") {
      const g = ctx.createLinearGradient(0, op.y, 0, op.y + op.h);
      const ch = [1, 3, 5].map((i) => parseInt(op.color.slice(i, i + 2), 16)).join(",");
      for (const [o, a] of op.stops) g.addColorStop(o, `rgba(${ch},${a})`);
      ctx.fillStyle = g;
      ctx.fillRect(op.x, op.y, op.w, op.h);
    } else {
      ctx.font = `${op.italic ? "italic " : ""}${op.weight ?? 400} ${op.size}px ${CARD_FONT_FAMILY[op.font]}`;
      ctx.fillStyle = op.fill;
      ctx.textAlign = op.anchor === "start" ? "left" : op.anchor === "end" ? "right" : "center";
      ctx.textBaseline = "alphabetic";
      if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${op.ls ?? 0}px`;
      ctx.fillText(op.text, op.x, op.y);
    }
    ctx.restore();
  }
  return cv;
}

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

const toBlob = (cv: HTMLCanvasElement, type: string, q?: number) => new Promise<Blob>((res, rej) => cv.toBlob((b) => (b ? res(b) : rej(new Error("Görsel oluşturulamadı"))), type, q));

export async function downloadCard(layout: CardLayout, design: Pick<CardDesign, "name1" | "name2">, kind: "png" | "pdf") {
  const cv = await renderCardCanvas(layout, 2);
  if (kind === "png") return save(await toBlob(cv, "image/png"), cardFileName(design, "png"));
  const jpeg = new Uint8Array(await (await toBlob(cv, "image/jpeg", 0.95)).arrayBuffer());
  const pdf = jpegToPdf(jpeg, { w: cv.width, h: cv.height });
  save(new Blob([pdf as BlobPart], { type: "application/pdf" }), cardFileName(design, "pdf"));
}

/** Kartın baskı ölçüsüne göre çizim ölçeği: hedef dpi, en fazla ~16 milyon piksel (mobil tarayıcı sınırı). */
function scaleFor(layout: CardLayout, mmW: number, dpi: number) {
  const want = (mmW / 25.4) * dpi / layout.w;
  const maxByArea = Math.sqrt(16_000_000 / (layout.w * layout.h));
  return Math.max(0.5, Math.min(want, maxByArea, 4));
}

/** Kartları baskı sayfalarına dizip tek PDF olarak indirir. */
export async function downloadSheetPdf(cards: CardLayout[], sheet: ReturnType<typeof sheetFor>, fileName: string, opts: { fill?: boolean; guides?: boolean } = {}) {
  const pos = sheetPositions(sheet);
  const images: PdfImage[] = [];
  for (const c of cards) {
    const cv = await renderCardCanvas(c, scaleFor(c, sheet.item.w, sheet.item.w > 300 ? 150 : 300));
    images.push({ jpeg: new Uint8Array(await (await toBlob(cv, "image/jpeg", 0.92)).arrayBuffer()), px: { w: cv.width, h: cv.height } });
  }
  // Tek kartlık ürünlerde (etiket, menü) sayfa aynı kartla doldurulur
  const seq = opts.fill && images.length === 1 ? pos.map(() => 0) : images.map((_, i) => i);
  const pages: PdfPage[] = [];
  for (let i = 0; i < seq.length; i += pos.length) {
    pages.push({ w: sheet.page.w, h: sheet.page.h, guides: opts.guides ?? !(pos.length === 1 && sheet.page.w === sheet.item.w), items: seq.slice(i, i + pos.length).map((img, j) => ({ img, ...pos[j], w: sheet.item.w, h: sheet.item.h })) });
  }
  save(new Blob([imagesToPdf(images, pages) as BlobPart], { type: "application/pdf" }), fileName);
}

export async function downloadPng(layout: CardLayout, fileName: string, mmW: number) {
  const cv = await renderCardCanvas(layout, scaleFor(layout, mmW, mmW > 300 ? 150 : 300));
  save(await toBlob(cv, "image/png"), fileName);
}
