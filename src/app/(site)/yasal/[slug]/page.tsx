import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage, getPublishedPage } from "@/components/public/content-page";
import { hideUnfilledFields } from "@/lib/legal-text";
import { MAILBOX } from "@/lib/mail-center";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const p = await getPublishedPage("yasal", (await params).slug);
  if (!p) return {};
  return { title: p.metaTitle ?? p.title, description: p.metaDescription ?? p.excerpt ?? undefined, alternates: { canonical: `/yasal/${p.slug}` } };
}

export default async function Page({ params }: P) {
  const p = await getPublishedPage("yasal", (await params).slug);
  if (!p) notFound();
  return <ContentPage page={{ ...p, body: hideUnfilledFields(p.body, MAILBOX) }} crumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "Yasal" }]} />;
}
