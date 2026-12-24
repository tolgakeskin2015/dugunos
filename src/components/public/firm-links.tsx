"use client";
import { FirmLinkIcon } from "@/components/ui/firm-link-icon";
import { FIRM_LINKS, firmLinkText, type FirmLinkKind } from "@/lib/firm-links";

/** Tıklamayı arka planda sayar; bağlantı her durumda doğrudan açılır. */
function count(businessId: string, kind: FirmLinkKind) {
  if (navigator.webdriver) return;
  fetch("/api/v1/firma-baglanti", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ b: businessId, k: kind }), keepalive: true }).catch(() => {});
}

export function FirmLinkList({ businessId, businessName, links, counted }: { businessId: string; businessName: string; links: { kind: FirmLinkKind; url: string }[]; counted: boolean }) {
  return (
    <ul className="grid grid-cols-2 gap-2">
      {links.map(({ kind, url }) => {
        const hit = counted ? () => count(businessId, kind) : undefined;
        return (
          <li key={kind} className="min-w-0">
            <a
              href={url}
              target="_blank"
              rel="nofollow noopener ugc"
              onClick={hit}
              onAuxClick={hit && ((e) => e.button === 1 && hit())}
              aria-label={`${businessName}: ${FIRM_LINKS[kind].label} (yeni sekmede açılır)`}
              className="group flex h-full min-h-11 items-center gap-2.5 rounded-xl border border-line px-2.5 py-2 hover:border-brand/40 hover:bg-powder-50 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-powder-50 text-plum group-hover:bg-white group-hover:text-brand"><FirmLinkIcon kind={kind} /></span>
              <span className="min-w-0 leading-tight">
                <span className="block truncate text-[13px] font-medium text-ink">{kind === "google" ? "Google" : FIRM_LINKS[kind].label}</span>
                <span className="block truncate text-xs text-muted">{firmLinkText(kind, url)}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
