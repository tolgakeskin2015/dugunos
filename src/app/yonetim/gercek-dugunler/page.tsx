import Link from "next/link";
import { and, asc, desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, FormAlert, Input } from "@/components/ui/form";
import { formatDate } from "@/lib/dates";
import { moderateRealWedding } from "@/server/actions/real-weddings";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "Gerçek Düğün Denetimi" };
const TABS = [
  { key: "submitted", label: "İnceleme bekleyen" },
  { key: "published", label: "Yayında" },
  { key: "rejected", label: "Düzenleme istenen" },
] as const;

export default async function RealWeddingModeration({ searchParams }: { searchParams: Promise<{ durum?: string }> }) {
  await requireAdmin("admin.content.manage");
  const { durum } = await searchParams;
  const tab = TABS.find((t) => t.key === durum)?.key ?? "submitted";
  const rows = await db
    .select({ rw: s.realWeddings, couple: s.couples.displayName, city: s.cities.name })
    .from(s.realWeddings)
    .innerJoin(s.couples, eq(s.couples.id, s.realWeddings.coupleId))
    .leftJoin(s.cities, eq(s.cities.id, s.realWeddings.cityId))
    .where(eq(s.realWeddings.status, tab))
    .orderBy(desc(s.realWeddings.updatedAt))
    .limit(50);
  const ids = rows.map((r) => r.rw.id);
  const [photos, vendors] = ids.length
    ? await Promise.all([
        db.select().from(s.realWeddingPhotos).where(inArray(s.realWeddingPhotos.realWeddingId, ids)).orderBy(asc(s.realWeddingPhotos.sortOrder)),
        db.select({ rid: s.realWeddingVendors.realWeddingId, name: s.businesses.displayName }).from(s.realWeddingVendors).innerJoin(s.businesses, and(eq(s.businesses.id, s.realWeddingVendors.businessId))).where(inArray(s.realWeddingVendors.realWeddingId, ids)),
      ])
    : [[], []];

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Gerçek Düğün Denetimi</h1>
        <p className="text-sm text-muted">Hikâye ve fotoğrafları yayından önce kontrol edin: kişisel veri, iletişim bilgisi, reklam dili, uygunsuz içerik ve başkasına ait fotoğraf olmamalı.</p>
      </div>
      <nav className="flex flex-wrap gap-2">
        {TABS.map((t) => <Link key={t.key} href={`/yonetim/gercek-dugunler?durum=${t.key}`} className={`rounded-full px-4 py-1.5 text-sm font-medium ${tab === t.key ? "brand-gradient text-white" : "bg-white ring-1 ring-line"}`}>{t.label}</Link>)}
      </nav>
      {rows.length === 0 ? (
        <Card><EmptyState icon="Camera" title="Bu listede hikâye yok" /></Card>
      ) : (
        rows.map(({ rw, couple, city }) => (
          <Card key={rw.id} className="space-y-3 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-ink">{rw.title}</p>
                <p className="text-sm text-muted">{couple} · {city ?? "Şehir yok"} · güncellendi {formatDate(rw.updatedAt)} · onay {rw.consentAt ? formatDate(rw.consentAt) : "yok"}</p>
              </div>
              <Badge tone="neutral">{vendors.filter((v) => v.rid === rw.id).map((v) => v.name).join(", ") || "Firma etiketi yok"}</Badge>
            </div>
            <p className="line-clamp-6 whitespace-pre-line text-sm text-ink/85">{rw.story}</p>
            <div className="flex gap-2 overflow-x-auto">
              {photos.filter((p) => p.realWeddingId === rw.id).map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.id} src={`/api/v1/media/${p.mediaId}`} alt={p.caption ?? ""} className="h-28 w-40 shrink-0 rounded-lg object-cover" />
              ))}
            </div>
            <ActionForm action={moderateRealWedding} className="flex flex-wrap items-center gap-2">
              <input type="hidden" name="id" value={rw.id} />
              <Input name="note" placeholder="Gerekçe (düzenleme isteğinde zorunlu, çifte iletilir)" className="h-9 min-w-0 flex-1 text-xs" maxLength={1000} aria-label="Gerekçe" />
              {rw.status !== "published" && <button name="decision" value="publish" className="rounded-full bg-success px-3 py-1.5 text-xs font-semibold text-white">Yayınla</button>}
              {rw.status === "submitted" && <button name="decision" value="reject" className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-700">Düzenleme iste</button>}
              {rw.status === "published" && <button name="decision" value="unpublish" className="rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">Yayından kaldır</button>}
              <div className="basis-full"><FormAlert /></div>
            </ActionForm>
          </Card>
        ))
      )}
    </div>
  );
}
