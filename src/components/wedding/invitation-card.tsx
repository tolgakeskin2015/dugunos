import { foilStops } from "@/lib/card-art";
import type { CardLayout, CardOp } from "@/lib/invitation-card";
import { CARD_FONT_FAMILY, CARD_FONT_CLASSES } from "./card-fonts";

// Sunucu ile tarayıcının sin/cos sonuçları son basamakta ayrışabilir; aynı HTML çıksın diye sayılar yuvarlanır
const n = (v: number | undefined) => (v === undefined ? undefined : Math.round(v * 100) / 100);
const mat = (m?: number[]) => (m ? `matrix(${m.map((v) => Math.round(v * 10_000) / 10_000).join(" ")})` : undefined);
const path = (d: string) => d.replace(/\d+\.\d{3,}(e-\d+)?/g, (v) => Number(v).toFixed(2));

/** Aynı sayfadaki kartlarda çakışmayan, içeriğe bağlı kimlik */
const hash = (s: string) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
};
const foilId = (c: string, l: CardLayout) => `foil${c.slice(1)}-${l.w}-${l.h}`;

function Op({ op, l }: { op: CardOp; l: CardLayout }) {
  const paint = (c: string | undefined) => (c && "foil" in op && op.foil ? `url(#${foilId(c, l)})` : c);
  switch (op.k) {
    case "rect":
      return <rect x={op.x} y={op.y} width={op.w} height={op.h} rx={op.r} fill={paint(op.fill) ?? "none"} stroke={paint(op.stroke)} strokeWidth={n(op.sw)} opacity={op.o} />;
    case "circle":
      return <circle cx={n(op.cx)} cy={n(op.cy)} r={n(op.r)} fill={paint(op.fill) ?? "none"} stroke={paint(op.stroke)} strokeWidth={n(op.sw)} opacity={op.o} />;
    case "path":
      return <path d={path(op.d)} fill={paint(op.fill) ?? "none"} stroke={paint(op.stroke)} strokeWidth={n(op.sw)} strokeLinecap="round" opacity={op.o} transform={mat(op.m)} />;
    case "image": {
      const id = `ph${hash(op.clip)}`;
      return (
        <g transform={mat(op.m)}>
          <clipPath id={id}><path d={path(op.clip)} /></clipPath>
          <image href={op.src} x={n(op.x)} y={n(op.y)} width={n(op.w)} height={n(op.h)} preserveAspectRatio="none" clipPath={`url(#${id})`} />
        </g>
      );
    }
    case "fade": {
      const id = `fd${hash(`${op.color}${op.y}${op.h}${op.stops}`)}`;
      return (
        <>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{op.stops.map(([o, a]) => <stop key={o} offset={o} stopColor={op.color} stopOpacity={a} />)}</linearGradient>
          <rect x={op.x} y={op.y} width={op.w} height={op.h} fill={`url(#${id})`} />
        </>
      );
    }
    case "text":
      return (
        <text
          x={n(op.x)}
          y={n(op.y)}
          fontFamily={CARD_FONT_FAMILY[op.font]}
          fontSize={n(op.size)}
          fill={op.fill}
          fontWeight={op.weight}
          fontStyle={op.italic ? "italic" : undefined}
          letterSpacing={n(op.ls)}
          textAnchor={op.anchor ?? "middle"}
          opacity={op.o}
        >
          {op.text}
        </text>
      );
  }
}

/** Davetiye kartını SVG olarak çizer (sunucuda da çalışır). */
/** bare: yalnızca süsleme (zemin ve yazı tipi yok, ekran okuyucuya kapalı) */
export function InvitationCardSvg({ layout, className, title, bare }: { layout: CardLayout; className?: string; title?: string; bare?: boolean }) {
  const foils = [...new Set(layout.ops.flatMap((o) => ("foil" in o && o.foil ? [o.fill, o.stroke].filter((x): x is string => !!x) : [])))];
  return (
    <>
      {!bare && <span aria-hidden className={`sr-only ${CARD_FONT_CLASSES}`}>Aa</span>}
      <svg viewBox={`0 0 ${layout.w} ${layout.h}`} className={className} {...(bare ? { "aria-hidden": true } : { role: "img", "aria-label": title ?? "Davetiye" })} xmlns="http://www.w3.org/2000/svg">
        {foils.length > 0 && (
          <defs>
            {foils.map((c) => (
              <linearGradient key={c} id={foilId(c, layout)} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={layout.w} y2={layout.h}>
                {foilStops(c).map(([o, s]) => <stop key={o} offset={o} stopColor={s} />)}
              </linearGradient>
            ))}
          </defs>
        )}
        {layout.clip === "circle" ? (
          <>
            <defs>
              <clipPath id={`c${layout.w}${layout.h}`}><circle cx={layout.w / 2} cy={layout.h / 2} r={Math.min(layout.w, layout.h) / 2} /></clipPath>
            </defs>
            <g clipPath={`url(#c${layout.w}${layout.h})`}>
              <rect width={layout.w} height={layout.h} fill={layout.bg} />
              {layout.ops.map((op, i) => <Op key={i} op={op} l={layout} />)}
            </g>
          </>
        ) : (
          <>
            {!bare && <rect width={layout.w} height={layout.h} fill={layout.bg} />}
            {layout.ops.map((op, i) => <Op key={i} op={op} l={layout} />)}
          </>
        )}
      </svg>
    </>
  );
}
