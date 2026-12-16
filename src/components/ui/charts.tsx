/** Bütçe halkası: segmentler toplamı ile oranlanır. */
export function Donut({ segments, size = 150, stroke = 18, children }: { segments: { value: number; color: string; label: string }[]; size?: number; stroke?: number; children?: React.ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + Math.max(x.value, 0), 0) || 1;
  let offset = 0;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="-rotate-90" role="img" aria-label={segments.map((s) => s.label).join(", ")}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f4e6ec" strokeWidth={stroke} />
        {segments.map((sg) => {
          const len = (Math.max(sg.value, 0) / total) * c;
          const el = <circle key={sg.label} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={sg.color} strokeWidth={stroke} strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset} />;
          offset += len;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
}

export function ProgressBar({ value, className }: { value: number; className?: string }) {
  return (
    <div className={`h-3 w-full overflow-hidden rounded-full bg-powder/70 ${className ?? ""}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="brand-gradient h-full rounded-full" style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }} />
    </div>
  );
}
