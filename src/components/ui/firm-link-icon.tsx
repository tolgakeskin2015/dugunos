import { PlatformIcon } from "@/components/social/platform";
import { cn } from "@/lib/cn";
import type { FirmLinkKind } from "@/lib/firm-links";
import { Icon } from "./icon";

/** Firma bağlantılarının simgesi. Yanında her zaman yazılı adı bulunduğu için ekran okuyucudan gizlenir. */
export function FirmLinkIcon({ kind, className }: { kind: FirmLinkKind; className?: string }) {
  if (kind === "website") return <Icon name="Globe" className={cn("size-4", className)} />;
  if (kind === "google")
    return (
      <svg viewBox="0 0 24 24" className={cn("size-4", className)} aria-hidden>
        <path fill="none" stroke="currentColor" strokeWidth="2.6" d="M18.4 6.4A8.2 8.2 0 1 0 20.2 12H12.4" />
      </svg>
    );
  return (
    <span aria-hidden className="contents">
      <PlatformIcon platform={kind} className={className} />
    </span>
  );
}
