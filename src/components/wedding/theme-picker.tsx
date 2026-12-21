import { CARD_FONT_CLASSES, CARD_FONT_FAMILY } from "@/components/wedding/card-fonts";
import { InvitationCardSvg } from "@/components/wedding/invitation-card";
import { siteCornerArt } from "@/lib/card-decor";
import { THEMES, type ThemeKey } from "@/lib/wedding-site";

/** Düğün sitesi teması seçimi (form içinde "theme" alanı). */
export function ThemePicker({ current, title }: { current: string; title: string }) {
  return (
    <fieldset className="sm:col-span-2">
      <legend className="mb-2 text-sm font-medium text-ink">Tema</legend>
      <span aria-hidden className={`sr-only ${CARD_FONT_CLASSES}`} />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {(Object.keys(THEMES) as ThemeKey[]).map((k) => {
          const t = THEMES[k];
          const ops = siteCornerArt(t.art, t.c.accent, t.c.bg);
          return (
            <label key={k} className="cursor-pointer rounded-2xl border-2 border-transparent p-1 has-checked:border-brand has-focus-visible:outline-2 has-focus-visible:outline-brand">
              <input type="radio" name="theme" value={k} defaultChecked={k === current} className="sr-only" />
              <span className="relative block aspect-4/3 overflow-hidden rounded-xl border border-line" style={{ background: t.c.bg }}>
                {ops.length > 0 && <InvitationCardSvg bare layout={{ w: 440, h: 440, bg: t.c.bg, ops }} className="absolute top-0 left-0 w-2/5" />}
                <span className="absolute inset-0 grid place-items-center px-2 text-center text-lg leading-tight" style={{ color: t.c.head, fontFamily: CARD_FONT_FAMILY[t.font] }}>{title}</span>
                <span className="absolute inset-x-0 bottom-0 h-2" style={{ background: t.c.accent }} />
              </span>
              <span className="mt-1 block text-center text-xs font-medium text-ink">{t.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
