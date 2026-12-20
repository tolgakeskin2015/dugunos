import { Inbox } from "@/components/quotes/inbox";
import { requireCouple } from "@/server/authz";
import { listConversations } from "@/server/queries/quotes";

export const metadata = { title: "Mesajlarım" };

export default async function CoupleMessages() {
  const ctx = await requireCouple("offers");
  const rows = await listConversations({ coupleId: ctx.coupleId, userId: ctx.viewer.id });
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Mesajlarım</h1>
        <p className="text-muted">Teklif talepleriniz üzerinden işletmelerle yaptığınız yazışmalar. Telefon ve e-posta, teklif kabul edilene kadar gizli kalır.</p>
      </div>
      <Inbox
        items={rows.map((r) => ({ id: r.id, href: `/panel/teklifler/${r.requestId}?firma=${r.businessId}#mesajlar`, name: r.businessName ?? "İşletme", last: r.last, lastMessageAt: r.lastMessageAt, unread: r.unread }))}
        emptyText="Bir teklif talebi oluşturduğunuzda, işletmelerle buradan yazışabilirsiniz."
      />
    </div>
  );
}
