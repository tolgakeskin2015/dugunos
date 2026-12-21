import { permanentRedirect } from "next/navigation";

/** Eski adres: model sayfaları /stil/[kategori]/[model] altına taşındı. */
export default async function OldModelPage({ params }: { params: Promise<{ slug: string; model: string }> }) {
  const { slug, model } = await params;
  permanentRedirect(`/stil/${slug}/${model}`);
}
