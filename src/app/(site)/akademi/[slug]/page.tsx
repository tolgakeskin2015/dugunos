import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage, getPublishedPage } from "@/components/public/content-page";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await getPublishedPage("akademi", (await params).slug);
  if (!p) return {};
  return { title: p.metaTitle ?? p.title, description: p.metaDescription ?? p.excerpt ?? undefined, alternates: { canonical: `/akademi/${p.slug}` } };
}

export default async function Page({ params }: P) {
  const p = await getPublishedPage("akademi", (await params).slug);
  if (!p) notFound();
  return <ContentPage page={p} crumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "Akademi", href: "/akademi" }]} />;
}
