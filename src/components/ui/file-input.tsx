"use client";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { inputClass } from "./form";
import { requestUploadUrl } from "@/server/actions/uploads";
import { shrinkImage } from "@/lib/client-image";

type Staged = { ticket: string; name: string };

/**
 * Dosya alanı. direct=true iken (canlı ortam, nesne depolama) dosyalar seçildiği anda doğrudan depolamaya
 * yüklenir ve forma yalnızca imzalı bilet eklenir; böylece sunucunun istek boyutu sınırına takılmaz.
 * Yükleme bitmeden form gönderilmez.
 */
/** max: fazla dosya seçilirse ilk `max` tanesi alınır ve kişiye hemen söylenir (yalnızca direct=true iken). */
/** optimize=true: fotoğraflar yüklenmeden önce tarayıcıda web boyutuna küçültülür (belgelerde kullanmayın). */
export function FileInput({ name, direct, optimize, max, className, ...props }: Omit<React.ComponentProps<"input">, "type" | "max"> & { name: string; direct?: boolean; optimize?: boolean; max?: number }) {
  const ref = useRef<HTMLInputElement>(null);
  const [staged, setStaged] = useState<Staged[]>([]);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const form = ref.current?.form;
    if (!form || !direct) return;
    const block = (e: Event) => {
      if (busy) {
        e.preventDefault();
        e.stopImmediatePropagation();
        setError("Dosyalar yükleniyor, lütfen bekleyin…");
      }
    };
    form.addEventListener("submit", block, true);
    return () => form.removeEventListener("submit", block, true);
  }, [busy, direct]);

  if (!direct) return <input {...props} type="file" name={name} id={props.id ?? name} className={cn(inputClass, className)} />;

  return (
    <div>
      <input
        {...props}
        ref={ref}
        type="file"
        id={props.id ?? name}
        // Ad verilmez: dosyanın kendisi forma eklenmez, yalnızca bilet gönderilir
        required={props.required && staged.length === 0}
        className={cn(inputClass, className)}
        onChange={async (e) => {
          const picked = Array.from(e.currentTarget.files ?? []);
          const files = max ? picked.slice(0, max) : picked;
          setError(null);
          setNote(picked.length > files.length ? `${picked.length} dosya seçtiniz, en fazla ${max} dosya alınır. İlk ${max} dosya eklendi.` : null);
          setStaged([]);
          if (!files.length) return;
          setBusy(true);
          try {
            const out: Staged[] = [];
            for (const original of files) {
              const f = optimize ? await shrinkImage(original) : original;
              const r = await requestUploadUrl({ name: f.name, size: f.size, type: f.type });
              if ("error" in r) throw new Error(`${f.name}: ${r.error}`);
              const put = await fetch(r.url, { method: "PUT", body: f, headers: { "Content-Type": f.type } });
              if (!put.ok) throw new Error(`${f.name} yüklenemedi.`);
              out.push({ ticket: r.ticket, name: f.name });
            }
            setStaged(out);
          } catch (err) {
            setError(err instanceof Error ? err.message : "Yükleme başarısız.");
            if (ref.current) ref.current.value = "";
          } finally {
            setBusy(false);
          }
        }}
      />
      {staged.map((s) => <input key={s.ticket} type="hidden" name={`${name}__staged`} value={s.ticket} />)}
      <p className="mt-1 text-xs text-muted" aria-live="polite">
        {busy ? "Yükleniyor…" : error ? <span className="text-red-700">{error}</span> : staged.length ? note ?? `${staged.length} dosya yüklendi.` : null}
      </p>
    </div>
  );
}
