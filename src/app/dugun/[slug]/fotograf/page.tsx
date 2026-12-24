import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/ui/icon";
import { PhotoUploadForm } from "@/components/wedding/photo-upload-form";
import { themeOf } from "@/lib/wedding-site";
import { approvedGuestPhotos, resolvePhotoAccess } from "@/server/queries/guest-photos";

type P = { params: Promise<{ slug: string }>; searchParams: Promise<{ t?: string; k?: string }> };

export const metadata: Metadata = { title: "Fotoğraf paylaş", robots: { index: false, follow: false }, referrer: "no-referrer" };

/** Masadaki QR koddan veya kişiye özel davetiyeden açılan misafir fotoğraf sayfası. */
export default async function GuestPhotoPage({ params, searchParams }: P) {
  const { slug } = await params;
  const { t, k } = await searchParams;
  const access = await resolvePhotoAccess(slug, { t, k });
  if (!access || !access.inv.photoUploadEnabled) notFound();
  const { inv, guest } = access;
  const theme = themeOf(inv.theme);
  const photos = await approvedGuestPhotos(inv.id);
  const q = t ? `t=${t}` : `k=${k}`;
  return (
    <div className={`min-h-screen ${theme.bg} px-5 py-10 text-(--w-ink)`} style={theme.vars}>
      <div className="mx-auto max-w-3xl space-y-6">
        <header className="text-center">
          <p className={`text-xs font-semibold tracking-[0.3em] uppercase ${theme.accent}`}>Anılarımızı paylaşın</p>
          <h1 className="mt-3 font-serif text-4xl font-semibold text-(--w-head)">{inv.title}</h1>
          <p className="mt-3 opacity-85">Düğünümüzde çektiğiniz fotoğrafları bizimle paylaşır mısınız?</p>
        </header>
        <section className="rounded-3xl border border-line bg-white p-6 text-ink shadow-soft">
          <PhotoUploadForm slug={slug} t={t} k={t ? undefined : k} defaultName={guest?.fullName} />
          <p className="mt-4 text-xs text-muted">Yalnızca paylaşma hakkınız olan fotoğrafları yükleyin. Çift onaylarsa diğer davetlilere görünür. <Link href="/yasal/misafir-aydinlatma-metni" target="_blank" className="underline">Aydınlatma metni</Link></p>
        </section>
        {photos.length > 0 && (
          <section>
            <h2 className={"flex items-center gap-2 font-serif text-2xl font-semibold text-(--w-head)"}><Icon name="Image" className="size-6" />Misafir galerisi</h2>
            <div className="mt-4 columns-2 gap-3 sm:columns-3">
              {photos.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.id} src={`/dugun/${slug}/fotolar/${p.id}?${q}`} alt={p.uploaderName ? `${p.uploaderName} paylaştı` : ""} loading="lazy" className="mb-3 w-full rounded-xl" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
