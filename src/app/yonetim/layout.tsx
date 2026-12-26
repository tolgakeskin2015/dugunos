import { AppTabs } from "@/components/native/app-tabs";
import { PushPrompt } from "@/components/native/push-prompt";
import { notFound } from "next/navigation";
import { count, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { businesses, realWeddings, reservations, reviewReports, reviews, roles, socialPosts, supportTickets, userRoles } from "@/db/schema";
import { PanelShell, initials } from "@/components/panel/shell";
import { ADMIN_NAV } from "@/components/panel/nav-config";
import { ADMIN_ROLES } from "@/lib/permissions";
import { getAdminPermissions, requireViewer } from "@/server/authz";
import { isProd } from "@/lib/env";
import { TwoFactorSettings } from "@/components/account/security-settings";
import { Card } from "@/components/ui/card";
import { unreadCount } from "@/server/queries/couple";
import { accountingBadge } from "@/server/queries/accounting";
import { unreadMailCount } from "@/server/queries/mailbox";
import { waitingChatCount } from "@/server/support/chat";

export const metadata = { title: "Yönetim Paneli", robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireViewer("/yonetim");
  // Yönetim paneli varlığı yönetici olmayanlara ifşa edilmez
  if (viewer.accountType !== "admin") notFound();
  const perms = await getAdminPermissions(viewer.id);
  const [[pending], unread, myRoles, [rq], [disp], [social], mail, support, accounting, tickets, weddings] = await Promise.all([
    db.select({ n: count() }).from(businesses).where(eq(businesses.status, "pending")),
    unreadCount(viewer.id),
    db.select({ key: roles.key }).from(userRoles).innerJoin(roles, eq(roles.id, userRoles.roleId)).where(eq(userRoles.userId, viewer.id)),
    db.select({ n: sql<number>`(select count(*) from ${reviews} where ${reviews.status} = 'pending') + (select count(*) from ${reviewReports} where ${reviewReports.status} = 'open')` }).from(sql`(select 1) x`),
    db.select({ n: count() }).from(reservations).where(eq(reservations.status, "disputed")),
    db.select({ n: count() }).from(socialPosts).where(eq(socialPosts.status, "draft")),
    unreadMailCount(),
    waitingChatCount(),
    perms.has("admin.accounting.manage") ? accountingBadge() : 0,
    db.$count(supportTickets, inArray(supportTickets.status, ["open", "in_progress"])),
    db.$count(realWeddings, eq(realWeddings.status, "submitted")),
  ]);
  const roleName = myRoles.map((r) => ADMIN_ROLES[r.key]?.name).filter(Boolean).join(", ") || "Yönetici";
  return (
    <PanelShell
      root="/yonetim"
      subtitle="Merkezi Yönetim Paneli"
      nav={ADMIN_NAV.filter((n) => perms.has(n.perm))}
      topNav={[
        { href: "/yonetim", label: "Kontrol Merkezi", icon: "LayoutDashboard" },
        { href: "/", label: "Siteyi Gör", icon: "Globe" },
      ]}
      badges={{ pending: pending.n, reviews: Number(rq?.n ?? 0), disputes: disp.n, social: social.n, mail, support, accounting, tickets, weddings }}
      unread={unread}
      user={{ name: `${viewer.firstName} ${viewer.lastName}`, role: roleName, initials: initials(`${viewer.firstName} ${viewer.lastName}`) }}
      identity={
        <div className="rounded-2xl bg-white/10 p-3 text-sm ring-1 ring-white/15">
          <p className="font-semibold">DüğünOS Merkez</p>
          <p className="text-white/80">{roleName}{viewer.totpEnabled ? " · 2FA açık" : " · 2FA kapalı"}</p>
        </div>
      }
    >
      <PushPrompt text="Yeni firma başvurusu, destek talebi ve yönetim uyarıları telefonunuza gelsin." />
      {isProd && !viewer.totpEnabled ? (
        <Card className="mx-auto max-w-2xl p-6">
          <h1 className="font-display text-2xl font-semibold text-plum">İki adımlı doğrulama zorunlu</h1>
          <p className="mb-4 mt-1 text-sm text-muted">Yönetim paneline erişmeden önce hesabınız için iki adımlı doğrulamayı açın.</p>
          <TwoFactorSettings enabled={false} />
        </Card>
      ) : (
        children
      )}
      <AppTabs />
    </PanelShell>
  );
}
