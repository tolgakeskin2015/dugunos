import { Inbox } from "@/components/quotes/inbox";
import { requireBusiness } from "@/server/authz";
import { listConversations } from "@/server/queries/quotes";

export const metadata = { title: "Mesajlar" };

export default async function BusinessMessages() {
  const ctx = await requireBusiness();
  const rows = await listConversations({ businessId: ctx.businessId, userId: ctx.viewer.id });
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-plum">Mesajlar</h1>
        <p className="text-muted">Çiftlerle teklif talepleri üzerinden yazışmalarınız. Hızlı yanıt, teklifinizin kabul edilme şansını artırır.</p>
      </div>
      <Inbox
        items={rows.map((r) => ({ id: r.id, href: r.tenderId ? `/isletme/teklifler/${r.tenderId}#mesajlar` : "/isletme/teklifler", name: r.coupleName ?? "Çift", last: r.last, lastMessageAt: r.lastMessageAt, unread: r.unread }))}
        emptyText="Size iletilen teklif taleplerinde çiftlerle buradan yazışabilirsiniz."
      />
    </div>
  );
}
