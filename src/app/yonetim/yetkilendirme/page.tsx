import { eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Card, CardHeader } from "@/components/ui/card";
import { ActionForm, CopyableResult, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { ADMIN_PERMISSIONS, ADMIN_ROLES } from "@/lib/permissions";
import { isProd } from "@/lib/env";
import { formatDate } from "@/lib/dates";
import { inviteAdmin, resendAdminInvite, setAdminRole, setUserSuspended } from "@/server/actions/admin";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "Yetkilendirme" };

export default async function AuthzAdmin() {
  const { viewer } = await requireAdmin("admin.users.manage");
  const admins = await db
    .select({ id: s.users.id, email: s.users.email, status: s.users.status, totp: s.users.totpEnabled, lastLoginAt: s.users.lastLoginAt, firstName: s.userProfiles.firstName, lastName: s.userProfiles.lastName })
    .from(s.users)
    .innerJoin(s.userProfiles, eq(s.userProfiles.userId, s.users.id))
    .where(eq(s.users.accountType, "admin"));
  const assigned = admins.length
    ? await db.select({ userId: s.userRoles.userId, key: s.roles.key }).from(s.userRoles).innerJoin(s.roles, eq(s.roles.id, s.userRoles.roleId)).where(inArray(s.userRoles.userId, admins.map((a) => a.id)))
    : [];
  const roleOf = (id: string) => assigned.find((a) => a.userId === id)?.key ?? "";
  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Yetkilendirme</h1>
      <Card>
        <CardHeader title="Yöneticiler" icon="KeyRound" />
        <div className="overflow-x-auto px-5 pb-5">
          <table className="card-table w-full min-w-[860px] text-sm">
            <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Kişi</th><th className="font-medium">Son giriş</th><th className="font-medium">2FA</th><th className="font-medium">Rol</th><th className="font-medium">Durum</th></tr></thead>
            <tbody>
              {admins.map((a) => (
                <tr key={a.id} className="border-b border-line/60">
                  <td className="py-2.5"><span className="font-medium">{a.firstName} {a.lastName}</span><span className="block text-xs text-muted">{a.email}</span></td>
                  <td data-label="Son giriş" className="text-xs text-muted">
                    {a.lastLoginAt ? formatDate(a.lastLoginAt) : a.status === "active" && a.id !== viewer.id ? (
                      <ActionForm action={resendAdminInvite} className="space-y-1"><input type="hidden" name="userId" value={a.id} /><SubmitButton size="sm" variant="soft" pendingText="Gönderiliyor…">Daveti yeniden gönder</SubmitButton><FormAlert /></ActionForm>
                    ) : "Giriş yapmadı"}
                  </td>
                  <td data-label="2FA"><Badge tone={a.totp ? "success" : "warning"}>{a.totp ? "Açık" : "Kapalı"}</Badge></td>
                  <td data-label="Rol">
                    {a.id === viewer.id ? ADMIN_ROLES[roleOf(a.id)]?.name ?? "—" : (
                      <form action={setAdminRole} className="flex gap-2">
                        <input type="hidden" name="userId" value={a.id} />
                        <select name="role" defaultValue={roleOf(a.id)} className="h-8 rounded-full border border-line px-3 text-xs">{Object.entries(ADMIN_ROLES).map(([k, r]) => <option key={k} value={k}>{r.name}</option>)}</select>
                        <ConfirmButton question="Yetkileri değişsin mi?" className="rounded-full bg-powder-50 px-3 text-xs font-semibold text-brand">Değiştir</ConfirmButton>
                      </form>
                    )}
                  </td>
                  <td data-label="Durum">
                    {a.id === viewer.id ? <span className="text-xs text-muted">Siz</span> : (
                      <form action={setUserSuspended}>
                        <input type="hidden" name="userId" value={a.id} />
                        <input type="hidden" name="suspend" value={a.status === "active" ? "true" : "false"} />
                        <ConfirmButton question={a.status === "active" ? "Panele giremesin mi?" : "Yeniden girebilsin mi?"} className={`rounded-full px-3 py-1 text-xs font-semibold ${a.status === "active" ? "bg-red-50 text-red-700" : "bg-green-50 text-success"}`}>{a.status === "active" ? "Askıya al" : "Etkinleştir"}</ConfirmButton>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Card>
        <CardHeader title="Yönetici davet et" icon="UserPlus" />
        <ActionForm action={inviteAdmin} resetOnSuccess className="grid gap-3 px-5 pb-5 sm:grid-cols-4 sm:items-end">
          <Field label="Ad" name="firstName"><Input name="firstName" required /></Field>
          <Field label="Soyad" name="lastName"><Input name="lastName" required /></Field>
          <Field label="E-posta" name="email"><Input name="email" type="email" required /></Field>
          <Field label="Rol" name="role"><Select name="role">{Object.entries(ADMIN_ROLES).map(([k, r]) => <option key={k} value={k}>{r.name}</option>)}</Select></Field>
          <div className="sm:col-span-4"><FormAlert /></div>
          {!isProd && <div className="sm:col-span-4"><CopyableResult field="link" label="Davet bağlantısı (yalnızca geliştirme ortamında gösterilir)" /></div>}
          <SubmitButton className="sm:justify-self-start">Davet gönder</SubmitButton>
        </ActionForm>
      </Card>
      <Card>
        <CardHeader title="Roller ve izinler" icon="ShieldCheck" />
        <div className="overflow-x-auto px-5 pb-5">
          <table className="w-full min-w-[720px] text-sm">
            <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">İzin</th>{Object.values(ADMIN_ROLES).map((r) => <th key={r.name} className="text-center font-medium">{r.name}</th>)}</tr></thead>
            <tbody>
              {Object.entries(ADMIN_PERMISSIONS).map(([k, label]) => (
                <tr key={k} className="border-b border-line/60">
                  <td className="py-2">{label}</td>
                  {Object.values(ADMIN_ROLES).map((r) => <td key={r.name} className="text-center">{r.permissions === "all" || r.permissions.includes(k as never) ? "✓" : "—"}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
