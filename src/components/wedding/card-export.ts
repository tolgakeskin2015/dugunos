"use client";
import { cardFileName, jpegToPdf, type CardDesign, type CardLayout } from "@/lib/invitation-card";
import { CARD_FONT_FAMILY } from "./card-fonts";

/** Düzeni canvas'a çizer. scale=2 → 2000×2800 piksel (13×18 cm baskı için ~400 dpi). */
export async function renderCardCanvas(layout: CardLayout, scale = 2): Promise<HTMLCanvasElement> {
  const used = new Set(layout.ops.flatMap((o) => (o.k === "text" ? [`${o.italic ? "italic " : ""}${o.weight ?? 400} 40px ${CARD_FONT_FAMILY[o.font]}`] : [])));
  await Promise.all([...used].map((f) => document.fonts.load(f).catch(() => null)));
  const cv = document.createElement("canvas");
  cv.width = layout.w * scale;
  cv.height = layout.h * scale;
  const ctx = cv.getContext("2d")!;
  ctx.scale(scale, scale);
  ctx.fillStyle = layout.bg;
  ctx.fillRect(0, 0, layout.w, layout.h);
  const paint = (fill?: string, stroke?: string, sw?: number, path?: Path2D) => {
    if (fill) {
      ctx.fillStyle = fill;
      if (path) ctx.fill(path);
      else ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = sw ?? 1;
      ctx.lineCap = "round";
      if (path) ctx.stroke(path);
      else ctx.stroke();
    }
  };
  for (const op of layout.ops) {
    ctx.save();
    ctx.globalAlpha = op.o ?? 1;
    if (op.k === "rect") {
      ctx.beginPath();
      if (op.r) ctx.roundRect(op.x, op.y, op.w, op.h, op.r);
      else ctx.rect(op.x, op.y, op.w, op.h);
      paint(op.fill, op.stroke, op.sw);
    } else if (op.k === "circle") {
      ctx.beginPath();
      ctx.arc(op.cx, op.cy, op.r, 0, Math.PI * 2);
      paint(op.fill, op.stroke, op.sw);
    } else if (op.k === "path") {
      if (op.m) ctx.transform(...op.m);
      paint(op.fill, op.stroke, op.sw, new Path2D(op.d));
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
