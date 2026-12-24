"use client";
import { useState } from "react";
import { Field, Input } from "@/components/ui/form";
import { FirmLinkIcon } from "@/components/ui/firm-link-icon";
import { Icon } from "@/components/ui/icon";
import { FIRM_LINKS, FIRM_LINK_KINDS, firmLinkInput, parseFirmLink, type FirmLinkKind, type FirmLinks } from "@/lib/firm-links";

function LinkField({ kind, saved, disabled }: { kind: FirmLinkKind; saved: string; disabled: boolean }) {
  const [value, setValue] = useState(saved && firmLinkInput(kind, saved));
  const f = FIRM_LINKS[kind];
  const parsed = value.trim() ? parseFirmLink(kind, value) : null;
  const url = parsed && "url" in parsed ? parsed.url : null;
  return (
    <Field label={f.field} name={kind}>
      <div className="flex items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <span className="pointer-events-none absolute inset-y-0 left-3.5 grid place-items-center text-plum"><FirmLinkIcon kind={kind} /></span>
          <Input name={kind} value={value} onChange={(e) => setValue(e.target.value)} placeholder={f.placeholder} disabled={disabled} maxLength={1500} inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete={kind === "website" ? "url" : "off"} className="pl-10" />
        </div>
        {/* Firma, yazdığı hesabın gerçekten kendisine ait olduğunu kaydetmeden önce görebilsin */}
        {url && (
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${f.field} bağlantısını aç ve kontrol et`} className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl border border-line px-3 text-sm font-medium text-plum hover:border-brand/40 hover:bg-powder-50">
            Aç <Icon name="ExternalLink" className="size-3.5" />
          </a>
        )}
      </div>
      {f.hint && <p className="mt-1 text-xs text-muted">{f.hint}</p>}
    </Field>
  );
}

export function LinkFields({ saved, disabled }: { saved: FirmLinks; disabled: boolean }) {
  return (
    <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
      {FIRM_LINK_KINDS.map((k) => <LinkField key={k} kind={k} saved={saved[k] ?? ""} disabled={disabled} />)}
    </div>
  );
}
