import { SOCIAL_PLATFORMS, type SocialPlatform } from "@/lib/social";
import { cn } from "@/lib/cn";

/** Platform simgeleri: sade tek renk çizimler (yalnızca hangi ağdan söz edildiğini belirtmek için). */
const PATHS: Record<SocialPlatform, React.ReactNode> = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" />
    </>
  ),
  facebook: <path fill="currentColor" d="M13.6 21v-7.7h2.6l.4-3h-3V8.4c0-.9.2-1.5 1.5-1.5h1.6V4.2C16.4 4.1 15.5 4 14.4 4c-2.3 0-3.9 1.4-3.9 4v2.3H7.9v3h2.6V21z" />,
  youtube: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path fill="currentColor" d="M10 8.8v6.4l5.5-3.2z" />
    </>
  ),
  tiktok: <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M13 4v11.2a3.6 3.6 0 1 1-3.6-3.6M13 4c.3 2.7 2.2 4.6 5 4.8" />,
  x: <path fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" d="M5 4.5l14 15M19 4.5l-14 15" />,
};
export function PlatformIcon({ platform, className }: { platform: SocialPlatform; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-4", className)} role="img" aria-label={SOCIAL_PLATFORMS[platform].label}>
      {PATHS[platform]}
    </svg>
  );
}
const TONES: Record<string, string> = {
  published: "bg-green-50 text-success ring-green-200",
  failed: "bg-red-50 text-red-700 ring-red-200",
  manual: "bg-amber-50 text-amber-700 ring-amber-200",
};
export function PlatformDots({ platforms, pubs = [] }: { platforms: SocialPlatform[]; pubs?: { platform: string; status: string }[] }) {
  return (
    <span className="flex gap-1">
      {platforms.map((p) => (
        <span key={p} title={SOCIAL_PLATFORMS[p].label} className={cn("grid size-7 place-items-center rounded-full ring-1", TONES[pubs.find((x) => x.platform === p)?.status ?? ""] ?? "bg-stone-50 text-stone-600 ring-line")}>
          <PlatformIcon platform={p} className="size-3.5" />
        </span>
      ))}
    </span>
  );
}
