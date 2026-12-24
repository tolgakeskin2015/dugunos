"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ActionState } from "@/lib/action";
import { cn } from "@/lib/cn";
import { ActionForm, FormAlert, SubmitButton, useFormResult } from "./form";
import { Icon } from "./icon";

type Action = (state: ActionState, fd: FormData) => Promise<ActionState>;

/** Satır içi "Düzenle" düğmesi; form ortada açılan pencerede durur, böylece tablolar ve telefon ekranı bozulmaz. */
export function EditDialog({ title, label = "Düzenle", icon = "PencilLine", tone = "soft", iconOnly = false, children }: { title: string; label?: string; icon?: string; tone?: "soft" | "danger"; iconOnly?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (open && !ref.current?.open) ref.current?.showModal();
  }, [open]);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={iconOnly ? `${title}: ${label}` : undefined}
        title={iconOnly ? label : undefined}
        className={cn(
          "inline-flex shrink-0 items-center gap-1 rounded-full text-xs font-semibold whitespace-nowrap",
          iconOnly ? "p-1.5" : "px-2.5 py-1",
          tone === "danger" ? "text-muted hover:bg-red-50 hover:text-red-700" : "bg-powder-50 text-brand hover:bg-powder",
        )}
      >
        <Icon name={icon} className="size-3.5" />
        {!iconOnly && label}
      </button>
      {open && (
        <dialog ref={ref} onClose={() => setOpen(false)} onClick={(e) => e.target === e.currentTarget && ref.current?.close()} aria-label={title} className="m-auto max-h-[90dvh] w-[min(34rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl bg-white p-0 text-left text-sm font-normal whitespace-normal text-ink shadow-xl backdrop:bg-ink/40">
          <div className="p-5">
            <div className="mb-4 flex items-start justify-between gap-3">
              <h2 className="font-display text-lg font-semibold text-plum">{title}</h2>
              <button type="button" onClick={() => ref.current?.close()} className="rounded-full p-1.5 text-muted hover:bg-powder-50" aria-label="Kapat"><Icon name="X" className="size-4" /></button>
            </div>
            {children}
          </div>
        </dialog>
      )}
    </>
  );
}

/** Kayıt başarılıysa içinde bulunduğu pencereyi kapatır; değişiklik zaten arkadaki listede görünür. */
function CloseOnSuccess() {
  const ok = useFormResult()?.ok;
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (ok) ref.current?.closest("dialog")?.close();
  }, [ok]);
  return <span ref={ref} hidden />;
}

/** EditDialog içindeki form: kaydın kimliğini taşır, hatayı gösterir, başarıda pencereyi kapatır. */
export function EditForm({ action, id, submit = "Kaydet", danger = false, children }: { action: Action; id: string; submit?: string; danger?: boolean; children?: ReactNode }) {
  return (
    <ActionForm action={action} scope={`d-${id}`} className="grid grid-cols-2 gap-3">
      <input type="hidden" name="id" value={id} />
      {children}
      <div className="col-span-2"><FormAlert /></div>
      <SubmitButton variant={danger ? "outline" : "primary"} pendingText={danger ? "Siliniyor…" : undefined} className={cn("col-span-2", danger && "border-red-200 text-red-700 hover:bg-red-50")}>{submit}</SubmitButton>
      <CloseOnSuccess />
    </ActionForm>
  );
}

/** Onay sorarak silme. */
export function DeleteDialog({ action, id, title, text, iconOnly = true }: { action: Action; id: string; title: string; text: string; iconOnly?: boolean }) {
  return (
    <EditDialog title={title} label="Sil" icon="Trash2" tone="danger" iconOnly={iconOnly}>
      <EditForm action={action} id={id} submit="Evet, sil" danger>
        <p className="col-span-2 text-muted">{text}</p>
      </EditForm>
    </EditDialog>
  );
}
