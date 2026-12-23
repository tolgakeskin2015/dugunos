/* eslint-disable @next/next/no-img-element -- yüklenen dosyalar ve hazır JPEG'ler doğrudan gösterilir */
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { socialPosts } from "@/db/schema";
import { CaptionFields } from "@/components/social/caption-fields";
import { CopyButton } from "@/components/social/copy-button";
import { PlatformIcon } from "@/components/social/platform";
import { whenLabel } from "@/components/social/post-card";
import { PublishButtons } from "@/components/social/publish-buttons";
import { SocialHeader } from "@/components/social/tabs";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ActionForm, FormAlert, Input, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { SOCIAL_PLATFORMS, VIEW_LABELS, captionFor, dateToTrLocal, mediaSrc, nextFreeSlot } from "@/lib/social";
import { tagCaption } from "@/lib/traffic";
import { markSocialShared, retrySocialPublication, setSocialPostStatus, updateSocialPost } from "@/server/actions/social";
import { requireAdmin } from "@/server/authz";
import { getSocialSettings, takenSlots } from "@/server/social";
import { listPosts } from "../_data";

export const metadata = { title: "Gönderi | Sosyal Medya Merkezi" };
export const dynamic = "force-dynamic";

const PUB_LABELS = {
  planned: { label: "Sırada", tone: "brand" },
  processing: { label: "Dosya işleniyor", tone: "brand" },
  sending: { label: "Gönderiliyor", tone: "brand" },
  published: { label: "Paylaşıldı", tone: "success" },
  failed: { label: "Paylaşılamadı", tone: "danger" },
  manual: { label: "Siz paylaşacaksınız", tone: "warning" },
} as const;

