import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { DirectoryCards, DirectoryNote } from "@/components/public/directory";
import { QuoteRequestForm } from "@/components/quotes/request-form";
import { Breadcrumbs } from "@/components/public/listing";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ActionForm, FieldError, FormAlert, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { withCategoryPhoto } from "@/lib/category-photos";
import { formatDirectoryPhone, googleMapsSearch, isDirectorySlug } from "@/lib/directory";
import { responsiveImg } from "@/lib/responsive-image";
import { getCoupleContext, getViewer, hasCoupleScope } from "@/server/authz";
import { coupleHasWaiting, waitingRequestCount } from "@/server/directory-requests";
import { requestDirectoryRemoval } from "@/server/actions/directory";
import { getDirectoryFirm, listDirectory } from "@/server/queries/directory";
import { getCategoryTree, getCities } from "@/server/queries/public";

type P = { params: Promise<{ slug: string }> };
const load = async (p: P["params"]) => {
  const { slug } = await p;
  return isDirectorySlug(slug) ? getDirectoryFirm(slug) : null;
};

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const f = await load(params);
  if (!f) return { title: "Firma bulunamadı", robots: { index: false } };
  return {
    title: `${f.name} – ${f.category}, ${f.district}/${f.city}`,
    description: `${f.name}: ${f.district}, ${f.city} bölgesinde ${f.category.toLocaleLowerCase("tr")}. ${[f.address && "Adres", f.phone && "telefon", f.website && "web sitesi", "konum"].filter(Boolean).join(", ")} bilgileri.`,
    alternates: { canonical: `/firma-kaydi/${f.slug}` },
    // Tek kayıtlık sayfa kısa bilgi taşır; arama motoruna ancak firma üye olup profilini doldurunca açılır (/firma/…)
    robots: { index: false, follow: true },
  };
}

function Row({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 py-3">
      <Icon name={icon} className="mt-0.5 size-5 shrink-0 text-brand" />
      <div className="min-w-0"><dt className="text-xs text-muted">{label}</dt><dd className="font-medium break-words text-ink">{children}</dd></div>
    </div>
  );
}

