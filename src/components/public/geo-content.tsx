import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Markdown } from "./markdown";

/** Yöneticinin yazdığı yerel metin varsa onu, yoksa veriye dayalı (uydurma içermeyen) açıklamayı gösterir. */
export function LocalIntro({ custom, fallback }: { custom?: string | null; fallback: string }) {
  return (
    <div className="max-w-3xl text-[15px] leading-7 text-ink/80">
      {custom?.trim() ? <Markdown source={custom} /> : <p>{fallback}</p>}
    </div>
  );
}

/**
 * Nikâh başvurusu hakkında ülke genelinde geçerli, genel bilgi.
 * Kurum adresi/ücret gibi yerel ve değişken bilgiler uydurulmaz; ziyaretçi belediyesine yönlendirilir.
 */
export function NikahInfo({ place }: { place: string }) {
  return (
    <Card className="p-5 sm:p-6">
      <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-plum"><Icon name="FileText" className="size-5 text-brand" />{place} nikâh başvurusu</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-ink/80">
        <li>Başvuru, çiftlerden birinin yerleşim yerindeki belediyenin evlendirme memurluğuna (müdürlüğüne) yapılır; il ve ilçe müftülükleri de evlendirme memurluğu yetkisine sahiptir.</li>
        <li>Genellikle istenenler: kimlik kartı, evlenme beyannamesi (memurlukta doldurulur), evlenmeye engel hâli olmadığını gösteren sağlık raporu ve vesikalık fotoğraflar.</li>
        <li>Nikâh salonu, saat ve ücretler belediyeden belediyeye değişir; güncel bilgiyi başvurudan önce belediyenizden teyit edin.</li>
      </ul>
      <p className="mt-3 text-xs text-muted">Bu bilgiler genel niteliktedir. Resmî ve güncel koşullar için Evlendirme Yönetmeliği&apos;ne ve belediyenize başvurun.</p>
    </Card>
  );
}

export function CategoryGuide({ title, guide }: { title: string; guide?: string | null }) {
  if (!guide?.trim()) return null;
  return (
    <Card className="p-5 sm:p-6">
      <h2 className="mb-2 font-serif text-2xl font-semibold text-plum">{title}</h2>
      <div className="text-sm leading-6 text-ink/80"><Markdown source={guide} /></div>
    </Card>
  );
}

export function PlanCta() {
  return (
    <Card className="flex flex-col items-start justify-between gap-4 bg-powder/60 p-5 sm:flex-row sm:items-center sm:p-6">
      <div>
        <h2 className="font-serif text-2xl font-semibold text-plum">Düğününüzü ücretsiz planlayın</h2>
        <p className="mt-1 text-sm text-ink/75">Bütçe, davetli listesi, görevler ve teklifler eşinizle ortak bir hesapta. Çiftler için ücretsizdir.</p>
      </div>
      <Link href="/kayit/cift" className="brand-gradient inline-flex h-11 shrink-0 items-center rounded-full px-6 text-sm font-semibold text-white">Ücretsiz hesap oluştur</Link>
    </Card>
  );
}

export function LinkCloud({ title, items }: { title: string; items: { label: string; href: string; note?: string }[] }) {
  if (!items.length) return null;
  return (
    <section>
      <h2 className="mb-3 font-serif text-2xl font-semibold text-plum">{title}</h2>
      <ul className="flex flex-wrap gap-2">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm text-ink ring-1 ring-line hover:text-brand">
              {i.label}
              {i.note && <span className="text-xs text-muted">{i.note}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

type TreeNode = { id: string; slug: string; name: string; icon: string | null; children: { id: string; slug: string; name: string }[] };

/** Bölgedeki kategoriler ve gerçek işletme sayıları. */
export function CategorySummary({ tree, counts, base }: { tree: TreeNode[]; counts: Map<string, number>; base: string }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tree.map((p) => {
        const n = counts.get(p.id) ?? 0;
        return (
          <Card key={p.id} className="p-5">
            <Link href={`${base}/${p.slug}`} className="flex items-center gap-3 font-semibold hover:text-brand">
              <Icon name={p.icon ?? "Tag"} className="size-5 text-brand" />
              <span className="flex-1">{p.name}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${n > 0 ? "bg-green-50 text-success" : "bg-stone-100 text-stone-500"}`}>{n > 0 ? `${n} işletme` : "Yakında"}</span>
            </Link>
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
              {p.children.map((c) => <li key={c.id}><Link href={`${base}/${c.slug}`} className="hover:text-brand">{c.name}</Link></li>)}
            </ul>
          </Card>
        );
      })}
    </div>
  );
}
