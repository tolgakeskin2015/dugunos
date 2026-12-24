import Link from "next/link";
import { unreadMessageCount } from "@/server/queries/quotes";
import { redirect } from "next/navigation";
import { count, and, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import { appointmentRequests, tenders } from "@/db/schema";
import { AppTabs } from "@/components/native/app-tabs";
import { PushPrompt } from "@/components/native/push-prompt";
import { SupportWidget } from "@/components/support/widget";
import { PanelShell, initials } from "@/components/panel/shell";
import { BUSINESS_NAV, BUSINESS_TOPNAV } from "@/components/panel/nav-config";
import { navForProfession, secondaryModules } from "@/lib/profession";
import { professionOf } from "@/server/queries/profession";
import { Icon } from "@/components/ui/icon";
import { BUSINESS_ROLE_LABELS } from "@/lib/permissions";
import { panelHref } from "@/lib/nav";
import { getBusinessContext, requireViewer } from "@/server/authz";
import { unreadCount } from "@/server/queries/couple";
import { switchBusiness } from "@/server/actions/business";
import { appealBusinessDecision } from "@/server/actions/trust";
import { ActionForm, FormAlert, SubmitButton, Textarea } from "@/components/ui/form";
import { BusinessTermsBanner } from "@/components/panel/business-terms-banner";
import { CONSENT } from "@/lib/legal";
import { hasConsent } from "@/server/queries/consent";
import { EmailVerifyBanner } from "@/components/panel/email-verify-banner";

export const metadata = { title: "İşletme Yönetim Paneli", robots: { index: false } };

export default async function BusinessLayout({ children }: { children: React.ReactNode }) {
  const viewer = await requireViewer("/isletme");
  if (viewer.accountType !== "business") redirect(panelHref(viewer));
  const ctx = await getBusinessContext();
  if (!ctx) redirect("/kayit/isletme");
  const [prof, unread, [t], msgs, bookings, termsOk] = await Promise.all([professionOf(ctx.business), unreadCount(viewer.id), db.select({ n: count() }).from(tenders).where(and(eq(tenders.businessId, ctx.businessId), eq(tenders.status, "invited"), isNull(tenders.viewedAt))), unreadMessageCount({ businessId: ctx.businessId, userId: viewer.id }), db.$count(appointmentRequests, and(eq(appointmentRequests.businessId, ctx.businessId), eq(appointmentRequests.status, "new"))), ctx.role !== "owner" || hasConsent(viewer.id, CONSENT.business)]);
  const b = ctx.business;
  return (
    <PanelShell
      root="/isletme"
      subtitle="İşletme Yönetim Paneli"
      nav={navForProfession(BUSINESS_NAV, prof, secondaryModules(ctx.business.settings, prof))}
      topNav={BUSINESS_TOPNAV}
      badges={{ tenders: t.n, messages: msgs, bookings }}
      unread={unread}
      user={{ name: `${viewer.firstName} ${viewer.lastName}`, role: `İşletme ${BUSINESS_ROLE_LABELS[ctx.role]}`, initials: initials(`${viewer.firstName} ${viewer.lastName}`) }}
      identity={
        <details className="group rounded-2xl bg-white/10 ring-1 ring-white/15">
          <summary className="flex cursor-pointer list-none items-center gap-3 p-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/90 font-display font-bold text-brand ring-2 ring-white/60">{initials(b.displayName)}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold">{b.displayName}</span>
              <span className="block truncate text-sm text-white/85">{b.status === "approved" ? "Doğrulanmış işletme" : b.status === "pending" ? "Onay bekliyor" : b.status === "rejected" ? "Başvuru reddedildi" : "Askıya alındı"}</span>
            </span>
            <Icon name="ChevronDown" className="size-4" />
          </summary>
          <div className="border-t border-white/15 p-2">
            {ctx.memberships.length > 1 &&
              ctx.memberships.map((m) => (
                <form key={m.businessId} action={switchBusiness}>
                  <input type="hidden" name="businessId" value={m.businessId} />
                  <button className="w-full rounded-lg px-2 py-1.5 text-left text-sm hover:bg-white/10">{m.displayName}</button>
                </form>
              ))}
            <Link href="/isletme/ayarlar" className="block rounded-lg px-2 py-1.5 text-sm hover:bg-white/10">Firma ayarları</Link>
            <Link href="/isletme/ayarlar#gorunum" className="block rounded-lg px-2 py-1.5 text-sm hover:bg-white/10">Program görünümü: {prof.label}</Link>
            {b.status === "approved" && <Link href={`/firma/${b.slug}`} className="block rounded-lg px-2 py-1.5 text-sm hover:bg-white/10">Pazaryeri profilini gör</Link>}
          </div>
        </details>
      }
      sidebarFooter={
        <Link href="/akademi" className="flex items-center gap-3 rounded-2xl bg-white/12 p-4 ring-1 ring-white/20 hover:bg-white/15">
          <Icon name="GraduationCap" className="size-8" />
          <span>
            <span className="block font-semibold">DüğünOS Akademi</span>
            <span className="block text-xs text-white/85">Eğitim, rehber ve sektör gelişimi</span>
          </span>
        </Link>
      }
    >
      {!viewer.emailVerified && <EmailVerifyBanner email={viewer.email} />}
      {!termsOk && <BusinessTermsBanner />}
      {b.status !== "approved" && (
        <div className={`mb-5 flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm ${b.status === "pending" ? "border-amber-200 bg-amber-50 text-amber-900" : "border-red-200 bg-red-50 text-red-800"}`}>
          <Icon name={b.status === "pending" ? "Clock" : "TriangleAlert"} className="mt-0.5 size-5 shrink-0" />
          <div>
            {b.status === "pending" && (
              <>
                <strong>Başvurunuz inceleniyor.</strong> Belgeleriniz DüğünOS ekibi tarafından doğrulandıktan sonra işletmeniz pazaryerinde yayımlanır. Bu sürede panelinizi kullanabilirsiniz.
              </>
            )}
            {b.status === "rejected" && (
              <>
                <strong>Başvurunuz onaylanmadı.</strong> {b.rejectionReason ?? ""} Eksik belgeyi <Link href="/isletme/belgeler" className="underline">Belgeler</Link> bölümünden yüklediğinizde başvurunuz kendiliğinden yeniden incelemeye girer.
              </>
            )}
            {b.status === "suspended" && <strong>İşletme hesabınız askıya alındı ve profiliniz yayında değil.</strong>}
            {b.status === "suspended" && b.rejectionReason && <span> Gerekçe: {b.rejectionReason}</span>}
            {(b.status === "suspended" || b.status === "rejected") && ctx.role === "owner" && (
              <details className="mt-2">
                <summary className="cursor-pointer font-semibold underline">Karara itiraz et</summary>
                <ActionForm action={appealBusinessDecision} className="mt-2 space-y-2">
                  <Textarea name="body" rows={3} required minLength={20} maxLength={3000} placeholder="İtirazınızı ve varsa ek belgelerinizi açıklayın" aria-label="İtiraz açıklaması" className="bg-white" />
                  <FormAlert />
                  <SubmitButton size="sm" variant="outline">İtirazı gönder</SubmitButton>
                </ActionForm>
              </details>
            )}
          </div>
        </div>
      )}
      <PushPrompt text="Yeni müşteri talebi, mesaj ve yarınki işleriniz telefonunuza gelsin." />
      {children}
      <SupportWidget />
      <AppTabs />
    </PanelShell>
  );
}
