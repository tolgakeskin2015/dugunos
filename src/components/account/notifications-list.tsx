import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { notifications } from "@/db/schema";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate } from "@/lib/dates";
import { markNotificationsRead, openNotification } from "@/server/actions/account";

export async function NotificationsList({ userId }: { userId: string }) {
  const list = await db.select().from(notifications).where(eq(notifications.userId, userId)).orderBy(desc(notifications.createdAt)).limit(100);
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold text-plum">Bildirimler</h1>
        {list.some((n) => !n.readAt) && (
          <form action={markNotificationsRead}>
            <button className="text-sm font-semibold text-brand hover:underline">Tümünü okundu işaretle</button>
          </form>
        )}
      </div>
      <Card>
        {list.length === 0 ? (
          <EmptyState icon="Bell" title="Bildiriminiz yok" text="Yeni teklif, randevu, ödeme ve onay bildirimleri burada görünür." />
        ) : (
          <ul className="divide-y divide-line">
            {list.map((n) => (
              <li key={n.id} className={`px-5 py-4 ${n.readAt ? "" : "bg-powder-50/60"}`}>
                {n.link || !n.readAt ? (
                  <form action={openNotification}>
                    <input type="hidden" name="id" value={n.id} />
                    <button className="text-left font-semibold text-ink hover:text-brand" title={n.link ? undefined : "Okundu yap"}>{n.title}</button>
                  </form>
                ) : <p className="font-semibold text-ink">{n.title}</p>}
                {n.body && <p className="text-sm break-words whitespace-pre-line text-muted">{n.body}</p>}
                <p className="mt-1 text-xs text-muted">{formatDate(n.createdAt, { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}</p>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
