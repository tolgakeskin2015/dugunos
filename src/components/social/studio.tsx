"use client";
/* eslint-disable @next/next/no-img-element -- küçük seçim görselleri */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ActionForm, Input, Label, Textarea, inputClass, useFormResult } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { resizeTo } from "@/lib/client-image";
import type { SocialKind } from "@/lib/social";
import { STUDIO_LAYOUTS, STUDIO_MUSIC, STUDIO_PHOTOS, STUDIO_SIZES, drawSlide, drawVideoFrame, loadStudioAssets, renderSlides, studioDuration, type StudioLayout, type StudioMusic, type StudioSize, type StudioSlide, type StudioSpec } from "@/lib/social-studio";
import { createSocialPost, finishSocialUpload, requestSocialUpload } from "@/server/actions/social";
import { CaptionFields } from "./caption-fields";
import { PublishButtons } from "./publish-buttons";

type Slide = StudioSlide & { key: number };
type Mode = "gorsel" | "video" | "dosya";
type Uploaded = { type: "image" | "video"; assetId: string; coverId?: string; alt?: string; preview: string };

const START: Slide[] = [
  { key: 1, layout: "foto", photo: "kir-dugunu", eyebrow: "Düğün planı", title: "Düğün planına nereden başlamalı?", text: "Dört adımda sade bir başlangıç." },
  { key: 2, layout: "liste", title: "İlk dört adım", items: ["Yaklaşık davetli sayısını yazın", "Toplam bütçeyi birlikte konuşun", "İki üç tarih belirleyin", "Mekân görüşmelerine başlayın"] },
  { key: 3, layout: "kapanis", title: "Planınızı ücretsiz oluşturun", text: "Bütçe, davetli listesi ve teklifler tek yerde." },
];

async function upload(blob: Blob, name: string): Promise<string> {
  const type = blob.type as "image/jpeg" | "video/mp4";
  const r = await requestSocialUpload({ name, size: blob.size, type });
  if ("error" in r) throw new Error(r.error);
  const fd = new FormData();
  if (r.direct) {
    const put = await fetch(r.url, { method: "PUT", body: blob, headers: { "Content-Type": type } });
    if (!put.ok) throw new Error("Dosya depolamaya yüklenemedi. Yeniden deneyin.");
    fd.set("ticket", r.ticket);
  } else fd.set("file", new File([blob], name, { type }));
  const done = await finishSocialUpload(fd);
  if ("error" in done) throw new Error(done.error);
  return done.assetId;
}

/** Videonun ilk saniyesinden kapak görseli çıkarır. */
async function coverOf(url: string): Promise<Blob | null> {
  const v = document.createElement("video");
  v.muted = true;
  v.playsInline = true;
  v.preload = "auto";
  v.src = url;
  try {
    await new Promise<void>((res, rej) => {
      v.onloadeddata = () => res();
      v.onerror = () => rej(new Error());
      setTimeout(() => rej(new Error()), 15_000);
    });
    await new Promise<void>((res) => {
      v.onseeked = () => res();
      v.currentTime = Math.min(1, v.duration / 2);
      setTimeout(res, 5000);
    });
    const c = document.createElement("canvas");
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    c.getContext("2d")!.drawImage(v, 0, 0);
    return await new Promise((res) => c.toBlob(res, "image/jpeg", 0.88));
  } catch {
    return null;
  }
}

function Created() {
  const id = useFormResult()?.data?.id;
  const router = useRouter();
  useEffect(() => {
    if (typeof id === "string") router.push(`/yonetim/sosyal-medya/${id}`);
  }, [id, router]);
  return null;
}

