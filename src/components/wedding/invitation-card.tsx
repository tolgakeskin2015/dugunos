import type { CardLayout, CardOp } from "@/lib/invitation-card";
import { CARD_FONT_FAMILY, CARD_FONT_CLASSES } from "./card-fonts";

const mat = (m?: number[]) => (m ? `matrix(${m.join(" ")})` : undefined);

function Op({ op }: { op: CardOp }) {
  switch (op.k) {
    case "rect":
      return <rect x={op.x} y={op.y} width={op.w} height={op.h} rx={op.r} fill={op.fill ?? "none"} stroke={op.stroke} strokeWidth={op.sw} opacity={op.o} />;
    case "circle":
      return <circle cx={op.cx} cy={op.cy} r={op.r} fill={op.fill ?? "none"} stroke={op.stroke} strokeWidth={op.sw} opacity={op.o} />;
    case "path":
      return <path d={op.d} fill={op.fill ?? "none"} stroke={op.stroke} strokeWidth={op.sw} strokeLinecap="round" opacity={op.o} transform={mat(op.m)} />;
    case "text":
      return (
        <text
          x={op.x}
          y={op.y}
          fontFamily={CARD_FONT_FAMILY[op.font]}
          fontSize={op.size}
          fill={op.fill}
          fontWeight={op.weight}
          fontStyle={op.italic ? "italic" : undefined}
          letterSpacing={op.ls}
          textAnchor={op.anchor ?? "middle"}
          opacity={op.o}
        >
          {op.text}
        </text>
      );
  }
}

/** Davetiye kartını SVG olarak çizer (sunucuda da çalışır). */
export function InvitationCardSvg({ layout, className, title }: { layout: CardLayout; className?: string; title?: string }) {
  return (
    <>
      <span aria-hidden className={`sr-only ${CARD_FONT_CLASSES}`}>Aa</span>
      <svg viewBox={`0 0 ${layout.w} ${layout.h}`} className={className} role="img" aria-label={title ?? "Davetiye"} xmlns="http://www.w3.org/2000/svg">
        {layout.clip === "circle" ? (
          <>
            <defs>
              <clipPath id={`c${layout.w}${layout.h}`}><circle cx={layout.w / 2} cy={layout.h / 2} r={Math.min(layout.w, layout.h) / 2} /></clipPath>
            </defs>
            <g clipPath={`url(#c${layout.w}${layout.h})`}>
              <rect width={layout.w} height={layout.h} fill={layout.bg} />
              {layout.ops.map((op, i) => <Op key={i} op={op} />)}
            </g>
          </>
        ) : (
          <>
            <rect width={layout.w} height={layout.h} fill={layout.bg} />
            {layout.ops.map((op, i) => <Op key={i} op={op} />)}
          </>
        )}
      </svg>
    </>
  );
}
