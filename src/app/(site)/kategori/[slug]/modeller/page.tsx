import { permanentRedirect } from "next/navigation";

/** Eski adres: stil rehberleri /stil/[kategori] altına taşındı. */
export default async function OldModelHub({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  permanentRedirect(`/stil/${slug}`);
}
