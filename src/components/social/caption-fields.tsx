"use client";
import { useState } from "react";
import { Field, Input, Textarea, useFormResult } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { PLATFORM_KEYS, SOCIAL_PLATFORMS, captionFor, captionLength, type SocialCaptions, type SocialKind, type SocialPlatform } from "@/lib/social";
import { PlatformIcon } from "./platform";

/** Platform seçimi, ortak metin ve istenirse platforma özel metin; karakter sayaçları canlıdır. */
export function CaptionFields({ kind, title, captions, platforms, locked = [] }: { kind: SocialKind; title?: string; captions?: SocialCaptions; platforms?: SocialPlatform[]; locked?: SocialPlatform[] }) {
  const usable = PLATFORM_KEYS.filter((p) => (SOCIAL_PLATFORMS[p].kinds as readonly string[]).includes(kind));
  const [picked, setPicked] = useState<SocialPlatform[]>(platforms ?? usable);
  const [text, setText] = useState<SocialCaptions>(captions ?? { ortak: "" });
  const [open, setOpen] = useState<SocialPlatform[]>(PLATFORM_KEYS.filter((p) => captions?.[p]));
  const errors = useFormResult()?.fieldErrors;
  const active = usable.filter((p) => picked.includes(p));
  return (
    <div className="space-y-4">
      <Field label="Gönderinin adı" name="title" hint="(yalnızca panelde görünür)"><Input name="title" defaultValue={title} maxLength={160} required placeholder="Örn. Düğüne 6 ay kala yapılacaklar" /></Field>
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">Nerede paylaşılsın?</legend>
        <div className="flex flex-wrap gap-2">
          {usable.map((p) => {
            const isLocked = locked.includes(p);
            return (
              <label key={p} className={cn("flex cursor-pointer items-center gap-2 rounded-full border border-line px-3.5 py-2 text-sm font-semibold has-[:checked]:border-brand has-[:checked]:bg-powder-50 has-[:checked]:text-brand has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/30", isLocked && "opacity-60")}>
                <input type="checkbox" name="platforms" value={p} checked={picked.includes(p)} disabled={isLocked} onChange={(e) => setPicked(e.target.checked ? [...picked, p] : picked.filter((x) => x !== p))} className="sr-only" />
                <PlatformIcon platform={p} /> {SOCIAL_PLATFORMS[p].label}
                {!SOCIAL_PLATFORMS[p].auto && <span className="text-xs font-normal text-muted">elle</span>}
              </label>
            );
          })}
        </div>
        {errors?.platforms && <p className="mt-1 text-[13px] text-red-700">{errors.platforms}</p>}
      </fieldset>
      <Field label="Gönderi metni" name="ortak"><Textarea name="ortak" rows={8} maxLength={5000} required value={text.ortak} onChange={(e) => setText({ ...text, ortak: e.target.value })} placeholder="Metni ve etiketleri buraya yazın." /></Field>
      {active.length > 0 && (
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
          {active.map((p) => {
            const n = captionLength(captionFor(text, p), p);
            const over = n > SOCIAL_PLATFORMS[p].captionMax;
            return <li key={p} className={over ? "font-semibold text-red-700" : ""}>{SOCIAL_PLATFORMS[p].label}: {n}/{SOCIAL_PLATFORMS[p].captionMax}</li>;
          })}
        </ul>
      )}
      {active.includes("youtube") && <Field label="YouTube video başlığı" name="youtubeTitle"><Input name="youtubeTitle" maxLength={100} defaultValue={captions?.youtubeTitle} placeholder="Boş bırakılırsa gönderinin adı kullanılır" /></Field>}
      {active.filter((p) => open.includes(p)).map((p) => (
        <Field key={p} label={`${SOCIAL_PLATFORMS[p].label} için ayrı metin`} name={p}><Textarea name={p} rows={4} value={text[p] ?? ""} onChange={(e) => setText({ ...text, [p]: e.target.value })} placeholder="Boş bırakılırsa ortak metin kullanılır" /></Field>
      ))}
      {active.some((p) => !open.includes(p)) && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted">Ayrı metin yaz:</span>
          {active.filter((p) => !open.includes(p)).map((p) => <button key={p} type="button" onClick={() => setOpen([...open, p])} className="rounded-full bg-powder-50 px-3 py-1 font-semibold text-brand hover:bg-powder">{SOCIAL_PLATFORMS[p].label}</button>)}
        </div>
      )}
    </div>
  );
}
