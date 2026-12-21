"use client";
import { useEffect, useState } from "react";

const split = (ms: number) => {
  const m = Math.max(0, Math.floor(ms / 60_000));
  return { gün: Math.floor(m / 1440), saat: Math.floor((m % 1440) / 60), dakika: m % 60 };
};

/** Düğüne geri sayım. now: sunucunun hesapladığı an (ilk çizim sunucuyla aynı olsun diye). */
export function Countdown({ target, now, className = "" }: { target: string; now: number; className?: string }) {
  const [t, setT] = useState(now);
  useEffect(() => {
    const tick = () => setT(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 20_000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);
  const left = Date.parse(target) - t;
  if (left <= 0) return null;
  return (
    <div role="timer" aria-label="Düğüne kalan süre" className={`inline-flex gap-2 sm:gap-3 ${className}`}>
      {Object.entries(split(left)).map(([label, v]) => (
        <span key={label} className="min-w-16 rounded-2xl border border-current/25 px-3 py-2 text-center backdrop-blur-sm sm:min-w-20 sm:py-3">
          <span className="block text-2xl font-semibold tabular-nums sm:text-3xl">{v}</span>
          <span className="block text-xs opacity-80">{label}</span>
        </span>
      ))}
    </div>
  );
}
