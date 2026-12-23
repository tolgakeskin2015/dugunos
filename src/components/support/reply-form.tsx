"use client";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/button";
import { FormAlert, inputClass } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import type { ActionState } from "@/lib/action";
import { markChatRead, replyToChat, suggestChatReply } from "@/server/actions/support-desk";

export function ReplyForm({ id, hint }: { id: string; hint: string }) {
  const [text, setText] = useState("");
  const [drafting, setDrafting] = useState(false);
  const [note, setNote] = useState("");
  const [state, send, pending] = useActionState(async (prev: ActionState, fd: FormData) => {
    const r = await replyToChat(prev, fd);
    if (r?.ok) {
      setText("");
      setNote("");
    }
    return r;
  }, undefined);
  return (
    <form action={send} className="space-y-3 border-t border-line bg-ivory px-4 py-4 sm:px-6">
      <input type="hidden" name="id" value={id} />
      <label htmlFor="yanit" className="block text-sm font-semibold">Yanıtınız</label>
      <textarea id="yanit" name="metin" value={text} onChange={(e) => setText(e.target.value)} rows={4} maxLength={4000} className={cn(inputClass, "leading-relaxed")} />
      {state?.fieldErrors?.metin && <p className="text-[13px] text-red-700">{state.fieldErrors.metin}</p>}
      {note && <p role="status" className="text-[13px] text-muted">{note}</p>}
      <FormAlert state={state} />
      <div className="flex flex-wrap items-center gap-2">
        <button type="submit" disabled={pending} className={buttonClass("primary", "md")}><Icon name="Send" className="size-4" /> {pending ? "Gönderiliyor…" : "Yanıtla"}</button>
        <button
          type="button"
          disabled={drafting}
          onClick={async () => {
            setDrafting(true);
            const r = await suggestChatReply(id).catch(() => ({ error: "Taslak hazırlanamadı. Yeniden deneyin." }));
            if ("text" in r) setText(r.text);
            setNote("text" in r ? "Taslağı yapay zekâ hazırladı. Okuyup düzeltin, sonra gönderin." : r.error);
            setDrafting(false);
          }}
          className={buttonClass("outline", "md")}
        >
          <Icon name="WandSparkles" className="size-4" /> {drafting ? "Hazırlanıyor…" : "Taslak öner"}
        </button>
        <span className="text-[13px] text-muted">{hint}</span>
      </div>
    </form>
  );
}

/** Açılan sohbet okundu sayılır; ekran açıkken yeni mesajlar kendiliğinden gelir. */
export function ChatLive({ id, unread }: { id: string | null; unread: boolean }) {
  const router = useRouter();
  useEffect(() => {
    if (id && unread) void markChatRead(id).catch(() => undefined);
  }, [id, unread]);
  useEffect(() => {
    const t = setInterval(() => !document.hidden && router.refresh(), 15_000);
    return () => clearInterval(t);
  }, [router]);
  return null;
}
