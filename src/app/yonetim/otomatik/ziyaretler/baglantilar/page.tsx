import Link from "next/link";
import { AutoHeader } from "@/components/otomatik/tabs";
import { CopyButton } from "@/components/social/copy-button";
import { Badge } from "@/components/ui/badge";
import { buttonClass } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/dates";
import { env } from "@/lib/env";
import { formatTRY } from "@/lib/money";
import { LINK_CHANNELS, shortUrl, sourceLabel, taggedUrl } from "@/lib/traffic";
import { createTrackingLink, saveLinkSpend, toggleLinkArchive } from "@/server/actions/otomatik";
import { requireAdmin } from "@/server/authz";
import { linksWithResults } from "@/server/otomatik/traffic";

export const metadata = { title: "Reklam ve Bağlantılar | Otomatik Yönetici" };
export const dynamic = "force-dynamic";

const nf = (v: number) => v.toLocaleString("tr-TR");

export default async function LinksPage({ searchParams }: { searchParams: Promise<{ durum?: string }> }) {
  await requireAdmin("admin.auto.view");
  const archived = (await searchParams).durum === "arsiv";
  const links = await linksWithResults({ archived });

  return (
    <div className="mx-auto max-w-[1400px] space-y-6">
      <AutoHeader active="/ziyaretler/baglantilar" title="Reklam ve Bağlantılar" text="Her reklam ve profil için ayrı bağlantı kullanın, hangisinin üye getirdiği görünsün." />
      <div className="grid items-start gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
        <Card className="p-5">
          <h2 className="text-[17px] font-semibold">Yeni takip bağlantısı</h2>
          <ActionForm action={createTrackingLink} resetOnSuccess className="mt-4 space-y-4">
            <Field label="Ad" name="ad"><Input name="ad" required maxLength={100} placeholder="Örn. Ocak salon reklamı" /></Field>
            <Field label="Nerede kullanılacak?" name="kanal">
              <Select name="kanal" defaultValue="instagram">{LINK_CHANNELS.map((c) => <option key={c} value={c}>{sourceLabel(c)}</option>)}</Select>
            </Field>
            <Field label="Türü" name="tur">
              <Select name="tur" defaultValue="reklam"><option value="reklam">Paralı reklam</option><option value="sosyal">Ücretsiz paylaşım ya da profil</option></Select>
            </Field>
            <Field label="Açılacak sayfa" name="hedef" hint="(boşsa ana sayfa)"><Input name="hedef" maxLength={300} placeholder="/isletmeler-icin" /></Field>
            <FormAlert />
            <SubmitButton className="w-full" pendingText="Oluşturuluyor…">Bağlantı oluştur</SubmitButton>
          </ActionForm>
          <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">DüğünOS reklam vermez ve reklam bütçenizi değiştirmez. Reklam hesabınızda gördüğünüz harcamayı buraya yazarsanız bir üyenin kaça geldiği hesaplanır.</p>
        </Card>

        <div className="space-y-3">
          <div className="flex gap-2">
            {[["", "Kullanımda"], ["arsiv", "Arşiv"]].map(([k, l]) => (
              <Link key={k} href={k ? `?durum=${k}` : "?"} className={cn("rounded-full px-3.5 py-1.5 text-sm font-medium", (k === "arsiv") === archived ? "bg-plum text-white" : "border border-line bg-white hover:border-brand")}>{l}</Link>
            ))}
          </div>
          {links.length === 0 && <Card><EmptyState icon="Megaphone" title={archived ? "Arşiv boş" : "Henüz takip bağlantısı yok"} text={archived ? undefined : "İlk bağlantınızı yandaki formdan oluşturun."} /></Card>}
          {links.map((l) => (
            <Card key={l.id} className="p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-semibold">{l.name}</h3>
                  <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted">
                    <Badge tone={l.medium === "reklam" ? "warning" : "neutral"}>{sourceLabel(l.channel)}{l.medium === "reklam" ? " reklamı" : ""}</Badge>
                    {l.target === "/" ? "Ana sayfa" : l.target} · {formatDate(l.createdAt, { day: "numeric", month: "short", year: "numeric" })}
                  </p>
                </div>
                <dl className="flex gap-5 text-right text-sm">
                  {[["Ziyaret", l.visits], ["Çift", l.couples], ["Firma", l.businesses]].map(([k, v]) => (
                    <div key={k}><dt className="text-xs text-muted">{k}</dt><dd className="font-bold tabular-nums">{nf(v as number)}</dd></div>
                  ))}
                  {l.medium === "reklam" && <div><dt className="text-xs text-muted">Üye başına</dt><dd className="font-bold tabular-nums">{formatTRY(l.costPerMember)}</dd></div>}
                </dl>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <code className="min-w-0 rounded-lg bg-ivory px-3 py-1.5 text-sm break-all">{shortUrl(env.APP_URL, l.code).replace(/^https?:\/\//, "")}</code>
                <CopyButton text={shortUrl(env.APP_URL, l.code)} label="Kısa bağlantıyı kopyala" />
                {l.medium === "reklam" && <CopyButton text={taggedUrl(env.APP_URL, l.target, l.code)} label="Reklam paneli için kopyala" />}
                <form action={toggleLinkArchive}><input type="hidden" name="id" value={l.id} /><button name="op" value={archived ? "geri-al" : "arsivle"} className={buttonClass("ghost", "sm")}>{archived ? "Arşivden çıkar" : "Arşivle"}</button></form>
              </div>
              {l.medium === "reklam" && !archived && (
                <ActionForm action={saveLinkSpend} className="mt-4 space-y-2 border-t border-line pt-4">
                  <input type="hidden" name="id" value={l.id} />
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <label htmlFor={`harcama-${l.id}`} className="font-medium">Bugüne kadarki harcama (TL)</label>
                    <div className="w-32"><Input name="harcama" id={`harcama-${l.id}`} inputMode="decimal" defaultValue={l.spent ? (l.spent / 100).toLocaleString("tr-TR") : ""} placeholder="0" /></div>
                    <SubmitButton size="sm" variant="soft">Kaydet</SubmitButton>
                    {l.spentAt && <span className="text-xs text-muted">Son güncelleme {formatDate(l.spentAt, { day: "numeric", month: "short" })}</span>}
                  </div>
                  <FormAlert />
                </ActionForm>
              )}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
