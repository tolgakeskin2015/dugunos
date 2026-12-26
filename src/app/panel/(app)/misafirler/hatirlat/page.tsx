import Link from "next/link";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { buttonClass } from "@/components/ui/button";
import { ReminderQueue } from "@/components/couple-tools/reminder-queue";
import { reminderQueue } from "@/lib/couple-tools";
import { env } from "@/lib/env";
import { formatDate } from "@/lib/dates";
import { summarizeRsvp } from "@/lib/wedding-site";
import { requireCouple } from "@/server/authz";
import { getCoupleWeddingSite, listGuestsForProject } from "@/server/queries/wedding-site";

export const metadata = { title: "LCV Hatırlatma" };

type SP = Promise<{ belki?: string }>;

export default async function ReminderPage({ searchParams }: { searchParams: SP }) {
  const base = await requireCouple("guests");
  const ctx = { ...base, projectId: base.projectId! };
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const includeMaybe = (await searchParams).belki === "1";
  const [inv, guests] = await Promise.all([getCoupleWeddingSite(ctx.projectId), listGuestsForProject(ctx.projectId)]);
  const sum = summarizeRsvp(guests);
  const queue = reminderQueue(guests, includeMaybe);

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Yanıt Vermeyenlere Hatırlatma</h1>
          <p className="mt-1 text-sm text-muted">Katılım yanıtı (LCV) vermemiş misafirlerinize kişiye özel bağlantılarıyla sırayla WhatsApp hatırlatması gönderin. Ücretsizdir.</p>
        </div>
        <Link href="/panel/misafirler" className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:underline"><Icon name="Users" className="size-4" />Misafir listesi</Link>
      </div>

      {!inv || !inv.isPublic ? (
        <EmptyState
          icon="MailOpen"
          title={inv ? "Düğün siteniz taslakta" : "Önce düğün sitenizi oluşturun"}
          text="Hatırlatma mesajındaki kişiye özel bağlantıların açılması için düğün sitenizin yayında olması gerekir."
          action={<Link href="/panel/dugun-sitesi" className={buttonClass("primary", "sm")}>Düğün sitesine git</Link>}
        />
      ) : (
        <>
          <div className="stat-grid grid gap-4 sm:grid-cols-4">
            {[
              ["Yanıt bekleyen", sum.pendingHouseholds, "Hourglass"],
              ["Davetiyeyi açıp yanıtlamayan", guests.filter((g) => g.rsvpStatus === "pending" && g.inviteViewedAt).length, "Eye"],
              ["\"Belki\" diyen", guests.filter((g) => g.rsvpStatus === "maybe").length, "Info"],
              ["Yanıt oranı", `%${sum.responseRate}`, "CheckCircle2"],
            ].map(([l, v, i]) => (
              <Card key={l as string} className="flex items-center gap-4 p-5">
                <Icon name={i as string} className="size-8 text-brand" />
                <div>
                  <p className="text-sm text-muted">{l}</p>
                  <p className="text-2xl font-bold text-ink">{v}</p>
                </div>
              </Card>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            <Link href="/panel/misafirler/hatirlat" className={`rounded-full px-3 py-1 ${!includeMaybe ? "bg-brand text-white" : "bg-white ring-1 ring-line"}`}>Yalnızca yanıt vermeyenler</Link>
            <Link href="/panel/misafirler/hatirlat?belki=1" className={`rounded-full px-3 py-1 ${includeMaybe ? "bg-brand text-white" : "bg-white ring-1 ring-line"}`}>&quot;Belki&quot; diyenler de</Link>
          </div>
          {queue.length === 0 ? (
            <EmptyState icon="CheckCircle2" title="Hatırlatılacak kimse yok" text={guests.length ? "Tüm misafirleriniz yanıt verdi." : "Misafir listeniz boş."} />
          ) : (
            <ReminderQueue
              canEdit={canEdit}
              coupleTitle={inv.title}
              deadlineText={inv.rsvpDeadline ? formatDate(inv.rsvpDeadline) : null}
              guests={queue.map((g) => ({
                id: g.id,
                fullName: g.fullName,
                phone: g.phone,
                link: `${env.APP_URL}/dugun/${inv.slug}/${g.inviteToken}`,
                rsvpStatus: g.rsvpStatus,
                viewed: !!g.inviteViewedAt,
                remindedAt: g.remindedAt ? g.remindedAt.toISOString() : null,
                reminderCount: g.reminderCount,
              }))}
            />
          )}
        </>
      )}
    </div>
  );
}