export default async function SocialPostPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin("admin.social.manage");
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [post] = await listPosts(eq(socialPosts.id, id));
  if (!post) notFound();
  const [settings, taken] = await Promise.all([getSocialSettings(), takenSlots()]);
  const now = new Date();
  const next = nextFreeSlot(settings.slots, taken, now);
  const view = VIEW_LABELS[post.view];
  const busy = post.pubs.some((p) => p.status === "processing" || p.status === "sending");
  const published = post.pubs.filter((p) => p.status === "published");
  const allDone = post.view === "yayinda";
  const archived = post.view === "arsiv";
  const scheduled = post.view === "planli";
  const order = Object.keys(SOCIAL_PLATFORMS);
  const pubs = [...post.pubs].sort((a, b) => order.indexOf(a.platform) - order.indexOf(b.platform));

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <SocialHeader active="/icerikler" />
      <div className="flex flex-wrap items-center gap-3">
        <Link href="/yonetim/sosyal-medya/icerikler" className="flex items-center gap-1 text-sm font-semibold text-brand hover:underline"><Icon name="ChevronLeft" className="size-4" /> İçerikler</Link>
        <Badge tone={view.tone}>{view.label}</Badge>
        {post.scheduledAt && post.view !== "taslak" && <span className="text-sm text-muted">{whenLabel(post.scheduledAt)}</span>}
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
        <Card className="p-4 lg:sticky lg:top-4">
          {post.kind === "video" ? (
            <video controls playsInline preload="metadata" poster={post.media[0].cover ? mediaSrc(post.media[0].cover) : undefined} src={mediaSrc(post.media[0])} className="mx-auto max-h-[70vh] w-full rounded-2xl bg-plum" />
          ) : (
            <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-2xl" tabIndex={0} aria-label="Gönderi görselleri">
              {post.media.map((m, i) => <img key={i} src={mediaSrc(m)} alt={m.alt ?? `${post.title}, ${i + 1}. görsel`} className="w-full shrink-0 snap-center rounded-2xl" />)}
            </div>
          )}
          {post.media.length > 1 && <p className="mt-2 text-center text-xs text-muted">{post.media.length} görsel, yana kaydırarak bakın</p>}
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {post.media.map((m, i) => (
              <a key={i} href={mediaSrc(m)} download={`dugunos-${i + 1}.${m.type === "video" ? "mp4" : "jpg"}`} target="_blank" className={buttonClass("soft", "sm")}><Icon name="Download" className="size-4" /> {post.media.length > 1 ? `${i + 1}. görsel` : "İndir"}</a>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          {pubs.length > 0 && (
            <Card className="p-5">
              <h2 className="text-[17px] font-semibold">Platformlar</h2>
              <ul className="mt-2 divide-y divide-line">
                {pubs.map((p) => {
                  const st = PUB_LABELS[p.status];
                  const ready = post.scheduledAt! <= now;
                  return (
                    <li key={p.id} className="space-y-2 py-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <PlatformIcon platform={p.platform} className="size-5 text-plum" />
                        <span className="font-semibold">{SOCIAL_PLATFORMS[p.platform].label}</span>
                        <Badge tone={st.tone}>{st.label}</Badge>
                        {p.metrics && <span className="text-xs text-muted">{[p.metrics.views !== undefined && `${p.metrics.views} izlenme`, p.metrics.likes !== undefined && `${p.metrics.likes} beğeni`, p.metrics.comments !== undefined && `${p.metrics.comments} yorum`].filter(Boolean).join(" · ")}</span>}
                        {p.permalink && <a href={p.permalink} target="_blank" rel="noopener noreferrer" className="ml-auto flex items-center gap-1 text-sm font-semibold text-brand hover:underline">Gönderiyi aç <Icon name="ExternalLink" className="size-3.5" /></a>}
                      </div>
                      {p.error && <p className={`text-sm ${p.status === "failed" ? "text-red-700" : "text-amber-700"}`}>{p.error}</p>}
                      {(p.status === "manual" || p.status === "failed") && !archived && (
                        <div className="space-y-3 rounded-2xl bg-ivory p-3">
                          {p.status === "manual" && !ready && <p className="text-sm text-muted">Paylaşım zamanı gelince bildirim alırsınız.</p>}
                          <div className="flex flex-wrap gap-2">
                            <CopyButton text={tagCaption(captionFor(post.captions, p.platform), p.platform, post.id, SOCIAL_PLATFORMS[p.platform].captionMax)} />
                            <a href={SOCIAL_PLATFORMS[p.platform].openUrl} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "sm")}>{SOCIAL_PLATFORMS[p.platform].label} sayfasını aç <Icon name="ExternalLink" className="size-3.5" /></a>
                            {p.status === "failed" && (
                              <ActionForm action={retrySocialPublication} className="space-y-2"><input type="hidden" name="id" value={p.id} /><SubmitButton size="sm" pendingText="Deneniyor…"><Icon name="RefreshCw" className="size-4" /> Yeniden dene</SubmitButton><FormAlert /></ActionForm>
                            )}
                          </div>
                          <ActionForm action={markSocialShared} className="space-y-2">
                            <input type="hidden" name="id" value={p.id} />
                            <div className="flex flex-wrap items-center gap-2">
                              <Input name="permalink" id={`permalink-${p.id}`} type="url" aria-label="Gönderi bağlantısı" placeholder="Gönderi bağlantısı (isteğe bağlı)" className="min-w-52 flex-1 basis-52" />
                              <SubmitButton size="sm" variant="soft"><Icon name="Check" className="size-4" /> Paylaştım</SubmitButton>
                            </div>
                            <FormAlert />
                          </ActionForm>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Card>
          )}

          {archived ? (
            <Card className="p-5">
              <p className="text-sm text-muted">Bu gönderi arşivde. Yeniden kullanmak için arşivden çıkarın.</p>
              <form action={setSocialPostStatus} className="mt-3"><input type="hidden" name="id" value={post.id} /><button name="op" value="arsivden-cikar" className={buttonClass()}>Arşivden çıkar</button></form>
            </Card>
          ) : (
            <Card className="p-5">
              {allDone || busy ? (
                <>
                  <h2 className="text-[17px] font-semibold">{post.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed whitespace-pre-line">{post.captions.ortak}</p>
                </>
              ) : (
                <ActionForm action={updateSocialPost} className="space-y-4">
                  <input type="hidden" name="id" value={post.id} />
                  <CaptionFields kind={post.kind} title={post.title} captions={post.captions} platforms={post.platforms} locked={published.map((p) => p.platform)} />
                  {published.map((p) => <input key={p.id} type="hidden" name="platforms" value={p.platform} />)}
                  <PublishButtons scheduled={scheduled} defaultAt={dateToTrLocal(scheduled ? post.scheduledAt! : (next ?? now))} minAt={dateToTrLocal(now)} nextSlot={next ? whenLabel(next) : null} />
                </ActionForm>
              )}
            </Card>
          )}

          {!archived && !busy && (
            <form action={setSocialPostStatus} className="flex flex-wrap gap-2">
              <input type="hidden" name="id" value={post.id} />
              {post.status === "approved" && !allDone && <button name="op" value="geri-al" className={buttonClass("outline", "sm")}>Paylaşımı geri çek</button>}
              <button name="op" value="arsivle" className={buttonClass("ghost", "sm")}>Arşivle</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
