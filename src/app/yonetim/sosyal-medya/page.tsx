import Link from "next/link";
import { SocialHeader } from "@/components/social/tabs";
import { PlatformDots, PlatformIcon } from "@/components/social/platform";
import { PostCard, Thumb, whenLabel } from "@/components/social/post-card";
import { Stat } from "@/components/panel/module-tabs";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { PLATFORM_KEYS, SOCIAL_PLATFORMS, VIEW_LABELS } from "@/lib/social";
import { requireAdmin } from "@/server/authz";
import { getAccounts, getSocialSettings, syncReadyPosts } from "@/server/social";
import { activeWhere, listPosts, publishedTotals } from "./_data";

export const metadata = { title: "Sosyal Medya Merkezi" };
export const dynamic = "force-dynamic";

export default async function SocialHome() {
  await requireAdmin("admin.social.manage");
  await syncReadyPosts();
  const [posts, accounts, settings, published] = await Promise.all([listPosts(activeWhere(), { order: "sira", limit: 400 }), getAccounts(), getSocialSettings(), publishedTotals()]);
  const drafts = posts.filter((p) => p.view === "taslak");
  const upcoming = posts.filter((p) => p.view === "planli").sort((a, b) => a.scheduledAt!.getTime() - b.scheduledAt!.getTime());
  const attention = posts.filter((p) => p.view === "hata" || p.view === "elle");
  const sum = (k: "likes" | "comments" | "views") => published.reduce((n, r) => n + (r.metrics?.[k] ?? 0), 0);
  const measured = published.some((r) => r.metrics);

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <SocialHeader active="" drafts={drafts.length} />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Onayınızı bekleyen" value={drafts.length} icon="Hourglass" />
        <Stat label="Planlanan" value={upcoming.length} icon="CalendarClock" hint={upcoming[0] ? `Sıradaki: ${whenLabel(upcoming[0].scheduledAt)}` : undefined} />
        <Stat label="Yapılan paylaşım" value={published.length} icon="CircleCheck" tone="success" />
        <Stat label="Beğeni ve yorum" value={measured ? sum("likes") + sum("comments") : "—"} icon="Heart" hint={measured ? (sum("views") ? `${sum("views").toLocaleString("tr-TR")} YouTube izlenmesi` : undefined) : "İlk otomatik paylaşımdan sonra"} />
      </div>

      {attention.length > 0 && (
        <Card className="p-5">
          <h2 className="text-[17px] font-semibold">Sizden bir işlem bekleyenler</h2>
          <ul className="mt-3 divide-y divide-line">
            {attention.map((p) => (
              <li key={p.id}>
                <Link href={`/yonetim/sosyal-medya/${p.id}`} className="flex items-center gap-3 py-2.5 hover:text-brand">
                  <Thumb post={p} className="size-12 shrink-0 rounded-xl" />
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold">{p.title}</span>
                  <PlatformDots platforms={p.platforms} pubs={p.pubs} />
                  <Badge tone={VIEW_LABELS[p.view].tone} className="hidden sm:inline-flex">{VIEW_LABELS[p.view].label}</Badge>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <section>
          <div className="mb-3 flex items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-plum">Onayınızı bekleyenler</h2>
              <p className="text-sm text-muted">Onayladığınız gönderi, haftalık planınızdaki sıradaki boş saate yerleşir.</p>
            </div>
            {drafts.length > 6 && <Link href="/yonetim/sosyal-medya/icerikler?durum=taslak" className="text-sm font-semibold text-brand hover:underline">Tümü ({drafts.length})</Link>}
          </div>
          {drafts.length ? (
            <div className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 lg:grid-cols-3">{drafts.slice(0, 6).map((p) => <PostCard key={p.id} post={p} />)}</div>
          ) : (
            <Card><EmptyState icon="CircleCheck" title="Bekleyen taslak yok" text="Stüdyodan yeni bir gönderi ya da video hazırlayabilirsiniz." action={<ButtonLink href="/yonetim/sosyal-medya/yeni">Stüdyoyu aç</ButtonLink>} /></Card>
          )}
        </section>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Hesaplar" icon="Globe" action={{ label: "Yönet", href: "/yonetim/sosyal-medya/hesaplar" }} />
            <ul className="divide-y divide-line px-5 pb-3">
              {PLATFORM_KEYS.map((p) => {
                const a = accounts.find((x) => x.platform === p);
                const auto = SOCIAL_PLATFORMS[p].auto;
                return (
                  <li key={p} className="flex items-center gap-3 py-2.5 text-sm">
                    <PlatformIcon platform={p} className="size-5 text-plum" />
                    <span className="min-w-0 flex-1"><span className="font-semibold">{SOCIAL_PLATFORMS[p].label}</span>{a && <span className="block truncate text-xs text-muted">{a.displayName}</span>}</span>
                    {!auto ? <Badge tone="neutral">Elle</Badge> : a ? <Badge tone={a.status === "connected" ? "success" : "danger"}>{a.status === "connected" ? "Bağlı" : "Yeniden bağla"}</Badge> : <Badge tone="warning">Bağlı değil</Badge>}
                  </li>
                );
              })}
            </ul>
          </Card>
          <Card>
            <CardHeader title="Sıradaki paylaşımlar" icon="CalendarClock" action={{ label: "Takvim", href: "/yonetim/sosyal-medya/takvim" }} />
            {upcoming.length ? (
              <ul className="divide-y divide-line px-5 pb-3">
                {upcoming.slice(0, 6).map((p) => (
                  <li key={p.id}>
                    <Link href={`/yonetim/sosyal-medya/${p.id}`} className="flex items-center gap-3 py-2.5 hover:text-brand">
                      <Thumb post={p} className="size-12 shrink-0 rounded-xl" />
                      <span className="min-w-0"><span className="block truncate text-sm font-semibold">{p.title}</span><span className="block text-xs text-muted">{whenLabel(p.scheduledAt)}</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState compact icon="CalendarClock" title="Planlanmış paylaşım yok" />
            )}
            <p className="border-t border-line px-5 py-3 text-xs text-muted">
              {settings.mode === "otomatik" ? "Tam otomatik mod açık: hazır içerikler boş saatlere kendiliğinden yerleşir." : "Onaylı mod: siz onaylamadan hiçbir şey paylaşılmaz."}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
