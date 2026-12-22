import Link from "next/link";
import { SocialHeader } from "@/components/social/tabs";
import { PostCard } from "@/components/social/post-card";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import type { PostView } from "@/lib/social";
import { requireAdmin } from "@/server/authz";
import { activeWhere, archivedWhere, listPosts } from "../_data";

export const metadata = { title: "İçerikler | Sosyal Medya Merkezi" };
export const dynamic = "force-dynamic";

const FILTERS: { key: string; label: string; views?: PostView[] }[] = [
  { key: "", label: "Tümü" },
  { key: "taslak", label: "Onay bekleyen", views: ["taslak"] },
  { key: "planli", label: "Planlanan", views: ["planli", "paylasiliyor"] },
  { key: "islem", label: "İşlem bekleyen", views: ["hata", "elle"] },
  { key: "yayinda", label: "Yayında", views: ["yayinda"] },
  { key: "arsiv", label: "Arşiv" },
];

export default async function SocialContents({ searchParams }: { searchParams: Promise<{ durum?: string }> }) {
  await requireAdmin("admin.social.manage");
  const { durum = "" } = await searchParams;
  const filter = FILTERS.find((f) => f.key === durum) ?? FILTERS[0];
  const all = await listPosts(filter.key === "arsiv" ? archivedWhere() : activeWhere(), { limit: 400 });
  const list = filter.views ? all.filter((p) => filter.views!.includes(p.view)) : all;
  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <SocialHeader active="/icerikler" />
      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link key={f.key} href={f.key ? `?durum=${f.key}` : "?"} aria-current={f.key === filter.key ? "page" : undefined} className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${f.key === filter.key ? "bg-plum text-white" : "border border-line bg-white hover:border-brand"}`}>{f.label}</Link>
        ))}
      </div>
      {list.length ? (
        <div className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">{list.map((p) => <PostCard key={p.id} post={p} />)}</div>
      ) : (
        <Card><EmptyState icon="Layers" title="Bu bölümde gönderi yok" action={<ButtonLink href="/yonetim/sosyal-medya/yeni">Yeni gönderi hazırla</ButtonLink>} /></Card>
      )}
    </div>
  );
}