export function Studio({ nextSlot, defaultAt, minAt }: { nextSlot: string | null; defaultAt: string; minAt: string }) {
  const [mode, setMode] = useState<Mode>("gorsel");
  const [size, setSize] = useState<StudioSize>("dikey");
  const [music, setMusic] = useState<StudioMusic>("romantik");
  const [slides, setSlides] = useState<Slide[]>(START);
  const [current, setCurrent] = useState(1);
  const [ownPhotos, setOwnPhotos] = useState<string[]>([]);
  const [playing, setPlaying] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [media, setMedia] = useState<Uploaded[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const abort = useRef<AbortController | null>(null);
  const nextKey = useRef(10);

  const spec: StudioSpec = useMemo(() => ({ size, slides, music }), [size, slides, music]);
  const index = Math.max(0, slides.findIndex((s) => s.key === current));
  const slide = slides[index];
  const kind: SocialKind = media.length ? (media[0].type === "video" ? "video" : media.length > 1 ? "carousel" : "image") : mode === "video" ? "video" : slides.length > 1 ? "carousel" : "image";

  // Tasarım değişince hazırlanmış dosya eskir
  const touch = useCallback(() => setMedia([]), []);
  const patch = (v: Partial<StudioSlide>) => {
    touch();
    setSlides((all) => all.map((s) => (s.key === slide.key ? { ...s, ...v } : s)));
  };
  const changeMode = (m: Mode) => {
    setMode(m);
    setPlaying(false);
    setError(null);
    touch();
    if (m === "video") setSize("hikaye");
    if (m === "gorsel" && size === "hikaye") setSize("dikey");
  };

  useEffect(() => {
    if (mode === "dosya") return;
    let live = true;
    let raf = 0;
    (async () => {
      const assets = await loadStudioAssets(spec);
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d", { alpha: false });
      if (!live || !canvas || !ctx) return;
      const { w, h } = STUDIO_SIZES[spec.size];
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      if (!playing) return drawSlide(ctx, spec, index, assets);
      const total = studioDuration(spec);
      const t0 = performance.now();
      const tick = (now: number) => {
        if (!live) return;
        const t = (now - t0) / 1000;
        if (t >= total) return setPlaying(false);
        drawVideoFrame(ctx, spec, assets, Math.max(0, t));
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    })().catch(() => live && setError("Önizleme çizilemedi. Sayfayı yenileyin."));
    return () => {
      live = false;
      cancelAnimationFrame(raf);
    };
  }, [spec, index, playing, mode]);

  const run = async (fn: () => Promise<void>) => {
    setError(null);
    setPlaying(false);
    try {
      await fn();
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) setError(e instanceof Error && e.message ? e.message : "İşlem tamamlanamadı. Yeniden deneyin.");
    } finally {
      setBusy(null);
    }
  };

  const prepareImages = () =>
    run(async () => {
      setBusy("Görseller hazırlanıyor…");
      const blobs = await renderSlides(spec);
      const out: Uploaded[] = [];
      for (const [i, b] of blobs.entries()) {
        setBusy(`Yükleniyor ${i + 1}/${blobs.length}…`);
        const s = slides[i];
        out.push({ type: "image", assetId: await upload(b, `gonderi-${i + 1}.jpg`), alt: [s.title, s.text, ...(s.layout === "liste" ? (s.items ?? []) : [])].filter(Boolean).join(". ").slice(0, 300), preview: URL.createObjectURL(b) });
      }
      setMedia(out);
    });

  const prepareVideo = () =>
    run(async () => {
      setBusy("Video hazırlanıyor %0");
      abort.current = new AbortController();
      const { renderVideo } = await import("@/lib/social-video");
      const { video, cover } = await renderVideo(spec, (r) => setBusy(`Video hazırlanıyor %${Math.round(r * 100)}`), abort.current.signal);
      setBusy("Video yükleniyor…");
      const coverId = await upload(cover, "kapak.jpg");
      setMedia([{ type: "video", assetId: await upload(video, "video.mp4"), coverId, preview: URL.createObjectURL(video) }]);
    });

  const addFiles = (files: FileList | null) =>
    run(async () => {
      const list = Array.from(files ?? []);
      if (!list.length) return;
      const videos = list.filter((f) => f.type === "video/mp4");
      if (videos.length) {
        if (list.length > 1) throw new Error("Tek bir video ya da en fazla 10 fotoğraf seçin.");
        setBusy("Video yükleniyor…");
        const preview = URL.createObjectURL(videos[0]);
        const cover = await coverOf(preview);
        const coverId = cover ? await upload(cover, "kapak.jpg") : undefined;
        setMedia([{ type: "video", assetId: await upload(videos[0], videos[0].name), coverId, preview }]);
        return;
      }
      if (list.length > 10) throw new Error("En fazla 10 fotoğraf seçin.");
      const out: Uploaded[] = [];
      for (const [i, f] of list.entries()) {
        if (!f.type.startsWith("image/")) throw new Error("Yalnızca fotoğraf ya da MP4 video seçin.");
        setBusy(`Yükleniyor ${i + 1}/${list.length}…`);
        const r = await resizeTo(f, 1440, 0.88);
        const ratio = r.w / r.h;
        if (ratio < 0.79 || ratio > 1.92) throw new Error(`"${f.name}" çok uzun ya da çok geniş. Instagram 4:5 ile 1,91:1 arası oranları kabul eder.`);
        out.push({ type: "image", assetId: await upload(r.file, f.name), preview: URL.createObjectURL(r.file) });
      }
      setMedia(out);
    });

  const addOwnPhoto = (f: File | undefined) =>
    run(async () => {
      if (!f) return;
      const url = URL.createObjectURL((await resizeTo(f, 1920, 0.9)).file);
      setOwnPhotos((p) => [...p, url]);
      patch({ photo: url });
    });

  const needsPhoto = slide.layout === "foto" || slide.layout === "kart";
  return (
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(300px,380px)_minmax(0,1fr)]">
      <Card className="space-y-5 p-5">
        <div className="grid grid-cols-3 gap-1 rounded-2xl bg-powder-50 p-1" role="group" aria-label="İçerik türü">
          {([["gorsel", "Görsel", "Image"], ["video", "Video", "Video"], ["dosya", "Dosyam", "Upload"]] as const).map(([k, l, icon]) => (
            <button key={k} type="button" disabled={!!busy} aria-pressed={mode === k} onClick={() => changeMode(k)} className={cn("flex items-center justify-center gap-1.5 rounded-xl px-2 py-2 text-sm font-semibold", mode === k ? "bg-white text-brand shadow-sm" : "text-ink")}><Icon name={icon} className="size-4" />{l}</button>
          ))}
        </div>

        {mode === "dosya" ? (
          <div>
            <label className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-line px-4 py-10 text-center hover:border-brand has-[:focus-visible]:border-brand">
              <Icon name="Upload" className="size-7 text-brand" />
              <span className="font-semibold">Fotoğraf ya da video seçin</span>
              <span className="text-sm text-muted">En fazla 10 fotoğraf ya da 45 MB&apos;a kadar tek MP4 video</span>
              <input type="file" accept="image/jpeg,image/png,image/webp,video/mp4" multiple disabled={!!busy} onChange={(e) => { void addFiles(e.target.files); e.target.value = ""; }} className="sr-only" />
            </label>
          </div>
        ) : (
          <fieldset disabled={!!busy} className="space-y-5">
            <div>
              <Label>{mode === "video" ? "Sahneler" : "Sayfalar"}</Label>
              <div className="flex flex-wrap gap-2">
                {slides.map((s, i) => (
                  <button key={s.key} type="button" aria-pressed={s.key === slide.key} onClick={() => { setCurrent(s.key); setPlaying(false); }} className={cn("grid size-10 place-items-center rounded-xl border text-sm font-bold", s.key === slide.key ? "border-brand bg-brand text-white" : "border-line bg-white hover:border-brand")}>{i + 1}</button>
                ))}
                {slides.length < 10 && (
                  <button type="button" aria-label="Sayfa ekle" onClick={() => { const key = nextKey.current++; touch(); setSlides([...slides.slice(0, index + 1), { key, layout: "kart", photo: "nikah-masasi", title: "Yeni başlık", text: "" }, ...slides.slice(index + 1)]); setCurrent(key); }} className="grid size-10 place-items-center rounded-xl border border-dashed border-brand/50 text-brand hover:bg-powder-50"><Icon name="Plus" className="size-4" /></button>
                )}
              </div>
              <div className="mt-2 flex gap-1">
                <button type="button" aria-label="Öne al" disabled={index === 0} onClick={() => { touch(); setSlides(slides.map((s, i) => (i === index - 1 ? slides[index] : i === index ? slides[index - 1] : s))); }} className={buttonClass("ghost", "sm", "px-2")}><Icon name="ChevronLeft" className="size-4" /></button>
                <button type="button" aria-label="Arkaya al" disabled={index === slides.length - 1} onClick={() => { touch(); setSlides(slides.map((s, i) => (i === index + 1 ? slides[index] : i === index ? slides[index + 1] : s))); }} className={buttonClass("ghost", "sm", "px-2")}><Icon name="ChevronRight" className="size-4" /></button>
                <button type="button" disabled={slides.length === 1} onClick={() => { touch(); const rest = slides.filter((s) => s.key !== slide.key); setSlides(rest); setCurrent(rest[Math.max(0, index - 1)].key); }} className={buttonClass("ghost", "sm")}><Icon name="Trash2" className="size-4" /> Sil</button>
              </div>
            </div>
            <div>
              <Label>Tasarım</Label>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(STUDIO_LAYOUTS) as StudioLayout[]).map((k) => (
                  <button key={k} type="button" aria-pressed={slide.layout === k} onClick={() => patch({ layout: k, ...(k === "liste" && !slide.items?.length ? { items: ["Birinci madde", "İkinci madde", "Üçüncü madde"] } : {}), ...((k === "foto" || k === "kart") && !slide.photo ? { photo: "kir-dugunu" } : {}) })} className={cn("rounded-xl border px-3 py-2 text-left", slide.layout === k ? "border-brand bg-powder-50" : "border-line hover:border-brand")}><span className="block text-sm font-semibold">{STUDIO_LAYOUTS[k].label}</span><span className="block text-xs text-muted">{STUDIO_LAYOUTS[k].hint}</span></button>
                ))}
              </div>
            </div>
            {needsPhoto && (
              <div>
                <Label>Fotoğraf</Label>
                <div className="grid max-h-52 grid-cols-4 gap-2 overflow-y-auto pr-1 sm:grid-cols-5">
                  <label title="Kendi fotoğrafınızı ekleyin" className="grid aspect-square cursor-pointer place-items-center rounded-xl border border-dashed border-brand/50 text-brand hover:bg-powder-50"><Icon name="ImagePlus" className="size-5" /><span className="sr-only">Kendi fotoğrafınızı ekleyin</span><input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => { void addOwnPhoto(e.target.files?.[0]); e.target.value = ""; }} /></label>
                  {[...ownPhotos.map((u) => [u, u, "Kendi fotoğrafınız"]), ...Object.entries(STUDIO_PHOTOS).map(([k, l]) => [k, `/sosyal/foto/kucuk/${k}.jpg`, l])].map(([k, src, l]) => (
                    <button key={k} type="button" title={l} aria-label={l} aria-pressed={slide.photo === k} onClick={() => patch({ photo: k })} className={cn("aspect-square overflow-hidden rounded-xl", slide.photo === k && "ring-3 ring-brand")}><img src={src} alt="" loading="lazy" className="size-full object-cover" /></button>
                  ))}
                </div>
              </div>
            )}
            {slide.layout !== "kapanis" && slide.layout !== "liste" && <div><Label htmlFor="s-eyebrow" hint="(isteğe bağlı)">Küçük etiket</Label><Input id="s-eyebrow" maxLength={40} value={slide.eyebrow ?? ""} onChange={(e) => patch({ eyebrow: e.target.value })} /></div>}
            <div><Label htmlFor="s-title">Başlık</Label><Textarea id="s-title" rows={2} maxLength={140} value={slide.title} onChange={(e) => patch({ title: e.target.value })} /></div>
            {slide.layout === "liste" ? (
              <div><Label htmlFor="s-items" hint="(her satıra bir tane, en fazla 7)">Maddeler</Label><Textarea id="s-items" rows={6} maxLength={900} value={(slide.items ?? []).join("\n")} onChange={(e) => patch({ items: e.target.value.split("\n").slice(0, 7) })} /></div>
            ) : (
              <div><Label htmlFor="s-text" hint="(isteğe bağlı)">Açıklama</Label><Textarea id="s-text" rows={3} maxLength={260} value={slide.text ?? ""} onChange={(e) => patch({ text: e.target.value })} /></div>
            )}
            <div className={cn("grid gap-3", mode === "video" && "grid-cols-2")}>
              <div><Label htmlFor="s-size">Boyut</Label><select id="s-size" className={inputClass} value={size} onChange={(e) => { touch(); setSize(e.target.value as StudioSize); }}>{(Object.keys(STUDIO_SIZES) as StudioSize[]).filter((k) => mode === "video" || k !== "hikaye").map((k) => <option key={k} value={k}>{STUDIO_SIZES[k].label} · {STUDIO_SIZES[k].hint}</option>)}</select></div>
              {mode === "video" && <div><Label htmlFor="s-music">Müzik</Label><select id="s-music" className={inputClass} value={music} onChange={(e) => { touch(); setMusic(e.target.value as StudioMusic); }}>{Object.entries(STUDIO_MUSIC).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></div>}
            </div>
          </fieldset>
        )}
      </Card>

      <div className="space-y-3 xl:sticky xl:top-4">
        <div className="overflow-hidden rounded-3xl border border-line bg-powder shadow-[var(--shadow-card)]">
          {media[0]?.type === "video" ? (
            <video controls playsInline src={media[0].preview} className="max-h-[70vh] w-full bg-plum" />
          ) : mode === "dosya" ? (
            media.length ? <div className="flex snap-x snap-mandatory overflow-x-auto">{media.map((m) => <img key={m.assetId} src={m.preview} alt="" className="w-full shrink-0 snap-center" />)}</div> : <div className="grid aspect-[4/5] place-items-center text-sm text-muted">Dosyanız burada görünecek</div>
          ) : (
            <canvas ref={canvasRef} role="img" aria-label={`Önizleme: ${slide.title}`} className="mx-auto block max-h-[70vh] max-w-full" style={{ aspectRatio: `${STUDIO_SIZES[size].w}/${STUDIO_SIZES[size].h}` }} />
          )}
        </div>
        {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
        {busy ? (
          <div className="flex items-center justify-between gap-3 rounded-xl bg-powder-50 px-4 py-3 text-sm font-semibold text-plum" role="status">{busy}{busy.startsWith("Video hazırlanıyor") && <button type="button" onClick={() => abort.current?.abort()} className="text-brand hover:underline">İptal</button>}</div>
        ) : mode !== "dosya" && (
          <div className="flex flex-wrap gap-2">
            {mode === "video" && media.length === 0 && <Button type="button" variant="outline" onClick={() => setPlaying(!playing)}>{playing ? "Durdur" : "Oynat"}</Button>}
            <Button type="button" className="flex-1" onClick={() => void (mode === "video" ? prepareVideo() : prepareImages())} disabled={media.length > 0}>
              <Icon name={media.length ? "Check" : "WandSparkles"} className="size-4" /> {media.length ? "Hazır" : mode === "video" ? `Videoyu oluştur (${Math.round(studioDuration(spec))} sn)` : slides.length > 1 ? `${slides.length} görseli oluştur` : "Görseli oluştur"}
            </Button>
          </div>
        )}
        {mode === "video" && !media.length && <p className="text-xs text-muted">Video bilgisayarınızda oluşturulur ve ücretsizdir. Müzik, oluşturulan videoda duyulur.</p>}
      </div>

      <Card className="p-5">
        <ActionForm action={createSocialPost} className="space-y-4">
          <input type="hidden" name="media" value={JSON.stringify(media.map((m) => ({ type: m.type, assetId: m.assetId, coverId: m.coverId, alt: m.alt })))} />
          <CaptionFields key={kind === "video" ? "video" : "image"} kind={kind} />
          <label className="flex gap-2 text-sm"><input key={mode === "dosya" ? "dosya" : "studyo"} type="checkbox" name="aiMedia" defaultChecked={mode !== "dosya"} className="mt-0.5 size-4 shrink-0 accent-brand" /><span>Yapay zekâ ile üretilmiş görsel içeriyor <span className="text-muted">(stüdyodaki hazır fotoğraflar böyledir; platformlara bildirilir)</span></span></label>
          {media.length === 0 && <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">Kaydetmeden önce {mode === "video" ? "videoyu oluşturun" : mode === "dosya" ? "dosyanızı seçin" : "görseli oluşturun"}.</p>}
          <PublishButtons nextSlot={nextSlot} defaultAt={defaultAt} minAt={minAt} disabled={media.length === 0} />
          <Created />
        </ActionForm>
      </Card>
    </div>
  );
}
