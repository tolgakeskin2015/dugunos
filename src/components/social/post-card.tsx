/* eslint-disable @next/next/no-img-element -- yüklenen dosyalar ve hazır JPEG'ler doğrudan gösterilir */
import Link from "next/link";
import type { PostRow } from "@/app/yonetim/sosyal-medya/_data";
import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";
import { KIND_LABELS, VIEW_LABELS, thumbSrc } from "@/lib/social";
import { quickApproveSocialPost } from "@/server/actions/social";
import { PlatformDots } from "./platform";

export const whenLabel = (d: Date | null) => (d ? formatDate(d, { day: "numeric", month: "short", weekday: "short", hour: "2-digit", minute: "2-digit" }) : null);

export function Thumb({ post, className }: { post: Pick<PostRow, "media" | "kind" | "title">; className?: string }) {
  const src = thumbSrc(post.media[0]);
  return (
    <span className={`relative block overflow-hidden bg-powder ${className ?? ""}`}>
      {src ? <img src={src} alt="" loading="lazy" className="size-full object-cover" /> : <span className="grid size-full place-items-center text-brand"><Icon name="Video" className="size-7" /></span>}
      {post.kind !== "image" && (
        <span className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-plum/85 px-2 py-0.5 text-[11px] font-semibold text-white">
          <Icon name={post.kind === "video" ? "Video" : "Layers"} className="size-3" />
          {post.kind === "video" ? "Video" : post.media.length}
        </span>
      )}
    </span>
  );
}

export function PostCard({ post }: { post: PostRow }) {
  const v = VIEW_LABELS[post.view];
  const href = `/yonetim/sosyal-medya/${post.id}`;
  return (
    <article className="flex overflow-hidden min-[520px]:flex-col rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-card)]">
      <Link href={href} aria-label={post.title} className="w-[36%] shrink-0 min-[520px]:w-full"><Thumb post={post} className="h-full w-full min-[520px]:aspect-[4/5] min-[520px]:h-auto" /></Link>
      <div className="flex min-w-0 flex-1 flex-col gap-2 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <Badge tone={v.tone}>{v.label}</Badge>
          <span className="text-xs text-muted">{KIND_LABELS[post.kind]}</span>
        </div>
        <Link href={href} className="line-clamp-2 text-sm font-semibold hover:text-brand">{post.title}</Link>
        <p className="line-clamp-2 text-xs text-muted">{post.captions.ortak}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
          <PlatformDots platforms={post.platforms} pubs={post.pubs} />
          {post.view !== "taslak" && <span className="text-right text-[11px] text-muted">{whenLabel(post.scheduledAt)}</span>}
        </div>
        {post.view === "taslak" && (
          <ActionForm action={quickApproveSocialPost} className="space-y-2 pt-1">
            <FormAlert />
            <input type="hidden" name="id" value={post.id} />
            <div className="flex gap-2">
              <SubmitButton size="sm" className="flex-1" pendingText="Onaylanıyor…"><Icon name="Check" className="size-4" /> Onayla</SubmitButton>
              <ButtonLink href={href} size="sm" variant="outline">İncele</ButtonLink>
            </div>
          </ActionForm>
        )}
      </div>
    </article>
  );
}
