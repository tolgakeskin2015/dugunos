import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, CopyableResult, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { ProfileCard } from "@/components/account/profile-card";
import { AccountSections } from "@/components/account/account-sections";
import { formatDate } from "@/lib/dates";
import { COUPLE_SCOPES } from "@/lib/permissions";
import { createInvitation, revokeInvitation, updateMemberAccess } from "@/server/actions/couple";
import { requireCouple } from "@/server/authz";
import { getBudgetData, getMembersAndInvites, getProject } from "@/server/queries/couple";

export const metadata = { title: "Ayarlar" };
const ROLE = { partner: "Eş", family: "Aile üyesi", planner: "Planlamacı" } as const;

export default async function CoupleSettings() {
  const base = await requireCouple();
  const ctx = { ...base, projectId: base.projectId! };
  const isPartner = ctx.role === "partner";
  const [{ members, invites }, { project, cityName, districtName }, budget] = await Promise.all([getMembersAndInvites(ctx), getProject(ctx), isPartner ? getBudgetData(ctx) : Promise.resolve(null)]);
  const partners = members.filter((m) => m.role === "partner");
  const scopeOptions = [...Object.entries(COUPLE_SCOPES), ...(budget?.items ?? []).map((i) => [`budget:${i.id}`, `Bütçe: yalnızca ${i.name}`] as const)];

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Ayarlar</h1>

      <Card id="plan">
        <CardHeader title="Düğün planı" icon="CalendarHeart" />
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-5 text-sm">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-1">
            <dt className="text-muted">Tarih</dt><dd>{formatDate(project.weddingDate)}</dd>
            <dt className="text-muted">Yer</dt><dd>{[districtName, cityName].filter(Boolean).join(", ") || "—"}</dd>
            <dt className="text-muted">Misafir</dt><dd>{project.guestCount ?? "—"}</dd>
            <dt className="text-muted">Konsept</dt><dd>{project.concept ?? "—"}</dd>
          </dl>
          {isPartner && <ButtonLink href="/panel/baslangic" variant="outline" size="sm">İhtiyaç analizini güncelle</ButtonLink>}
        </div>
      </Card>

      <Card id="davet">
        <CardHeader title="Eş ve aile üyeleri" icon="Users" />
        <div className="px-5 pb-5">
          <p className="text-sm text-muted">Her kişi kendi hesabıyla giriş yapar; şifre paylaşılmaz. Kişisel notlar, kişisel favoriler ve “kişisel” olarak işaretlenen harcamalar diğer üyelere gösterilmez.</p>
          <ul className="mt-4 divide-y divide-line rounded-2xl border border-line">
            {members.map((m) => (
              <li key={m.id} className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <span className="font-semibold">{m.firstName} {m.lastName}</span>{" "}
                    {m.userId === ctx.viewer.id && <span className="text-muted">(siz)</span>}
                    <span className="block text-xs text-muted">{m.email}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <Badge tone={m.role === "partner" ? "brand" : "neutral"}>{ROLE[m.role]}{m.relationLabel ? ` · ${m.relationLabel}` : ""}</Badge>
                  </span>
                </div>
                {isPartner && m.role !== "partner" && (
                  <details className="mt-2">
                    <summary className="cursor-pointer text-sm font-semibold text-brand">Yetkileri düzenle</summary>
                    <ActionForm action={updateMemberAccess} className="mt-2 space-y-2">
                      <input type="hidden" name="memberId" value={m.id} />
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {scopeOptions.map(([k, label]) => (
                          <label key={k} className="flex items-center gap-2 text-sm"><input type="checkbox" name="scopes" value={k} defaultChecked={m.scopes.includes(k)} className="size-4 accent-brand" /> {label}</label>
                        ))}
                      </div>
                      <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="canEdit" defaultChecked={m.canEdit} className="size-4 accent-brand" /> Açılan bölümlerde düzenleme yapabilsin</label>
                      <FormAlert />
                      <div className="flex gap-2">
                        <SubmitButton size="sm">Kaydet</SubmitButton>
                        <button name="remove" value="1" className="h-8 rounded-full px-3 text-[13px] font-medium text-red-700 hover:bg-red-50">Üyeyi çıkar</button>
                      </div>
                    </ActionForm>
                  </details>
                )}
              </li>
            ))}
          </ul>

          {invites.length > 0 && (
            <>
              <p className="mt-5 text-sm font-semibold">Bekleyen davetler</p>
              <ul className="mt-2 space-y-2">
                {invites.map((i) => (
                  <li key={i.id} className="flex items-center justify-between rounded-xl bg-ivory px-4 py-2.5 text-sm">
                    <span>{i.email} · {ROLE[i.role]} · {formatDate(i.expiresAt)} tarihine kadar geçerli</span>
                    {isPartner && (
                      <form action={revokeInvitation}><input type="hidden" name="id" value={i.id} /><button className="font-medium text-red-700 hover:underline">İptal et</button></form>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}

          {isPartner && (
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {partners.length < 2 && (
                <ActionForm action={createInvitation} className="space-y-3 rounded-2xl border border-brand/30 bg-brand-50/40 p-4">
                  <p className="flex items-center gap-2 font-semibold"><Icon name="Heart" className="size-5 text-brand" /> Eşinizi davet edin</p>
                  <input type="hidden" name="role" value="partner" />
                  <Field label="Eşinizin e-postası" name="email"><Input name="email" type="email" required /></Field>
                  <Field label="Rol" name="relationLabel">
                    <Select name="relationLabel" defaultValue="damat"><option value="gelin">Gelin</option><option value="damat">Damat</option><option value="">Belirtme</option></Select>
                  </Field>
                  <FormAlert />
                  <CopyableResult field="link" label="Davet bağlantısı (7 gün geçerli)" />
                  <SubmitButton>Davet Gönder</SubmitButton>
                </ActionForm>
              )}
              <ActionForm action={createInvitation} className="space-y-3 rounded-2xl border border-line p-4">
                <p className="flex items-center gap-2 font-semibold"><Icon name="UsersRound" className="size-5 text-brand" /> Aile üyesi davet edin</p>
                <input type="hidden" name="role" value="family" />
                <Field label="E-posta" name="email"><Input name="email" type="email" required /></Field>
                <Field label="Yakınlık" name="relationLabel"><Input name="relationLabel" placeholder="Örn. Gelinin annesi" /></Field>
                <fieldset>
                  <legend className="mb-1.5 text-sm font-medium">Görebileceği bölümler</legend>
                  <div className="grid max-h-48 gap-1.5 overflow-y-auto">
                    {scopeOptions.map(([k, label]) => (
                      <label key={k} className="flex items-center gap-2 text-sm"><input type="checkbox" name="scopes" value={k} className="size-4 accent-brand" /> {label}</label>
                    ))}
                  </div>
                </fieldset>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="canEdit" className="size-4 accent-brand" /> Bu bölümlerde düzenleme yapabilsin</label>
                <FormAlert />
                <CopyableResult field="link" label="Davet bağlantısı (7 gün geçerli)" />
                <SubmitButton variant="outline">Davet Gönder</SubmitButton>
              </ActionForm>
            </div>
          )}
        </div>
      </Card>

      <ProfileCard viewer={ctx.viewer} />
      <AccountSections viewer={ctx.viewer} />
    </div>
  );
}