export default async function DirectoryFirmPage({ params }: P) {
  const f = await load(params);
  if (!f) notFound();
  const [near, tree] = await Promise.all([listDirectory({ categoryIds: [f.categoryId], cityId: f.cityId, districtId: f.districtId, limit: 7 }), getCategoryTree()]);
  const parent = tree.find((t) => t.id === f.parentId);
  const image = f.image ?? (parent && withCategoryPhoto(parent).imageUrl);
  const viewer = await getViewer();
  const cc = viewer?.accountType === "couple" ? await getCoupleContext() : null;
  const canRequest = cc && hasCoupleScope(cc, "offers") && (cc.role === "partner" || cc.canEdit);
  const [waiting, project, cities, asked] = await Promise.all([
    waitingRequestCount(f.id),
    cc?.projectId ? db.select().from(s.weddingProjects).where(eq(s.weddingProjects.id, cc.projectId)).then((r) => r[0]) : undefined,
    canRequest ? getCities() : [],
    canRequest ? coupleHasWaiting(cc.coupleId, f.id) : false,
  ]);
  const category = (parent ? parent.children : tree).find((c) => c.id === f.categoryId);
  const back = `/firma-kaydi/${f.slug}%23teklif-al`;
  const others = near.filter((x) => x.slug !== f.slug).slice(0, 6);
  return (
    <div className="mx-auto max-w-[1100px] space-y-8 px-4 py-8 sm:px-6 lg:px-10">
      <Breadcrumbs items={[{ label: "Ana Sayfa", href: "/" }, { label: f.city, href: `/${f.citySlug}` }, { label: f.district, href: `/${f.citySlug}/${f.districtSlug}` }, { label: f.category, href: `/${f.citySlug}/${f.districtSlug}/${f.categorySlug}` }, { label: f.name }]} />
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Card className="overflow-hidden">
          {image && (
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img {...responsiveImg(image, "(min-width: 1024px) 700px, 100vw")} alt="" className="h-44 w-full object-cover sm:h-56" />
              <span className="absolute right-3 bottom-3 rounded-full bg-plum/85 px-3 py-1 text-xs text-white">Temsilî görsel, firmaya ait değil</span>
            </div>
          )}
          <div className="p-5 sm:p-6">
            <Badge tone="neutral">Henüz DüğünOS üyesi değil</Badge>
            <h1 className="mt-3 font-display text-3xl font-semibold break-words text-plum">{f.name}</h1>
            <p className="mt-1 text-muted">{f.category} · {f.district}, {f.city}</p>
            <dl className="mt-4 divide-y divide-line">
              {f.address && <Row icon="MapPin" label="Adres">{f.address}, {f.district}/{f.city}</Row>}
              {f.phone && <Row icon="Phone" label="Telefon"><a href={`tel:${f.phone}`} className="hover:text-brand">{formatDirectoryPhone(f.phone)}</a></Row>}
              {f.email && <Row icon="Mail" label="E-posta"><a href={`mailto:${f.email}`} className="hover:text-brand">{f.email}</a></Row>}
              {f.website && <Row icon="Globe" label="Web sitesi"><a href={f.website} target="_blank" rel="nofollow noopener noreferrer" className="hover:text-brand">{f.website.replace(/^https?:\/\/(www\.)?/, "")}</a></Row>}
            </dl>
            <ButtonLink href={googleMapsSearch(f)} target="_blank" rel="nofollow noopener noreferrer" variant="outline" className="mt-4"><Icon name="Star" className="size-4" /> Google&apos;da konumu ve yorumları gör</ButtonLink>
            <div className="mt-5"><DirectoryNote /></div>
          </div>
        </Card>
        <div className="space-y-4">
          <Card id="teklif-al" className="scroll-mt-28 border-t-4 border-t-brand p-5 text-sm">
            <h2 className="font-display text-xl font-semibold text-plum">Bu firmadan teklif istiyorum</h2>
            {asked ? (
              <div className="mt-2 space-y-3">
                <p className="text-muted">Bu firmadan teklif istediniz. Durumunu ve firmaya gönderebileceğiniz hazır mesajı talebinizde bulursunuz.</p>
                <ButtonLink href="/panel/teklifler" size="sm">Talebimi gör</ButtonLink>
              </div>
            ) : canRequest && category ? (
              <div className="mt-3">
                <QuoteRequestForm tree={[]} cities={cities} directory={{ slug: f.slug, name: f.name }} fixedCategory={category} defaults={{ cityId: f.cityId, districtId: f.districtId, eventDate: project?.weddingDate, guestCount: project?.guestCount }} />
              </div>
            ) : viewer?.accountType === "couple" && !cc ? (
              <div className="mt-2 space-y-3">
                <p className="text-muted">Teklif istemeden önce kısa planınızı oluşturun; eşinizin adını yazmanız yeterli. Sonra buraya dönersiniz.</p>
                <ButtonLink href={`/panel/baslangic?next=${back}`} size="sm">Planımı oluştur</ButtonLink>
              </div>
            ) : viewer ? (
              <p className="mt-2 text-muted">Teklif talebini çift hesabıyla oluşturabilirsiniz.</p>
            ) : (
              <div className="mt-2 space-y-3">
                <p className="text-muted">Tarihinizi ve ihtiyacınızı yazın. Firma henüz üye değil: hesabını açıp onaylandığında talebiniz ona iletilir. İsterseniz aynı talep bölgenizdeki üye firmalara da gider.</p>
                <div className="flex flex-wrap gap-2">
                  <ButtonLink href={`/kayit/cift?next=${back}`} size="sm">Ücretsiz kayıt ol</ButtonLink>
                  <ButtonLink href={`/giris?next=${back}`} size="sm" variant="outline">Giriş yap</ButtonLink>
                </div>
              </div>
            )}
          </Card>
          <Card className="bg-powder-50 p-5">
            <h2 className="font-display text-xl font-semibold text-plum">Bu firma sizin mi?</h2>
            {waiting > 0 && <p className="mt-2 rounded-xl bg-white p-3 text-sm font-semibold text-brand">{waiting === 1 ? "Bir çift sizden teklif bekliyor." : `${waiting} çift sizden teklif bekliyor.`} Hesabınız onaylanınca panelinizde açılır.</p>}
            <p className="mt-2 text-sm text-ink">Ücretsiz hesabınızı açın. Çiftler size teklif isteyebilsin, kendi fotoğraflarınız ve fiyatlarınız görünsün. Talepleri görmek ve teklif vermek için hesap gerekir.</p>
            <ButtonLink href={`/kayit/isletme?kayit=${f.slug}`} className="mt-4 w-full">Firmamı ücretsiz aç</ButtonLink>
            <details className="mt-4 text-sm">
              <summary className="cursor-pointer text-muted hover:text-brand">Kaydımın kaldırılmasını istiyorum</summary>
              <ActionForm action={requestDirectoryRemoval} className="mt-3 space-y-3">
                <FormAlert />
                <input type="hidden" name="slug" value={f.slug} />
                <label className="flex items-start gap-2"><input type="checkbox" name="yetki" required className="mt-0.5 size-4 accent-brand" /> Bu firma adına işlem yapmaya yetkiliyim.</label>
                <FieldError name="yetki" />
                <SubmitButton variant="outline" size="sm" pendingText="Kaldırılıyor…">Kaydı kaldır</SubmitButton>
                <p className="text-xs text-muted">Kayıt hemen yayından kalkar. Yanlış bilgiyi düzeltmek için info@dugunos.com adresine yazabilirsiniz.</p>
              </ActionForm>
            </details>
          </Card>
          <Card className="p-5">
            <h2 className="font-semibold text-plum">Çift misiniz?</h2>
            <p className="mt-2 text-sm text-muted">Firmayla zaten anlaştıysanız onu davet edin, planınızı birlikte yürütün.</p>
            <div className="mt-3 flex flex-col items-start gap-2 text-sm font-semibold">
              <Link href={`/panel/firma-davet?kayit=${f.slug}`} className="text-brand hover:underline">Bu firmayı davet et</Link>
              <Link href={`/ara?kategori=${f.categorySlug}&il=${f.citySlug}`} className="text-brand hover:underline">{f.city} için üye firmalara bak</Link>
            </div>
          </Card>
        </div>
      </div>
      {others.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-plum">{f.district} bölgesinden diğer firmalar</h2>
          <DirectoryCards items={others} />
          <Link href={`/${f.citySlug}/${f.districtSlug}/${f.categorySlug}`} className="inline-block text-sm font-semibold text-brand hover:underline">Tümünü gör</Link>
        </section>
      )}
    </div>
  );
}
