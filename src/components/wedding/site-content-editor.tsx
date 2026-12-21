"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/button";
import { inputClass } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { INFO_IDEAS, LIMITS, MEMORY_IDEAS, QUIZ_IDEAS, ROLE_IDEAS, completion, type SiteContent, type SitePhoto } from "@/lib/site-content";
import { saveSiteContent } from "@/server/actions/site-content";
import { PHOTO_ACCEPT, uploadPhoto } from "./upload-photos";

const url = (id: string) => `/panel/gorsel/${id}`;
const newKey = () => crypto.randomUUID().slice(0, 13);
type ListKey = "memories" | "gallery" | "party" | "info" | "quiz";
type SaveState = "idle" | "dirty" | "saving" | "saved" | "error" | "conflict";

const move = <X,>(list: X[], i: number, by: number) => {
  const j = i + by;
  if (j < 0 || j >= list.length) return list;
  const out = [...list];
  [out[i], out[j]] = [out[j], out[i]];
  return out;
};

/** Düğün sitesinin içerik düzenleyicisi. Değişiklikler kendiliğinden kaydedilir. */
export function SiteContentEditor({ initial, rev: initialRev }: { initial: SiteContent; rev: number }) {
  const [c, setC] = useState(initial);
  const [status, setStatus] = useState<SaveState>("idle");
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<string | null>(null);
  const rev = useRef(initialRev);
  const latest = useRef(initial);
  const busy = useRef(false);
  const conflict = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /** Son hâli kaydeder; kayıt sürerken yapılan değişiklikler ardından yeniden kaydedilir. */
  const flush = async () => {
    if (busy.current || conflict.current) return;
    busy.current = true;
    const sending = latest.current;
    setStatus("saving");
    try {
      const r = await saveSiteContent({ rev: rev.current, content: sending });
      if ("error" in r) {
        conflict.current = !!r.conflict;
        setError(r.error);
        setStatus(r.conflict ? "conflict" : "error");
      } else {
        rev.current = r.rev;
        setError(null);
        setStatus(latest.current === sending ? "saved" : "dirty");
      }
    } catch {
      setError("Bağlantı kurulamadı; değişiklikler henüz kaydedilmedi.");
      setStatus("error");
    } finally {
      busy.current = false;
      if (latest.current !== sending) schedule();
    }
  };
  const schedule = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(flush, 1000);
  };
  const update = (fn: (x: SiteContent) => SiteContent) => {
    const next = fn(latest.current);
    latest.current = next;
    setC(next);
    if (conflict.current) return; // diğer cihazdaki kayıt ezilmesin; sayfa yenilenmeli
    setStatus("dirty");
    schedule();
  };
  const patch = (k: ListKey, i: number, p: object) => update((x) => ({ ...x, [k]: x[k].map((it, n) => (n === i ? { ...it, ...p } : it)) }));
  const remove = (k: ListKey, i: number) => update((x) => ({ ...x, [k]: x[k].filter((_, n) => n !== i) }));
  const shift = (k: ListKey, i: number, by: number) => update((x) => ({ ...x, [k]: move<unknown>(x[k], i, by) }));

  useEffect(() => {
    if (status !== "dirty" && status !== "saving" && status !== "error") return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [status]);

  const uploadMany = async (files: File[], each: (p: SitePhoto) => void) => {
    setError(null);
    try {
      for (const [n, f] of files.entries()) {
        setProgress(files.length > 1 ? `Fotoğraflar yükleniyor: ${n + 1} / ${files.length}` : "Fotoğraf yükleniyor…");
        each(await uploadPhoto(f, "site_photo"));
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Fotoğraf yüklenemedi.");
    } finally {
      setProgress(null);
    }
  };
  const uploading = progress !== null;
  const done = completion(c);

  return (
    <div className="space-y-5">
      <div className="sticky top-[72px] z-10 rounded-2xl border border-line bg-white/95 p-4 shadow-card backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-semibold text-ink">Siteniz %{done.percent} hazır</p>
          <p aria-live="polite" className={`text-sm ${status === "error" || error ? "text-red-700" : "text-muted"}`}>
            {progress ?? error ?? { idle: "Değişiklikler kendiliğinden kaydedilir", dirty: "Kaydediliyor…", saving: "Kaydediliyor…", saved: "Tüm değişiklikler kaydedildi", error: "", conflict: "" }[status]}
            {status === "error" && !uploading && <button type="button" onClick={flush} className="ml-2 font-semibold underline">Tekrar dene</button>}
          </p>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-powder"><div className="h-full rounded-full bg-brand transition-all" style={{ width: `${done.percent}%` }} /></div>
        <ul className="mt-3 flex gap-2 overflow-x-auto text-xs">
          {done.steps.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className={`flex items-center gap-1 rounded-full px-3 py-1.5 font-medium whitespace-nowrap ${s.done ? "bg-green-50 text-success" : "bg-ivory text-ink hover:bg-powder-50"}`}><Icon name={s.done ? "CheckCircle2" : "Circle"} className="size-3.5" />{s.label}</a></li>
          ))}
        </ul>
      </div>

      <Section id="kapak" icon="Image" title="Kapak fotoğrafı" text="Sitenin açılışında tam ekran görünür. Yatay ya da dikey, ikinizin birlikte olduğu net bir fotoğraf seçin.">
        {c.cover ? (
          <div className="grid gap-4 sm:grid-cols-[1fr_200px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url(c.cover.id)} alt="Kapak fotoğrafı" className="aspect-video w-full rounded-2xl object-cover" style={{ objectPosition: `50% ${c.coverY}%` }} />
            <div className="space-y-4">
              <label className="block text-sm font-medium text-ink">Görünen bölüm
                <input type="range" min={0} max={100} value={c.coverY} onChange={(e) => update((x) => ({ ...x, coverY: Number(e.target.value) }))} className="mt-2 w-full accent-brand" aria-label="Kapakta görünen bölüm (üst – alt)" />
                <span className="flex justify-between text-xs font-normal text-muted"><span>Üst</span><span>Alt</span></span>
              </label>
              <PhotoButton label="Değiştir" disabled={uploading} onFiles={(f) => uploadMany(f, (p) => update((x) => ({ ...x, cover: p })))} />
              <button type="button" onClick={() => update((x) => ({ ...x, cover: null }))} className="block text-sm font-medium text-muted hover:text-red-700">Kapağı kaldır</button>
            </div>
          </div>
        ) : (
          <DropArea label="Kapak fotoğrafı yükle" disabled={uploading} onFiles={(f) => uploadMany(f, (p) => update((x) => ({ ...x, cover: p })))} />
        )}
      </Section>

      <Section id="anilar" icon="Heart" title="Anılarımız" count={`${c.memories.length}/${LIMITS.memories}`} text="Tanıştığınız günden bugüne, sırayla. Her anıya bir fotoğraf ve birkaç cümle eklemeniz yeterli. Aşağıdaki önerilere dokunarak başlayın.">
        <ul className="space-y-4">
          {c.memories.map((m, i) => (
            <Row key={m.key} name={m.title || `${i + 1}. anı`} i={i} n={c.memories.length} onMove={(by) => shift("memories", i, by)} onRemove={() => remove("memories", i)}>
              <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
                <PhotoSlot photo={m.photo} disabled={uploading} label="Fotoğraf ekle" onFiles={(f) => uploadMany(f, (p) => update((x) => ({ ...x, memories: x.memories.map((it) => (it.key === m.key ? { ...it, photo: p } : it)) })))} onClear={() => patch("memories", i, { photo: null })} />
                <div className="grid content-start gap-3 sm:grid-cols-[1fr_180px]">
                  <Text label="Başlık" value={m.title} max={80} onChange={(v) => patch("memories", i, { title: v })} />
                  <Text label="Ne zaman?" value={m.date} max={40} placeholder="ör. Mayıs 2022" onChange={(v) => patch("memories", i, { date: v })} />
                  <Text area label="Anınız" className="sm:col-span-2" value={m.text} max={800} placeholder={MEMORY_IDEAS.find((x) => x.title === m.title)?.hint ?? "O günü kısaca anlatın…"} onChange={(v) => patch("memories", i, { text: v })} />
                </div>
              </div>
            </Row>
          ))}
        </ul>
        <Ideas
          full={c.memories.length >= LIMITS.memories}
          items={MEMORY_IDEAS.map((x) => x.title).filter((t) => !c.memories.some((m) => m.title === t))}
          own="Kendi anım"
          onPick={(title) => update((x) => ({ ...x, memories: [...x.memories, { key: newKey(), title, date: "", text: "", photo: null }] }))}
        />
      </Section>

      <Section id="galeri" icon="ImagePlus" title="Fotoğraf galerisi" count={`${c.gallery.length}/${LIMITS.gallery}`} text="Birden fazla fotoğrafı aynı anda seçebilirsiniz. Fotoğraflar yüklenirken web için küçültülür, konum bilgisi silinir.">
        {c.gallery.length < LIMITS.gallery && (
          <DropArea
            multiple
            label="Fotoğrafları seç"
            disabled={uploading}
            onFiles={(f) => uploadMany(f.slice(0, LIMITS.gallery - c.gallery.length), (p) => update((x) => (x.gallery.length >= LIMITS.gallery ? x : { ...x, gallery: [...x.gallery, { key: newKey(), photo: p, caption: "" }] })))}
          />
        )}
        {c.gallery.length > 0 && (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {c.gallery.map((g, i) => (
              <li key={g.key} className="overflow-hidden rounded-2xl border border-line bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url(g.photo.thumb)} alt={g.caption || `${i + 1}. fotoğraf`} loading="lazy" className="aspect-square w-full object-cover" />
                <div className="p-2">
                  <input value={g.caption} maxLength={120} onChange={(e) => patch("gallery", i, { caption: e.target.value })} placeholder="Açıklama (isteğe bağlı)" aria-label={`${i + 1}. fotoğrafın açıklaması`} className="w-full rounded-lg border border-transparent bg-ivory px-2 py-1.5 text-sm focus:border-brand focus:outline-none" />
                  <div className="mt-1 flex items-center justify-between">
                    <span className="flex">
                      <IconBtn icon="ChevronLeft" label={`${i + 1}. fotoğrafı öne al`} disabled={i === 0} onClick={() => shift("gallery", i, -1)} />
                      <IconBtn icon="ChevronRight" label={`${i + 1}. fotoğrafı arkaya al`} disabled={i === c.gallery.length - 1} onClick={() => shift("gallery", i, 1)} />
                    </span>
                    <span className="flex">
                      <IconBtn icon="Star" label="Kapak yap" onClick={() => update((x) => ({ ...x, cover: g.photo }))} />
                      <IconBtn icon="Trash2" label={`${i + 1}. fotoğrafı sil`} onClick={() => remove("gallery", i)} />
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section id="ekip" icon="UsersRound" title="Ailemiz ve ekibimiz" count={`${c.party.length}/${LIMITS.party}`} text="Anne babalar, şahitler, nedimeler, sağdıç… Misafirleriniz kimin kim olduğunu görsün. Adını ve fotoğrafını ekleyeceğiniz kişilerin onayını alın.">
        <ul className="grid gap-4 lg:grid-cols-2">
          {c.party.map((p, i) => (
            <Row key={p.key} name={p.name || p.role || `${i + 1}. kişi`} i={i} n={c.party.length} onMove={(by) => shift("party", i, by)} onRemove={() => remove("party", i)}>
              <div className="grid grid-cols-[96px_1fr] gap-4">
                <PhotoSlot round photo={p.photo} disabled={uploading} label="Fotoğraf" onFiles={(f) => uploadMany(f, (ph) => update((x) => ({ ...x, party: x.party.map((it) => (it.key === p.key ? { ...it, photo: ph } : it)) })))} onClear={() => patch("party", i, { photo: null })} />
                <div className="grid content-start gap-3">
                  <Text label="Adı" value={p.name} max={80} onChange={(v) => patch("party", i, { name: v })} />
                  <Text label="Kim?" value={p.role} max={60} onChange={(v) => patch("party", i, { role: v })} />
                  <Text label="Kısa not (isteğe bağlı)" value={p.note} max={300} placeholder="ör. Lise yıllarından beri en yakın arkadaşım" onChange={(v) => patch("party", i, { note: v })} />
                </div>
              </div>
            </Row>
          ))}
        </ul>
        <Ideas full={c.party.length >= LIMITS.party} items={[...ROLE_IDEAS]} own="Başka biri" onPick={(role) => update((x) => ({ ...x, party: [...x.party, { key: newKey(), name: "", role, note: "", photo: null }] }))} />
      </Section>

      <Section id="bilgi" icon="Info" title="Misafir bilgileri" count={`${c.info.length}/${LIMITS.info}`} text="Misafirlerin en çok sorduğu şeyleri baştan yazın; telefonunuz daha az çalsın.">
        <ul className="space-y-4">
          {c.info.map((x0, i) => (
            <Row key={x0.key} name={x0.title || `${i + 1}. bilgi`} i={i} n={c.info.length} onMove={(by) => shift("info", i, by)} onRemove={() => remove("info", i)}>
              <div className="grid gap-3">
                <Text label="Konu" value={x0.title} max={100} onChange={(v) => patch("info", i, { title: v })} />
                <Text area label="Açıklama" value={x0.text} max={800} placeholder={INFO_IDEAS.find((y) => y.title === x0.title)?.hint} onChange={(v) => patch("info", i, { text: v })} />
              </div>
            </Row>
          ))}
        </ul>
        <Ideas full={c.info.length >= LIMITS.info} items={INFO_IDEAS.map((x) => x.title).filter((t) => !c.info.some((y) => y.title === t))} own="Başka bir konu" onPick={(title) => update((x) => ({ ...x, info: [...x.info, { key: newKey(), title, text: "" }] }))} />
      </Section>

      <Section id="oyun" icon="Sparkles" title="Bizi ne kadar tanıyorsunuz?" count={`${c.quiz.length}/${LIMITS.quiz}`} text="Misafirleriniz soruyu görür, tahmin eder, sonra karta dokunup cevabınızı açar.">
        <ul className="grid gap-4 lg:grid-cols-2">
          {c.quiz.map((q, i) => (
            <Row key={q.key} name={q.q || `${i + 1}. soru`} i={i} n={c.quiz.length} onMove={(by) => shift("quiz", i, by)} onRemove={() => remove("quiz", i)}>
              <div className="grid gap-3">
                <Text label="Soru" value={q.q} max={140} onChange={(v) => patch("quiz", i, { q: v })} />
                <Text label="Cevabınız" value={q.a} max={200} onChange={(v) => patch("quiz", i, { a: v })} />
              </div>
            </Row>
          ))}
        </ul>
        <Ideas full={c.quiz.length >= LIMITS.quiz} items={QUIZ_IDEAS.filter((t) => !c.quiz.some((y) => y.q === t))} own="Kendi sorumuz" onPick={(q) => update((x) => ({ ...x, quiz: [...x.quiz, { key: newKey(), q, a: "" }] }))} />
      </Section>

      <Section id="gizlilik" icon="Shield" title="Kimler görsün?">
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" checked={c.guestsOnly} onChange={(e) => update((x) => ({ ...x, guestsOnly: e.target.checked }))} className="mt-1 size-4 accent-brand" />
          <span>Anılar, galeri, ekip ve oyunu yalnızca <strong>kişiye özel davetiye bağlantısını</strong> açan misafirlerim görsün. <span className="text-muted">Kapalıyken genel site adresini bilen herkes bu bölümleri görebilir. Kapak fotoğrafı ve misafir bilgileri her iki durumda da görünür. Siteniz arama motorlarında listelenmez.</span></span>
        </label>
      </Section>
    </div>
  );
}

function Section({ id, icon, title, text, count, children }: { id: string; icon: string; title: string; text?: string; count?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-52 rounded-2xl border border-line bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-ink"><Icon name={icon} className="size-5 text-brand" />{title}</h2>
        {count && <span className="text-xs text-muted tabular-nums">{count}</span>}
      </div>
      {text && <p className="mt-1 max-w-2xl text-sm text-muted">{text}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Row({ name, i, n, onMove, onRemove, children }: { name: string; i: number; n: number; onMove: (by: number) => void; onRemove: () => void; children: ReactNode }) {
  return (
    <li className="rounded-2xl border border-line bg-ivory p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="truncate text-sm font-semibold text-ink">{name}</p>
        <span className="flex shrink-0">
          <IconBtn icon="ArrowUp" label={`${name}: yukarı taşı`} disabled={i === 0} onClick={() => onMove(-1)} />
          <IconBtn icon="ArrowDown" label={`${name}: aşağı taşı`} disabled={i === n - 1} onClick={() => onMove(1)} />
          <IconBtn icon="Trash2" label={`${name}: sil`} onClick={onRemove} />
        </span>
      </div>
      {children}
    </li>
  );
}

function IconBtn({ icon, label, onClick, disabled }: { icon: string; label: string; onClick: () => void; disabled?: boolean }) {
  return <button type="button" onClick={onClick} disabled={disabled} aria-label={label} title={label} className="grid size-9 place-items-center rounded-full text-muted hover:bg-powder-50 hover:text-brand disabled:opacity-30"><Icon name={icon} className="size-4" /></button>;
}

function Text({ label, value, max, onChange, placeholder, area, className }: { label: string; value: string; max: number; onChange: (v: string) => void; placeholder?: string; area?: boolean; className?: string }) {
  const props = { value, maxLength: max, placeholder, onChange: (e: { target: { value: string } }) => onChange(e.target.value), className: inputClass };
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="mb-1 block text-sm font-medium text-ink">{label}</span>
      {area ? <textarea rows={4} {...props} /> : <input {...props} />}
    </label>
  );
}

function Ideas({ items, own, onPick, full }: { items: string[]; own: string; onPick: (v: string) => void; full: boolean }) {
  if (full) return <p className="mt-4 text-sm text-muted">Bu bölümde en fazla sayıya ulaştınız.</p>;
  const cls = "inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium";
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((t) => <button key={t} type="button" onClick={() => onPick(t)} className={`${cls} bg-powder-50 text-brand hover:bg-powder`}><Icon name="Plus" className="size-3.5" />{t}</button>)}
      <button type="button" onClick={() => onPick("")} className={`${cls} border border-dashed border-brand/40 text-brand hover:bg-powder-50`}><Icon name="PenLine" className="size-3.5" />{own}</button>
    </div>
  );
}

function useFilePick(onFiles: (f: File[]) => void) {
  return (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (f.length) onFiles(f);
  };
}

export function PhotoButton({ label, onFiles, disabled }: { label: string; onFiles: (f: File[]) => void; disabled?: boolean }) {
  const pick = useFilePick(onFiles);
  return (
    <label className={`${buttonClass("soft", "sm")} cursor-pointer focus-within:outline-2 focus-within:outline-brand ${disabled ? "pointer-events-none opacity-50" : ""}`}>
      <Icon name="Upload" className="size-4" />{label}
      <input type="file" accept={PHOTO_ACCEPT} disabled={disabled} onChange={pick} className="sr-only" />
    </label>
  );
}

function DropArea({ label, onFiles, multiple, disabled }: { label: string; onFiles: (f: File[]) => void; multiple?: boolean; disabled?: boolean }) {
  const pick = useFilePick(onFiles);
  const [over, setOver] = useState(false);
  return (
    <label
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const f = Array.from(e.dataTransfer.files).filter((x) => x.type.startsWith("image/"));
        if (f.length && !disabled) onFiles(multiple ? f : f.slice(0, 1));
      }}
      className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-10 text-center focus-within:border-brand ${over ? "border-brand bg-powder" : "border-brand/25 bg-powder-50 hover:border-brand/50"} ${disabled ? "pointer-events-none opacity-60" : ""}`}
    >
      <Icon name="ImagePlus" className="size-8 text-brand" />
      <span className="font-semibold text-brand">{label}</span>
      <span className="text-xs text-muted">JPG, PNG veya WEBP · sürükleyip bırakabilirsiniz</span>
      <input type="file" accept={PHOTO_ACCEPT} multiple={multiple} disabled={disabled} onChange={pick} className="sr-only" />
    </label>
  );
}

function PhotoSlot({ photo, label, onFiles, onClear, round, disabled }: { photo: SitePhoto | null; label: string; onFiles: (f: File[]) => void; onClear: () => void; round?: boolean; disabled?: boolean }) {
  const pick = useFilePick(onFiles);
  const shape = round ? "rounded-full aspect-square" : "rounded-2xl aspect-4/3";
  return (
    <div className="text-center">
      <label className={`relative block w-full cursor-pointer overflow-hidden border border-dashed border-brand/30 bg-white focus-within:border-brand ${shape} ${disabled ? "pointer-events-none opacity-60" : ""}`}>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url(photo.thumb)} alt="" className="size-full object-cover" />
        ) : (
          <span className="flex size-full flex-col items-center justify-center gap-1 text-xs font-semibold text-brand"><Icon name="ImagePlus" className="size-6" />{label}</span>
        )}
        <input type="file" accept={PHOTO_ACCEPT} disabled={disabled} onChange={pick} className="sr-only" aria-label={photo ? "Fotoğrafı değiştir" : label} />
      </label>
      {photo && <button type="button" onClick={onClear} className="mt-1 text-xs text-muted hover:text-red-700">Kaldır</button>}
    </div>
  );
}
