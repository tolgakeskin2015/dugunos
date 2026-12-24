import Link from "next/link";
import { asc, ne } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { saveContentPage } from "@/server/actions/admin";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "İçerik ve SEO" };
const SECTIONS = { sayfa: "Sayfa", akademi: "Akademi", rehber: "Rehber" } as const;
type Page = typeof s.contentPages.$inferSelect;

function PageForm({ p }: { p?: Page }) {
  return (
    <ActionForm action={saveContentPage} resetOnSuccess={!p} className="grid gap-3 sm:grid-cols-4">
      {p && <input type="hidden" name="id" value={p.id} />}
      <div className="sm:col-span-4"><FormAlert /></div>
      <Field label="Başlık" name="title" className="sm:col-span-2"><Input name="title" defaultValue={p?.title} required /></Field>
      <Field label="Adres" name="slug"><Input name="slug" defaultValue={p?.slug} placeholder="otomatik" /></Field>
      <Field label="Bölüm" name="section"><Select name="section" defaultValue={p?.section ?? "sayfa"}>{Object.entries(SECTIONS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
      <Field label="Özet" name="excerpt" className="sm:col-span-4"><Input name="excerpt" defaultValue={p?.excerpt ?? ""} /></Field>
      <Field label="İçerik (Markdown)" name="body" className="sm:col-span-4"><Textarea name="body" rows={10} defaultValue={p?.body} className="font-mono text-xs" /></Field>
      <Field label="SEO başlığı" name="metaTitle" className="sm:col-span-2"><Input name="metaTitle" defaultValue={p?.metaTitle ?? ""} /></Field>
      <Field label="SEO açıklaması" name="metaDescription" className="sm:col-span-2"><Input name="metaDescription" defaultValue={p?.metaDescription ?? ""} /></Field>
      <label className="flex items-center gap-2 text-sm sm:col-span-3"><input type="checkbox" name="isPublished" defaultChecked={p?.isPublished} /> Yayında</label>
      <SubmitButton size="sm">{p ? "Kaydet" : "Oluştur"}</SubmitButton>
    </ActionForm>
  );
}

export default async function ContentAdmin() {
  await requireAdmin("admin.content.manage");
  const pages = await db.select().from(s.contentPages).where(ne(s.contentPages.section, "yasal")).orderBy(asc(s.contentPages.section), asc(s.contentPages.title));
  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">İçerik ve SEO</h1>
      <p className="text-sm text-muted">Yasal metinler buradan düzenlenmez: üyelerin onay kaydı metnin sürümüne bağlı olduğu için sürümlü olarak yazılımın içinde tutulur. Yayındaki hâllerini <Link href="/yasal" className="text-brand underline">Yasal Metinler</Link> sayfasında görebilirsiniz.</p>
      <Card className="p-5"><p className="mb-3 font-semibold">Yeni sayfa</p><PageForm /></Card>
      <Card>
        <CardHeader title={`Sayfalar (${pages.length})`} icon="ScrollText" />
        <ul className="divide-y divide-line px-5 pb-3">
          {pages.map((p) => (
            <li key={p.id} className="py-2.5">
              <details>
                <summary className="flex cursor-pointer flex-wrap items-center gap-3 text-sm">
                  <span className="font-medium">{p.title}</span>
                  <Badge tone="neutral">{SECTIONS[p.section as keyof typeof SECTIONS] ?? p.section}</Badge>
                  <code className="text-xs text-muted">/{["akademi", "rehber"].includes(p.section) ? p.section : "sayfa"}/{p.slug}</code>
                  <Badge className="ml-auto" tone={p.isPublished ? "success" : "warning"}>{p.isPublished ? "Yayında" : "Taslak"}</Badge>
                </summary>
                <div className="mt-3"><PageForm p={p} /></div>
              </details>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
