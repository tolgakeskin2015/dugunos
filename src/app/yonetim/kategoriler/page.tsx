import { asc, count } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton, Textarea } from "@/components/ui/form";
import { saveCategory } from "@/server/actions/admin";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "Kategori Yönetimi" };
const MODULES = ["genel", "gelinlik", "salon", "organizasyon", "ceyiz", "kuyumcu", "fotograf", "mobilya", "kuafor", "balayi"];

type Cat = typeof s.categories.$inferSelect;

function CategoryForm({ c, parents }: { c?: Cat; parents: Cat[] }) {
  return (
    <ActionForm action={saveCategory} resetOnSuccess={!c} className="grid gap-3 sm:grid-cols-6 sm:items-end">
      {c && <input type="hidden" name="id" value={c.id} />}
      <Field label="Ad" name="name" className="sm:col-span-2"><Input name="name" defaultValue={c?.name} required /></Field>
      <Field label="Adres (slug)" name="slug"><Input name="slug" defaultValue={c?.slug} placeholder="otomatik" /></Field>
      <Field label="Üst kategori" name="parentId">
        <Select name="parentId" defaultValue={c?.parentId ?? ""}><option value="">Ana kategori</option>{parents.filter((p) => p.id !== c?.id).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</Select>
      </Field>
      <Field label="Modül" name="moduleKey"><Select name="moduleKey" defaultValue={c?.moduleKey ?? "genel"}>{MODULES.map((m) => <option key={m}>{m}</option>)}</Select></Field>
      <Field label="Sıra" name="sortOrder"><Input name="sortOrder" type="number" defaultValue={c?.sortOrder ?? 0} /></Field>
      <Field label="İkon (lucide)" name="icon" className="sm:col-span-2"><Input name="icon" defaultValue={c?.icon ?? ""} /></Field>
      <Field label="Seçim rehberi (il/ilçe sayfalarında gösterilir, markdown)" name="seoGuide" className="sm:col-span-6" hint="Alt kategori boş bırakılırsa ana kategorinin rehberi kullanılır. Fiyat veya istatistik yazmayın.">
        <Textarea name="seoGuide" rows={c?.parentId ? 3 : 5} defaultValue={c?.seoGuide ?? ""} />
      </Field>
      <div className="flex flex-wrap gap-4 text-sm sm:col-span-3">
        <label className="flex items-center gap-1.5"><input type="checkbox" name="isActive" defaultChecked={c ? c.isActive : true} /> Aktif</label>
        <label className="flex items-center gap-1.5"><input type="checkbox" name="showOnHome" defaultChecked={c?.showOnHome} /> Ana sayfada</label>
        <label className="flex items-center gap-1.5"><input type="checkbox" name="requiresLicense" defaultChecked={c?.requiresLicense} /> Yetki belgesi zorunlu</label>
      </div>
      <SubmitButton size="sm">{c ? "Kaydet" : "Ekle"}</SubmitButton>
      <div className="sm:col-span-6"><FormAlert /></div>
    </ActionForm>
  );
}

export default async function CategoriesAdmin() {
  await requireAdmin("admin.categories.manage");
  const [all, usage] = await Promise.all([
    db.select().from(s.categories).orderBy(asc(s.categories.sortOrder), asc(s.categories.name)),
    db.select({ id: s.businessCategories.categoryId, n: count() }).from(s.businessCategories).groupBy(s.businessCategories.categoryId),
  ]);
  const used = new Map(usage.map((u) => [u.id, u.n]));
  const roots = all.filter((c) => !c.parentId);
  return (
    <div className="mx-auto max-w-[1200px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Kategori Yönetimi</h1>
      <Card className="p-5">
        <p className="mb-3 font-semibold">Yeni kategori veya alt kategori</p>
        <CategoryForm parents={roots} />
      </Card>
      {roots.map((r) => (
        <Card key={r.id}>
          <CardHeader title={<span>{r.name} {!r.isActive && <span className="text-xs text-muted">(pasif)</span>}</span>} icon={r.icon ?? "Tag"} />
          <div className="space-y-4 px-5 pb-5">
            <details><summary className="cursor-pointer text-sm text-brand">Ana kategoriyi düzenle</summary><div className="mt-3"><CategoryForm c={r} parents={roots} /></div></details>
            <ul className="divide-y divide-line">
              {all.filter((c) => c.parentId === r.id).map((c) => (
                <li key={c.id} className="py-2">
                  <details>
                    <summary className="flex cursor-pointer flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <span className="font-medium">{c.name}</span>
                      <code className="text-xs text-muted">/{c.slug}</code>
                      {!c.isActive && <span className="text-xs text-muted">pasif</span>}
                      <span className="ml-auto text-xs text-muted">{used.get(c.id) ?? 0} işletme</span>
                    </summary>
                    <div className="mt-3"><CategoryForm c={c} parents={roots} /></div>
                  </details>
                </li>
              ))}
            </ul>
          </div>
        </Card>
      ))}
      <p className="text-xs text-muted">Kategoriler silinmez, pasifleştirilir; böylece geçmiş kayıtlar ve SEO adresleri bozulmaz.</p>
    </div>
  );
}
