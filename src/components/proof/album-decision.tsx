"use client";
import { useState } from "react";
import { ActionForm, Field, FormAlert, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { buttonClass } from "@/components/ui/button";
import { decideAlbum } from "@/server/actions/photo-proofs";

export function AlbumDecision({ token, status, note, design }: { token: string; status: string; note: string | null; /** Albüm dışındaki tasarımlar (davetiye, pasta, konsept) için onay sonrası açıklaması */ design?: string }) {
  const [asking, setAsking] = useState(false);
  if (status !== "waiting")
    return (
      <div role="status" className="rounded-2xl bg-white p-5 text-center ring-1 ring-line">
        <p className="flex items-center justify-center gap-2 font-semibold text-plum"><Icon name={status === "approved" ? "CheckCircle2" : "PencilLine"} className="size-5 text-brand" />{status === "approved" ? design ? "Tasarımı onayladınız. Teşekkür ederiz." : "Albümü onayladınız. Teşekkür ederiz." : "Değişiklik isteğiniz iletildi."}</p>
        {status === "changes" && <p className="mt-1 text-sm text-muted">Yeni sayfalar hazır olunca bu sayfada yeniden onayınıza sunulur.{note ? ` Notunuz: ${note}` : ""}</p>}
      </div>
    );
  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-line">
      <p className="font-semibold text-ink">Tasarımı beğendiniz mi?</p>
      <p className="mt-1 text-sm text-muted">{design ?? "Onayladıktan sonra albüm baskıya gider."} İsimleri ve tarihleri kontrol etmeyi unutmayın.</p>
      {asking ? (
        <ActionForm key="changes" action={decideAlbum} keepValues className="mt-4 space-y-3">
          <input type="hidden" name="token" value={token} />
          <input type="hidden" name="decision" value="changes" />
          <Field label="Nerede ne değişsin?" name="note"><Textarea name="note" rows={4} maxLength={1000} required placeholder={design ? "İsimlerin yazı tipi daha ince olsun." : "3. sayfada soldaki fotoğraf yerine kına fotoğrafı olsun."} /></Field>
          <FormAlert />
          <div className="flex flex-wrap gap-2">
            <SubmitButton pendingText="Gönderiliyor…">Değişiklik iste</SubmitButton>
            <button type="button" onClick={() => setAsking(false)} className={buttonClass("ghost", "md")}>Vazgeç</button>
          </div>
        </ActionForm>
      ) : (
        <ActionForm key="ok" action={decideAlbum} className="mt-4 space-y-3">
          <input type="hidden" name="token" value={token} />
          <input type="hidden" name="decision" value="approved" />
          <FormAlert />
          <div className="flex flex-wrap gap-2">
            <SubmitButton pendingText="Gönderiliyor…">{design ? "Tasarımı onaylıyorum" : "Albümü onaylıyorum"}</SubmitButton>
            <button type="button" onClick={() => setAsking(true)} className={buttonClass("outline", "md")}>Değişiklik istiyorum</button>
          </div>
        </ActionForm>
      )}
    </div>
  );
}
