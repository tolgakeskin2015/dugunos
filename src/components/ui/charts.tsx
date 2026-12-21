/** Bütçe halkası: segmentler toplamı ile oranlanır. */
export function Donut({ segments, size = 150, stroke = 18, children }: { segments: { value: number; color: string; label: string }[]; size?: number; stroke?: number; children?: React.ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + Math.max(x.value, 0), 0) || 1;
  const lens = segments.map((sg) => (Math.max(sg.value, 0) / total) * c);
  const offsets = lens.map((_, i) => lens.slice(0, i).reduce((a, b) => a + b, 0));
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} className="-rotate-90" role="img" aria-label={segments.map((s) => s.label).join(", ")}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f4e6ec" strokeWidth={stroke} />
        {segments.map((sg, i) => (
          <circle key={sg.label} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={sg.color} strokeWidth={stroke} strokeDasharray={`${lens[i]} ${c - lens[i]}`} strokeDashoffset={-offsets[i]} />
        ))}
      </svg>
      <div className="absolute grid place-items-center text-center" style={{ inset: stroke + 4 }}>{children}</div>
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

/** Basit alan grafiği (ciro). Değerler kuruş. */
export function AreaChart({ data, height = 170, format }: { data: { label: string; value: number }[]; height?: number; format: (v: number) => string }) {
  const W = 420,
    H = height,
    padL = 48,
    padB = 24,
    padT = 14;
  if (data.every((d) => d.value === 0))
    return (
      <div className="grid place-items-center rounded-xl border border-dashed border-line text-center text-sm text-muted" style={{ height }}>
        <span>Tahsilat kaydettikçe aylık ciro grafiği burada oluşur.</span>
      </div>
    );
  const max = Math.max(...data.map((d) => d.value), 100);
  const nice = Math.pow(10, Math.floor(Math.log10(max))) * Math.ceil(max / Math.pow(10, Math.floor(Math.log10(max))));
  const x = (i: number) => padL + (i * (W - padL - 10)) / Math.max(data.length - 1, 1);
  const y = (v: number) => padT + (1 - v / nice) * (H - padT - padB);
  const pts = data.map((d, i) => `${x(i)},${y(d.value)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={data.map((d) => `${d.label}: ${format(d.value)}`).join(", ")}>
      <defs>
        <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF5FA3" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FF5FA3" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map((t) => (
        <g key={t}>
          <line x1={padL} x2={W - 6} y1={y(nice * t)} y2={y(nice * t)} stroke="#f1e4ea" />
          <text x={padL - 6} y={y(nice * t) + 4} textAnchor="end" fontSize="10" fill="#6B6170">
            {format(nice * t).replace("₺", "")}
          </text>
        </g>
      ))}
      <polygon points={`${x(0)},${y(0)} ${pts} ${x(data.length - 1)},${y(0)}`} fill="url(#area)" />
      <polyline points={pts} fill="none" stroke="#FF005E" strokeWidth="2.5" strokeLinejoin="round" />
      {data.map((d, i) => (
        <g key={d.label}>
          <circle cx={x(i)} cy={y(d.value)} r="4" fill="#FF005E" stroke="#fff" strokeWidth="2" />
          <text x={x(i)} y={H - 6} textAnchor="middle" fontSize="11" fill="#6B6170">
            {d.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Dikey çubuk grafik (aylık sayılar). Boşsa açıklama metni gösterilir. */
export function BarChart({ data, height = 160, format = (v) => String(v), empty, tone = "brand" }: { data: { label: string; value: number }[]; height?: number; format?: (v: number) => string; empty: string; tone?: "brand" | "plum" }) {
  if (data.every((d) => d.value === 0))
    return (
      <div className="grid place-items-center rounded-xl border border-dashed border-line px-4 text-center text-sm text-muted" style={{ height }}>
        <span>{empty}</span>
      </div>
    );
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="flex items-end gap-1.5" style={{ height }} role="img" aria-label={data.map((d) => `${d.label}: ${format(d.value)}`).join(", ")}>
      {data.map((d) => (
        <div key={d.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
          <span className="text-[10px] font-semibold text-ink">{d.value ? format(d.value) : ""}</span>
          <span className={`w-full rounded-t-md ${tone === "plum" ? "bg-plum" : "bg-brand"}`} style={{ height: `${Math.max((d.value / max) * 100, d.value ? 4 : 0)}%`, minHeight: d.value ? 3 : 0 }} />
          <span className="text-[10px] text-muted">{d.label}</span>
        </div>
      ))}
    </div>
  );
}
