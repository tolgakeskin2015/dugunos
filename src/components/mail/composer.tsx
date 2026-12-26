"use client";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { Label, inputClass } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { MAILBOX, MAX_MAIL_TOTAL_BYTES, formatBytes } from "@/lib/mail-center";
import type { ActionState } from "@/lib/action";
import { requestMailUpload, saveMailDraft, sendMailMessage } from "@/server/actions/mailbox";
import { suggestMailReply } from "@/server/actions/support-desk";

type Item = { id: number; name: string; size: number; state: "yukleniyor" | "hazir" | "hata"; ticket?: string; file?: File; error?: string };
export type ComposerProps = {
  threadId?: string;
  draft?: { id: string; to: string; cc: string; subject: string; body: string; ai?: boolean } | null;
  initial?: { to?: string; cc?: string; subject?: string; body?: string };
  /** Yanıtta "Diğer alıcıları ekle" düğmesi için */
  others?: string;
  /** İletilen e-postanın ekleri */
  carried?: { id: string; name: string; size: number }[];
  contacts?: { email: string; name: string | null }[];
  templates: { id: string; title: string; body: string }[];
  signature: string;
};

let seq = 0;
const AI_NOTE = "Bu taslağı yapay zekâ hazırladı. Okuyup düzeltin; siz Gönder'e basmadan gitmez.";

