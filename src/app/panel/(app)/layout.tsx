import { redirect } from "next/navigation";
import Link from "next/link";
import { AppTabs } from "@/components/native/app-tabs";
import { PushPrompt } from "@/components/native/push-prompt";
import { SupportWidget } from "@/components/support/widget";
import { PanelShell, initials } from "@/components/panel/shell";
import { COUPLE_NAV, COUPLE_TOPNAV } from "@/components/panel/nav-config";
import { Icon } from "@/components/ui/icon";
import { getCoupleContext, hasCoupleScope, requireViewer } from "@/server/authz";
import { getDashboardExtras, unreadCount } from "@/server/queries/couple";
import { panelHref } from "@/lib/nav";
import { unreadMessageCount } from "@/server/queries/quotes";
import { EmailVerifyBanner } from "@/components/panel/email-verify-banner";


export default async function CoupleLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireViewer("/panel");
  if (viewer.accountType !== "couple") redirect(panelHref(viewer));
  const ctx = await getCoupleContext();
  if (!ctx || !ctx.projectId) redirect("/panel/baslangic");
  const [unread, extras, msgs] = await Promise.all([unreadCount(viewer.id), getDashboardExtras({ ...ctx, projectId: ctx.projectId }), unreadMessageCount({ coupleId: ctx.coupleId, userId: viewer.id })]);
  const nav = COUPLE_NAV.filter((n) => !n.scope || hasCoupleScope(ctx, n.scope as never) || (n.scope === "budget" && ctx.scopes.some((sc) => sc.startsWith("budget:"))));
  const roleLabel = ctx.role === "partner" ? "Düğün Planımız" : ctx.role === "family" ? "Aile üyesi (sınırlı erişim)" : "Planlamacı";
  return (
    <PanelShell
      root="/panel"
      subtitle="Evlilik Dijital Planlama Sistemi"
      nav={nav}
      topNav={COUPLE_TOPNAV}
      badges={{ offers: extras.newOffers, messages: msgs }}
      unread={unread}
      user={{ name: ctx.coupleName, role: `${viewer.firstName} ${viewer.lastName}`, initials: initials(ctx.coupleName) }}
      identity={
        <div className="flex items-center gap-3 rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-white/90 font-display text-lg font-bold text-brand ring-2 ring-white/60">{initials(ctx.coupleName)}</span>
          <span className="min-w-0">
            <span className="block truncate text-lg font-semibold">{ctx.coupleName}</span>
            <span className="flex items-center gap-1.5 text-sm text-white/85">
              <Icon name="Heart" className="size-4" /> {roleLabel}
            </span>
          </span>
        </div>
      }
      sidebarFooter={
        ctx.role === "partner" && extras.partnerCount < 2 ? (
          <div className="rounded-2xl bg-white/12 p-4 ring-1 ring-white/20">
            <p className="flex items-center gap-2 font-semibold">
              <Icon name="UserPlus" className="size-5 text-amber-300" /> Eşinizi davet edin
            </p>
            <p className="mt-1 text-sm text-white/85">Her biriniz kendi hesabıyla, aynı plan üzerinde çalışsın.</p>
            <Link href="/panel/ayarlar#davet" className="mt-3 flex h-10 items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-brand">
              Davet Gönder <Icon name="ArrowRight" className="size-4" />
            </Link>
          </div>
        ) : (
          <Link href="/akademi" className="flex items-center gap-3 rounded-2xl bg-white/12 p-4 ring-1 ring-white/20">
            <Icon name="GraduationCap" className="size-7" />
            <span>
              <span className="block font-semibold">DüğünOS Akademi</span>
              <span className="block text-xs text-white/85">Rehberler ve planlama ipuçları</span>
            </span>
          </Link>
        )
      }
    >
      {!viewer.emailVerified && <EmailVerifyBanner email={viewer.email} />}
      <PushPrompt text="Yeni teklif, mesaj ve yarınki randevularınız telefonunuza gelsin." />
      {children}
      <SupportWidget />
      <AppTabs />
    </PanelShell>
  );
}
