import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { auditLabel, entityLabel } from "@/lib/audit-labels";
import type { AdminPermission } from "@/lib/permissions";
import { formatDate, formatTime } from "@/lib/dates";
import { requireAdmin } from "@/server/authz";
import { getAdminDashboard } from "@/server/queries/admin";

export const metadata = { title: "Genel Kontrol Merkezi" };

export default async function AdminHome({ searchParams }: { searchParams: Promise<{ yetki?: string }> }) {
  const { viewer, perms } = await requireAdmin();
  const { yetki } = await searchParams;
  const d = await getAdminDashboard();
  const approved = d.businesses.approved ?? 0;
  const kpis = [
    { label: "Onaylı işletme", value: approved, icon: "Store", href: "/yonetim/isletmeler?durum=approved", perm: "admin.businesses.manage" },
    { label: "Onay bekleyen", value: d.businesses.pending ?? 0, icon: "ShieldCheck", href: "/yonetim/isletme-onaylari", perm: "admin.businesses.review" },
    { label: "Çift hesabı", value: d.couples, icon: "Heart", hint: `Son 30 günde ${d.newCouples} yeni`, href: "/yonetim/ciftler", perm: "admin.couples.view" },
    { label: "Aktif rezervasyon", value: d.reservations, icon: "CalendarCheck", href: "/yonetim/rezervasyonlar?durum=confirmed", perm: "admin.support.manage" },
    { label: "Açık destek talebi", value: d.openTickets, icon: "Inbox", href: "/yonetim/destek", perm: "admin.support.manage" },
    { label: "Askıdaki işletme", value: d.businesses.suspended ?? 0, icon: "Ban", href: "/yonetim/isletmeler?durum=suspended", perm: "admin.businesses.manage" },
  ] as { label: string; value: number; icon: string; hint?: string; href: string; perm: AdminPermission }[];
  const { cron, cronLate, mails, errors } = d.health;
  const health: { label: string; text: string; ok: boolean; href?: string }[] = [
    { label: "Zamanlanmış işler", ok: !cronLate && !cron?.failed.length, text: !cron ? "Henüz çalışmadı" : cron.failed.length ? `Aksayan: ${cron.failed.map((f) => f.label).join(", ")}` : `${cronLate ? "Gecikti, son" : "Çalışıyor, son"} ${formatDate(new Date(cron.at), { day: "numeric", month: "short" })} ${formatTime(new Date(cron.at))}` },
    { label: "Bildirim e-postaları (24 saat)", ok: mails.failed === 0, text: `${mails.sent} gönderildi${mails.failed ? `, ${mails.failed} gönderilemedi` : ""}` },
    { label: "Açık hatalar (7 gün)", ok: errors === 0, text: errors ? `${errors} farklı hata` : "Hata yok", href: perms.has("admin.audit.view") ? "/yonetim/otomatik/gelisim" : undefined },
  ];
  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      {yetki && <p role="alert" className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">Bu bölüm için yetkiniz yok.</p>}
      <div>
        <h1 className="font-display text-2xl font-semibold text-plum sm:text-3xl">Genel Kontrol Merkezi</h1>
        <p className="text-muted">Hoş geldiniz, {viewer.firstName}. Tüm sayılar gerçek kayıtlardan hesaplanır; demo kayıtlar hariç tutulur.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
        {kpis.map((k) => {
          const inner = (
            <Card className="flex h-full flex-col items-start gap-2 p-3 sm:flex-row sm:items-center sm:gap-3 sm:p-4">
              <Icon name={k.icon} className="size-7 shrink-0 text-brand sm:size-8" />
              <div className="min-w-0">
                <p className="text-sm leading-snug text-muted">{k.label}</p>
                <p className="text-2xl font-bold text-ink">{k.value}</p>
                {k.hint && <p className="text-xs text-muted">{k.hint}</p>}
              </div>
            </Card>
          );
          return perms.has(k.perm) ? <Link key={k.label} href={k.href} className="block hover:opacity-90">{inner}</Link> : <div key={k.label}>{inner}</div>;
        })}
      </div>
      <Card>
        <CardHeader title="Arka sistem durumu" icon="Activity" />
        <ul className="grid gap-3 px-5 pb-5 sm:grid-cols-3">
          {health.map((h) => (
            <li key={h.label} className={`rounded-xl px-4 py-3 text-sm ${h.ok ? "bg-green-50" : "bg-amber-50"}`}>
              <p className="flex items-center gap-1.5 font-semibold text-ink"><Icon name={h.ok ? "CircleCheck" : "TriangleAlert"} className={`size-4 ${h.ok ? "text-success" : "text-amber-700"}`} />{h.label}</p>
              <p className="text-muted">{h.href && !h.ok ? <Link href={h.href} className="font-semibold text-brand hover:underline">{h.text}</Link> : h.text}</p>
            </li>
          ))}
        </ul>
      </Card>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader title="İllere göre onaylı işletmeler" icon="Map" />
          {d.byCity.length === 0 ? (
            <EmptyState compact icon="MapPin" title="Henüz onaylı işletme yok" />
          ) : (
            <ul className="space-y-2 px-5 pb-5">
              {d.byCity.map((c) => (
                <li key={c.name} className="flex items-center gap-3 text-sm">
                  <span className="w-28 shrink-0">{c.name}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-powder-50"><span className="block h-full brand-gradient" style={{ width: `${(c.n / d.byCity[0].n) * 100}%` }} /></span>
                  <span className="w-8 text-right font-semibold">{c.n}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <CardHeader title="Son sistem hareketleri" icon="Activity" action={perms.has("admin.audit.view") ? { label: "Tüm kayıtlar", href: "/yonetim/kayitlar" } : undefined} />
          <ul className="divide-y divide-line px-5 pb-3 text-sm">
            {d.recent.map((r) => (
              <li key={r.id} className="flex items-center gap-3 py-2">
                <span className="min-w-0 truncate">{auditLabel(r.action)}</span>
                <span className="min-w-0 truncate text-xs text-muted">{entityLabel(r.entityType)}</span>
                {r.sensitive && <span className="rounded-full bg-amber-50 px-2 text-xs text-amber-700">hassas</span>}
                <span className="ml-auto shrink-0 text-xs text-muted">{formatDate(r.createdAt, { day: "numeric", month: "short" })} {formatTime(r.createdAt)}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
