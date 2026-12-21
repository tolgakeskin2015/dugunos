"use client";
import { useState, type ReactNode } from "react";

/**
 * Davetiye zarfı: misafir mühre dokununca kapak açılır, kart zarftan çıkar ve tam boy görünür.
 * Kart sayfada zaten vardır; hareket istemeyen kullanıcılarda doğrudan açılır.
 */
export function Envelope({ children, preview, initials, paper, liner, seal, sealInk, guestName }: { children: ReactNode; preview: ReactNode; initials: string; paper: string; liner: string; seal: string; sealInk: string; guestName?: string }) {
  const [state, setState] = useState<"closed" | "opening" | "open">("closed");
  if (state === "open") return <div className="envelope-card-in">{children}</div>;
  const start = () => {
    if (state !== "closed") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setState("open");
    setState("opening");
    setTimeout(() => setState("open"), 1650);
  };
  return (
    <div className="py-6">
      <button type="button" onClick={start} className="envelope mx-auto block w-full max-w-md" data-state={state} style={{ "--env-paper": paper, "--env-liner": liner } as React.CSSProperties} aria-label="Davetiyeyi aç">
        <span className="envelope-back" />
        <span className="envelope-card" aria-hidden>{preview}</span>
        <span className="envelope-front">
          <svg viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden className="block size-full">
            <path d="M0 1.5Q0 0 1.5 1.2L50 40L98.5 1.2Q100 0 100 1.5V68Q100 70 98 70H2Q0 70 0 68Z" fill={paper} />
            <path d="M1 69.4L46 35.6Q50 33 54 35.6L99 69.4" fill="#000000" fillOpacity="0.035" stroke="#000000" strokeOpacity="0.1" strokeWidth="0.35" />
          </svg>
        </span>
        <span className="envelope-flap"><span className="envelope-flap-in" /></span>
        <span className="envelope-seal" style={{ background: seal, color: sealInk }}>{initials}</span>
      </button>
      <p className="mt-6 text-center text-sm text-(--w-ink) opacity-80">{guestName ? <>Sayın <strong>{guestName}</strong>, bir davetiyeniz var. </> : null}Açmak için mühre dokunun.</p>
    </div>
  );
}