export function Composer({ threadId, draft, initial, others, carried = [], contacts = [], templates, signature }: ComposerProps) {
  const router = useRouter();
  const [to, setTo] = useState(draft?.to ?? initial?.to ?? "");
  const [cc, setCc] = useState(draft?.cc ?? initial?.cc ?? "");
  const [subject, setSubject] = useState(draft?.subject ?? initial?.subject ?? "");
  const [body, setBody] = useState(draft?.body ?? initial?.body ?? "");
  const [showCc, setShowCc] = useState(!!(draft?.cc ?? initial?.cc));
  const [items, setItems] = useState<Item[]>([]);
  const [kept, setKept] = useState(carried);
  const [draftId, setDraftId] = useState(draft?.id ?? null);
  const [saved, setSaved] = useState<"" | "kaydediliyor" | "kaydedildi" | "hata">("");
  const [aiNote, setAiNote] = useState(draft?.ai ? AI_NOTE : "");
  const [drafting, setDrafting] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const draftRef = useRef<string | null>(draft?.id ?? null);
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const last = useRef(JSON.stringify([to, cc, subject, body]));
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Yazma durunca taslak kendiliğinden kaydedilir; istekler sıraya girer ki aynı e-posta için iki taslak oluşmasın
  useEffect(() => {
    const now = JSON.stringify([to, cc, subject, body]);
    if (now === last.current) return;
    timer.current = setTimeout(() => {
      last.current = now;
      setSaved("kaydediliyor");
      queue.current = queue.current.then(async () => {
        const r = await saveMailDraft({ id: draftRef.current, threadId: threadId ?? null, to, cc, subject, body }).catch(() => ({ error: "x" }) as const);
        if ("error" in r) return setSaved("hata");
        draftRef.current = r.id;
        setDraftId(r.id);
        setSaved(r.id ? "kaydedildi" : "");
      });
    }, 1500);
    return () => clearTimeout(timer.current);
  }, [to, cc, subject, body, threadId]);

  const [state, send, pending] = useActionState(async (prev: ActionState, fd: FormData) => {
    clearTimeout(timer.current);
    await queue.current;
    if (draftRef.current) fd.set("draftId", draftRef.current);
    for (const i of items) {
      if (i.ticket) fd.append("dosyalar__staged", i.ticket);
      else if (i.file) fd.append("dosyalar", i.file);
    }
    const r = await sendMailMessage(prev, fd);
    if (r?.ok) {
      const id = String(r.data?.threadId);
      setBody("");
      setAiNote("");
      setItems([]);
      last.current = JSON.stringify([to, cc, subject, ""]);
      draftRef.current = null;
      setDraftId(null);
      setSaved("");
      if (!threadId) router.push(`/yonetim/e-posta?klasor=gonderilen&k=${id}`);
    }
    return r;
  }, undefined);

  async function addFiles(files: File[]) {
    for (const file of files) {
      const id = ++seq;
      const patch = (p: Partial<Item>) => setItems((l) => l.map((x) => (x.id === id ? { ...x, ...p } : x)));
      setItems((l) => [...l, { id, name: file.name, size: file.size, state: "yukleniyor" }]);
      try {
        const r = await requestMailUpload({ name: file.name, size: file.size });
        if ("error" in r) patch({ state: "hata", error: r.error });
        else if (!r.direct) patch({ state: "hazir", file });
        else {
          const put = await fetch(r.url, { method: "PUT", body: file, headers: { "Content-Type": "application/octet-stream" } });
          patch(put.ok ? { state: "hazir", ticket: r.ticket } : { state: "hata", error: "Yüklenemedi." });
        }
      } catch {
        patch({ state: "hata", error: "Yüklenemedi." });
      }
    }
  }

  const err = (k: string) => state?.fieldErrors?.[k] && <p className="mt-1 text-[13px] text-red-700">{state.fieldErrors[k]}</p>;
  const total = [...items, ...kept].reduce((n, i) => n + i.size, 0);
  const tooBig = total > MAX_MAIL_TOTAL_BYTES;
  const blocked = items.some((i) => i.state !== "hazir") || tooBig;

  return (
    <form action={send} noValidate className="space-y-4">
      {threadId && <input type="hidden" name="threadId" value={threadId} />}
      {kept.map((k) => <input key={k.id} type="hidden" name="ekler" value={k.id} />)}
      <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <Label htmlFor="kime">Kime</Label>
          <input id="kime" name="kime" value={to} onChange={(e) => setTo(e.target.value)} list="eposta-kisiler" autoComplete="off" inputMode="email" placeholder="ornek@firma.com" className={inputClass} />
        </div>
        {!showCc && <button type="button" onClick={() => setShowCc(true)} className="h-11 text-left text-sm font-semibold text-brand hover:underline">Bilgi (Cc) ekle</button>}
      </div>
      {err("kime")}
      <datalist id="eposta-kisiler">{contacts.map((c) => <option key={c.email} value={c.email}>{c.name ?? ""}</option>)}</datalist>
      {others && !cc.includes(others) && (
        <button type="button" onClick={() => { setShowCc(true); setCc(cc ? `${cc}, ${others}` : others); }} className="flex items-center gap-1.5 text-[13px] font-semibold text-brand hover:underline"><Icon name="Users" className="size-4" /> Diğer alıcıları da ekle</button>
      )}
      {showCc && (
        <div>
          <Label htmlFor="bilgi" hint="(virgülle ayırın)">Bilgi (Cc)</Label>
          <input id="bilgi" name="bilgi" value={cc} onChange={(e) => setCc(e.target.value)} autoComplete="off" className={inputClass} />
          {err("bilgi")}
        </div>
      )}
      <div className={threadId ? "hidden" : ""}>
        <Label htmlFor="konu">Konu</Label>
        <input id="konu" name="konu" value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={500} className={inputClass} />
      </div>
      {err("konu")}
      <div>
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="metin" className="text-sm font-medium text-ink">Metin</label>
          <span className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
          {threadId && !body.trim() && (
            <button
              type="button"
              disabled={drafting}
              onClick={async () => {
                setDrafting(true);
                const r = await suggestMailReply(threadId).catch(() => ({ error: "Taslak hazırlanamadı. Yeniden deneyin." }));
                // Beklerken yazmaya başlandıysa yazılanın üzerine geçilmez
                if ("text" in r) setBody((b) => (b.trim() ? b : r.text));
                setAiNote("text" in r ? AI_NOTE : r.error);
                setDrafting(false);
              }}
              className="flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[13px] font-semibold text-brand disabled:opacity-60"
            >
              <Icon name="WandSparkles" className="size-4" /> {drafting ? "Hazırlanıyor…" : "Taslak hazırla"}
            </button>
          )}
          {templates.length > 0 && (
            <select
              aria-label="Hazır yanıt ekle"
              value=""
              onChange={(e) => {
                const t = templates.find((x) => x.id === e.target.value);
                if (t) setBody((b) => (b.trim() ? `${b.trimEnd()}\n\n${t.body}` : t.body));
                area.current?.focus();
              }}
              className="min-w-0 rounded-full border border-line bg-white px-3 py-1 text-[13px] font-semibold text-brand"
            >
              <option value="">Hazır yanıt ekle</option>
              {templates.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
            </select>
          )}
          </span>
        </div>
        {aiNote && <p role="status" className="mb-2 flex items-start gap-2 rounded-xl bg-powder-50 px-3 py-2 text-[13px] text-plum"><Icon name="WandSparkles" className="mt-0.5 size-4 shrink-0" /> {aiNote}</p>}
        <textarea ref={area} id="metin" name="metin" value={body} onChange={(e) => setBody(e.target.value)} rows={threadId ? 7 : 12} className={cn(inputClass, "leading-relaxed")} />
        {err("metin")}
        {signature && <p className="mt-1.5 text-[13px] whitespace-pre-line text-muted">{"İmza otomatik eklenir: "}{signature.split("\n")[0]}</p>}
      </div>

      {(items.length > 0 || kept.length > 0) && (
        <ul className="flex flex-wrap gap-2">
          {kept.map((k) => <FileChip key={k.id} name={k.name} size={k.size} onRemove={() => setKept(kept.filter((x) => x.id !== k.id))} />)}
          {items.map((i) => <FileChip key={i.id} name={i.name} size={i.size} busy={i.state === "yukleniyor"} error={i.error} onRemove={() => setItems((l) => l.filter((x) => x.id !== i.id))} />)}
        </ul>
      )}
      {tooBig && <p className="text-[13px] text-red-700">Eklerin toplamı 20 MB&apos;yi geçemez.</p>}
      {items.length > 0 && draftId && <p className="text-[13px] text-muted">Dosyalar taslakta saklanmaz; sayfadan ayrılırsanız yeniden eklemeniz gerekir.</p>}

      {state?.error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{state.error}</div>}
      {state?.ok && threadId && <div role="status" className={cn("rounded-xl border px-4 py-3 text-sm", state.data?.sent ? "border-green-200 bg-green-50 text-success" : "border-red-200 bg-red-50 text-red-800")}>{state.message}</div>}

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={pending || blocked} className={buttonClass("primary", "md")}><Icon name="Send" className="size-4" /> {pending ? "Gönderiliyor…" : "Gönder"}</button>
        <label className={cn(buttonClass("outline", "md"), "cursor-pointer focus-within:ring-2 focus-within:ring-brand/30")}>
          <Icon name="Paperclip" className="size-4" /> Dosya ekle
          <input type="file" multiple className="sr-only" onChange={(e) => { void addFiles(Array.from(e.target.files ?? [])); e.target.value = ""; }} />
        </label>
        <span className="text-[13px] text-muted" aria-live="polite">
          {saved === "kaydediliyor" ? "Taslak kaydediliyor…" : saved === "kaydedildi" ? "Taslak kaydedildi" : saved === "hata" ? <span className="text-red-700">Taslak kaydedilemedi</span> : `Gönderen: ${MAILBOX}`}
        </span>
      </div>
    </form>
  );
}

function FileChip({ name, size, busy, error, onRemove }: { name: string; size: number; busy?: boolean; error?: string; onRemove: () => void }) {
  return (
    <li className={cn("flex max-w-full items-center gap-2 rounded-xl border px-3 py-1.5 text-[13px]", error ? "border-red-200 bg-red-50 text-red-800" : "border-line bg-white")}>
      <Icon name="Paperclip" className="size-4 shrink-0" />
      <span className="min-w-0 truncate font-medium">{name}</span>
      <span className="shrink-0 text-muted">{error ?? (busy ? "Yükleniyor…" : formatBytes(size))}</span>
      <button type="button" onClick={onRemove} aria-label={`${name} dosyasını kaldır`} className="grid size-6 shrink-0 place-items-center rounded-full hover:bg-stone-100"><Icon name="X" className="size-3.5" /></button>
    </li>
  );
}
