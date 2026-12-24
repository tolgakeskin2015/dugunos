"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { cn } from "@/lib/cn";

/**
 * Geri alınması zor işlemler için form düğmesi: ilk tıklama sorar, ikincisi gönderir.
 * Tarayıcı uyarı penceresi açmaz; altı saniye içinde onaylanmazsa eski haline döner.
 */
export function ConfirmButton({ children, question = "Emin misiniz?", yes = "Evet", className, name, value, ariaLabel }: { children: ReactNode; question?: string; yes?: string; className?: string; name?: string; value?: string; ariaLabel?: string }) {
  const { pending } = useFormStatus();
  const [asking, setAsking] = useState(false);
  const confirm = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!asking) return;
    confirm.current?.focus();
    const t = setTimeout(() => setAsking(false), 6000);
    return () => clearTimeout(t);
  }, [asking]);
  if (!asking || pending)
    return (
      <button type="button" disabled={pending} aria-label={ariaLabel} onClick={() => setAsking(true)} className={cn("disabled:opacity-50", className)}>
        {children}
      </button>
    );
  return (
    <span role="group" aria-label={question} className="inline-flex flex-wrap items-center gap-1.5 text-xs">
      <span className="font-medium text-ink">{question}</span>
      <button ref={confirm} name={name} value={value} className="rounded-full bg-red-600 px-3 py-1.5 font-semibold text-white hover:bg-red-700">{yes}</button>
      <button type="button" onClick={() => setAsking(false)} className="rounded-full bg-white px-3 py-1.5 font-semibold text-ink ring-1 ring-line hover:bg-powder-50">Vazgeç</button>
    </span>
  );
}
