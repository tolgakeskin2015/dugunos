"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ActionForm, Field, FormAlert, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { pickPhoto, submitPicks } from "@/server/actions/photo-proofs";

type Photo = { id: string; name: string; picked: boolean };

/** Kalp ile seçim: her dokunuş hemen kaydedilir, çift sayfayı kapatıp sonra devam edebilir. */
export function PhotoPicker({ token, base, photos, max, submitted, note }: { token: string; base: string; photos: Photo[]; max: number; submitted: boolean; note: string | null }) {
  const [picked, setPicked] = useState(() => new Set(photos.filter((p) => p.picked).map((p) => p.id)));
  const [only, setOnly] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const sendBox = useRef<HTMLDivElement>(null);
  const list = only ? photos.filter((p) => picked.has(p.id)) : photos;
  const at = open ? photos.findIndex((p) => p.id === open) : -1;
  const current = photos[at];

  async function toggle(id: string) {
    if (submitted) return;
    const on = !picked.has(id);
    if (on && picked.size >= max) return setError(`En fazla ${max} fotoğraf seçebilirsiniz. Yeni seçim için birini çıkarın.`);
    setError("");
    const flip = (add: boolean) => setPicked((s) => { const n = new Set(s); if (add) n.add(id); else n.delete(id); return n; });
    flip(on);
    const r = await pickPhoto(token, id, on).catch(() => ({ error: "Bağlantı sorunu, seçiminiz kaydedilemedi. Yeniden dokunun." }));
    if ("error" in r) {
      flip(!on);
      setError(r.error);
    }
  }
  const move = useCallback((d: number) => setOpen((id) => { const i = photos.findIndex((p) => p.id === id); return photos[i + d]?.id ?? id; }), [photos]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  useEffect(() => {
    if (sending) sendBox.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [sending]);

  const heart = (p: Photo, big = false) => {
    const on = picked.has(p.id);
    return (
      <button type="button" onClick={() => void toggle(p.id)} disabled={submitted} aria-pressed={on} aria-label={`${p.name}: ${on ? "seçimden çıkar" : "seç"}`} className={cn("grid place-items-center rounded-full shadow-md", big ? "size-14" : "size-11", on ? "bg-brand text-white" : "bg-white/95 text-plum", submitted && !on && "hidden")}>
        <Icon name="Heart" className={cn(big ? "size-7" : "size-5", on && "fill-current")} />
      </button>
    );
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-semibold text-plum">Albüm fotoğraflarınızı seçin</h2>
          <p className="text-sm text-muted">{submitted ? "Seçiminiz fotoğrafçınıza iletildi. Değişiklik için fotoğrafçınıza yazın." : `Beğendiğiniz fotoğrafın kalbine dokunun. En fazla ${max} fotoğraf seçebilirsiniz; seçimleriniz kendiliğinden kaydedilir.`}</p>
          {submitted && note && <p className="mt-1 text-sm">Notunuz: {note}</p>}
        </div>
        <div className="flex gap-2 text-sm font-semibold">
          {[false, true].map((v) => <button key={String(v)} type="button" onClick={() => setOnly(v)} aria-pressed={only === v} className={cn("rounded-full px-4 py-2", only === v ? "brand-gradient text-white" : "bg-white ring-1 ring-line")}>{v ? `Seçtiklerim (${picked.size})` : `Hepsi (${photos.length})`}</button>)}
        </div>
      </div>
      {list.length === 0 && <p className="py-10 text-center text-muted">Henüz fotoğraf seçmediniz.</p>}
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4">
        {list.map((p) => (
          <li key={p.id} className={cn("relative overflow-hidden rounded-xl bg-stone-100", picked.has(p.id) && "ring-3 ring-brand")}>
            <button type="button" onClick={() => { setError(""); setOpen(p.id); }} className="block w-full" aria-label={`${p.name} fotoğrafını büyüt`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${base}/${p.id}?k=1`} alt="" loading="lazy" className="aspect-square w-full object-cover" />
            </button>
            <span className="absolute right-2 bottom-2">{heart(p)}</span>
          </li>
        ))}
      </ul>

      <dialog ref={dialog} onClose={() => setOpen(null)} onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }} aria-label="Fotoğraf" className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white">
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between p-3 text-sm"><span>{at + 1} / {photos.length}</span><button type="button" onClick={() => setOpen(null)} aria-label="Kapat" className="grid size-11 place-items-center rounded-full bg-white/10"><Icon name="X" /></button></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={current.id} src={`${base}/${current.id}`} alt={current.name} className="min-h-0 w-full flex-1 object-contain" />
            <div className="flex items-center justify-center gap-6 p-4 pb-6">
              <button type="button" onClick={() => move(-1)} disabled={at === 0} aria-label="Önceki" className="grid size-12 place-items-center rounded-full bg-white/10 disabled:opacity-30"><Icon name="ChevronLeft" /></button>
              {heart(current, true)}
              <button type="button" onClick={() => move(1)} disabled={at === photos.length - 1} aria-label="Sonraki" className="grid size-12 place-items-center rounded-full bg-white/10 disabled:opacity-30"><Icon name="ChevronRight" /></button>
            </div>
            {error && <p role="alert" className="px-4 pb-4 text-center text-sm text-powder">{error}</p>}
          </div>
        )}
      </dialog>

      {!submitted && (
        <>
          {sending && (
            <div ref={sendBox} className="mx-auto max-w-xl rounded-2xl bg-white p-5 ring-1 ring-line">
              <ActionForm action={submitPicks} keepValues className="space-y-3">
                <input type="hidden" name="token" value={token} />
                <p className="font-semibold text-ink">{picked.size} fotoğraf gönderilecek</p>
                <p className="text-sm text-muted">Gönderdikten sonra seçiminizi değiştiremezsiniz.</p>
                <Field label="Fotoğrafçınıza not" name="note" hint="isteğe bağlı"><Textarea name="note" rows={3} maxLength={1000} placeholder="Kapakta sahildeki fotoğraf olsun." /></Field>
                <FormAlert />
                <SubmitButton pendingText="Gönderiliyor…">Seçimimi gönder</SubmitButton>
              </ActionForm>
            </div>
          )}
          <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white/95 px-4 py-3 backdrop-blur">
            {error && !open && <p role="alert" className="mx-auto mb-2 max-w-6xl text-sm text-red-700">{error}</p>}
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
              <p className="text-sm"><span className="text-lg font-bold text-brand">{picked.size}</span> / {max} seçildi</p>
              <button type="button" disabled={!picked.size} onClick={() => setSending(true)} className="brand-gradient rounded-full px-5 py-3 text-sm font-semibold text-white disabled:opacity-40">Seçimi tamamla</button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
