"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClass } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { resizeTo } from "@/lib/client-image";

const LANES = 3;

/** Fotoğrafları telefonda/bilgisayarda küçültüp birkaç koldan yükler. Asıl dosyalar sunucuya gitmez. */
export function ProofUploader({ proofId, kind, room }: { proofId: string; kind: "photo" | "album"; room: number }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [job, setJob] = useState<{ total: number; done: number; busy: boolean; failed: { file: File; why: string }[] } | null>(null);
  const [over, setOver] = useState(0);

  useEffect(() => {
    if (!job?.busy) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [job?.busy]);

  async function send(file: File) {
    let full: File, thumb: File;
    try {
      full = (await resizeTo(file, kind === "album" ? 1600 : 1200, 0.8)).file;
      thumb = (await resizeTo(file, 480, 0.74)).file;
    } catch {
      throw new Error("Açılamadı. JPG, PNG veya WEBP seçin.");
    }
    const fd = new FormData();
    fd.set("proofId", proofId);
    fd.set("kind", kind);
    fd.set("name", file.name);
    fd.set("file", full);
    fd.set("thumb", thumb);
    const r = await fetch("/api/v1/secim-fotografi", { method: "POST", body: fd });
    const j = (await r.json().catch(() => null)) as { error?: string } | null;
    if (!r.ok) throw new Error(j?.error ?? "Bağlantı sorunu.");
  }

  async function run(files: File[]) {
    const queue = files.slice(0, room);
    setOver(files.length - queue.length);
    if (!queue.length) return;
    const failed: { file: File; why: string }[] = [];
    let done = 0;
    setJob({ total: queue.length, done, busy: true, failed: [] });
    await Promise.all(
      Array.from({ length: LANES }, async () => {
        for (let f = queue.shift(); f; f = queue.shift()) {
          try {
            await send(f);
          } catch (e) {
            failed.push({ file: f, why: e instanceof Error ? e.message : "Yüklenemedi." });
          }
          done++;
          setJob((j) => j && { ...j, done, failed: [...failed] });
        }
      }),
    );
    setJob((j) => j && { ...j, busy: false });
    router.refresh();
  }

  return (
    <div className="space-y-3">
      <input ref={input} type="file" multiple accept="image/jpeg,image/png,image/webp" className="sr-only" aria-label={kind === "album" ? "Albüm sayfalarını seç" : "Fotoğrafları seç"} tabIndex={-1} onChange={(e) => { const f = [...(e.target.files ?? [])]; e.target.value = ""; if (f.length) void run(f); }} />
      <button type="button" disabled={job?.busy || room <= 0} onClick={() => input.current?.click()} className={buttonClass("primary", "sm")}><Icon name="Upload" className="size-4" />{kind === "album" ? "Albüm sayfalarını yükle" : "Fotoğrafları yükle"}</button>
      {job && (
        <div role="status" className="rounded-xl bg-powder-50 p-3 text-sm">
          <p className="font-medium">{job.busy ? `Yükleniyor: ${job.done} / ${job.total}. Bitene kadar sayfayı kapatmayın.` : `${job.total - job.failed.length} dosya yüklendi.`}</p>
          <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-powder"><span className="block h-full rounded-full bg-brand transition-[width]" style={{ width: `${(job.done / job.total) * 100}%` }} /></span>
          {!job.busy && job.failed.length > 0 && (
            <div className="mt-3 space-y-2">
              <p className="text-red-700">{job.failed.length} dosya yüklenemedi: {job.failed.slice(0, 3).map((x) => `${x.file.name} (${x.why})`).join(", ")}{job.failed.length > 3 ? "…" : ""}</p>
              <button type="button" onClick={() => void run(job.failed.map((x) => x.file))} className={buttonClass("outline", "sm")}>Yüklenemeyenleri yeniden dene</button>
            </div>
          )}
        </div>
      )}
      {over > 0 && <p className="text-sm text-red-700">Sınır nedeniyle {over} dosya yüklenmedi.</p>}
    </div>
  );
}
