import { AccountSections } from "@/components/account/account-sections";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "Hesap Ayarları" };

export default async function AdminSettings() {
  const { viewer } = await requireAdmin();
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Hesap Ayarları</h1>
        <p className="text-sm text-muted">{viewer.firstName} {viewer.lastName} · {viewer.email}</p>
      </div>
      <AccountSections viewer={viewer} />
    </div>
  );
}
