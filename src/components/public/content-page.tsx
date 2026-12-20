import { and, eq } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db";
import { contentPages } from "@/db/schema";
import { Breadcrumbs } from "./listing";
import { Markdown } from "./markdown";
import { formatDate } from "@/lib/dates";

export const getPublishedPage = cache(async (section: string, slug: string) => {
  const [p] = await db.select().from(contentPages).where(and(eq(contentPages.section, section), eq(contentPages.slug, slug), eq(contentPages.isPublished, true))).limit(1);
  return p ?? null;
});

export function ContentPage({ page, crumbs }: { page: NonNullable<Awaited<ReturnType<typeof getPublishedPage>>>; crumbs: { label: string; href?: string }[] }) {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <Breadcrumbs items={[...crumbs, { label: page.title }]} />
      <h1 className="font-display text-4xl font-semibold text-plum">{page.title}</h1>
      {page.updatedAt && <p className="text-sm text-muted">Son güncelleme: {formatDate(page.updatedAt)}</p>}
      <Markdown source={page.body} />
    </article>
  );
}
