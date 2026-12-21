"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icon";

export type GalleryItem = { src: string; thumb: string; w: number; h: number; caption: string };

/** Satırları dolduran fotoğraf galerisi; dokununca tam ekran açılır (ok tuşları ve kaydırma ile gezilir). */
export function PhotoGallery({ items }: { items: GalleryItem[] }) {
  const [i, setI] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const open = i !== null;
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const go = (n: number) => setI((x) => (x === null ? x : (x + n + items.length) % items.length));
  const cur = i === null ? null : items[i];
  return (
    <>
      <ul className="flex flex-wrap gap-2 [--row:100px] sm:gap-3 sm:[--row:200px]">
        {items.map((p, n) => (
          <li key={n} style={{ flexGrow: (p.w / p.h) * 100, flexBasis: `calc(var(--row) * ${(p.w / p.h).toFixed(3)})`, aspectRatio: `${p.w} / ${p.h}` }} className="max-h-[420px] min-w-0">
            <button type="button" onClick={() => setI(n)} className="group block size-full overflow-hidden rounded-2xl" aria-label={p.caption ? `${p.caption} fotoğrafını büyüt` : `${n + 1}. fotoğrafı büyüt`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.thumb} alt={p.caption} width={p.w} height={p.h} loading="lazy" decoding="async" className="size-full object-cover transition duration-500 group-hover:scale-105" />
            </button>
          </li>
        ))}
        <li aria-hidden className="grow-[999] basis-0" />
      </ul>
      <dialog
        ref={ref}
        onClose={() => setI(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(e) => (touch.current = e.changedTouches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        }}
        aria-label="Fotoğraf"
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
      >
        {cur && (
          <div className="flex size-full flex-col">
            <div className="flex items-center justify-between p-3 text-sm">
              <span className="px-2 tabular-nums opacity-80">{i! + 1} / {items.length}</span>
              <button type="button" onClick={() => setI(null)} className="grid size-11 place-items-center rounded-full hover:bg-white/10" aria-label="Kapat"><Icon name="X" className="size-6" /></button>
            </div>
            <div className="relative min-h-0 flex-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={cur.src} src={cur.src} alt={cur.caption} className="absolute inset-0 size-full object-contain" />
              {items.length > 1 && (
                <>
                  <button type="button" onClick={() => go(-1)} className="absolute top-1/2 left-2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/40 hover:bg-black/70" aria-label="Önceki"><Icon name="ChevronLeft" className="size-6" /></button>
                  <button type="button" onClick={() => go(1)} className="absolute top-1/2 right-2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-black/40 hover:bg-black/70" aria-label="Sonraki"><Icon name="ChevronRight" className="size-6" /></button>
                </>
              )}
            </div>
            <p className="min-h-14 p-4 text-center text-sm">{cur.caption}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
