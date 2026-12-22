import type { Metadata } from "next";
import Link from "next/link";
import { AlbumDecision } from "@/components/proof/album-decision";
import { PhotoPicker } from "@/components/proof/photo-picker";
import { Icon } from "@/components/ui/icon";
import { getJobSheet } from "@/lib/job-sheets";
import { professionOf } from "@/server/queries/profession";
import { proofByToken, proofItems } from "@/server/photo-proofs";

export const metadata: Metadata = { title: "Seçim ve onay", robots: { index: false, follow: false }, referrer: "no-referrer" };

/** Firmanın çifte gönderdiği sayfa: fotoğrafçıda fotoğraf seçimi ve albüm onayı, diğer mesleklerde tasarım onayı. */
export default async function ProofPublicPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const v = await proofByToken(token);
  if (!v)
    return (
      <main className="grid min-h-screen place-items-center bg-ivory px-5 text-center">
        <div className="max-w-sm space-y-2">
          <Icon name="Heart" className="mx-auto size-8 text-brand" />
          <h1 className="font-display text-2xl font-semibold text-plum">Bu bağlantı açık değil</h1>
          <p className="text-muted">Bağlantı kapatılmış veya yenilenmiş olabilir. Firmanızdan güncel bağlantıyı isteyin.</p>
        </div>
      </main>
    );
  const { proof: p } = v;
  const [items, prof] = await Promise.all([proofItems(p.id), professionOf(v)]);
  const design = getJobSheet(prof.key)?.design;
  const pub = (x: (typeof items)[number]) => ({ id: x.id, name: x.name, picked: x.picked });
  const photos = items.filter((x) => x.kind === "photo").map(pub);
  const album = items.filter((x) => x.kind === "album").map(pub);
  const base = `/secim/${token}/foto`;

  return (
    <main className="min-h-screen bg-ivory pb-32">
      <header className="border-b border-line bg-white px-5 py-8 text-center">
        <p className="text-sm font-semibold text-brand">{v.business}</p>
        <h1 className="mx-auto mt-1 max-w-2xl font-display text-2xl font-semibold text-plum sm:text-3xl">{v.title}</h1>
        {p.message && <p className="mx-auto mt-3 max-w-xl whitespace-pre-line text-muted">{p.message}</p>}
      </header>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6">
        {album.length > 0 && (
          <section className="space-y-5">
            <h2 className="font-display text-xl font-semibold text-plum">{design ? "Tasarımınız" : "Albüm tasarımınız"} ({album.length} {design ? "görsel" : "sayfa"})</h2>
            <div className="space-y-4">
              {album.map((x, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={x.id} src={`${base}/${x.id}`} alt={`${design ? "Tasarım" : "Albüm sayfası"} ${i + 1}`} loading={i > 1 ? "lazy" : undefined} className="w-full rounded-xl bg-white shadow-sm" />
              ))}
            </div>
            <AlbumDecision token={token} status={p.albumStatus} note={p.albumNote} design={design?.after} />
          </section>
        )}
        {photos.length > 0 && <PhotoPicker token={token} base={base} photos={photos} max={p.maxPicks} submitted={!!p.submittedAt} note={p.pickNote} />}
        {!photos.length && !album.length && <p className="py-16 text-center text-muted">{p.albumStatus === "approved" ? "Onayınız alındı. Teşekkür ederiz." : design ? "Tasarımınız hazırlanıyor. Yüklenince bu sayfada görünecek." : "Fotoğraflarınız hazırlanıyor. Yüklenince bu sayfada görünecek."}</p>}
      </div>
      <p className="px-5 text-center text-xs text-muted">Bu sayfa size özeldir, bağlantıyı yalnızca güvendiğiniz kişilerle paylaşın. <Link href="/" className="font-semibold text-brand">DüğünOS</Link></p>
    </main>
  );
}
