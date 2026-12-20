import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate } from "@/lib/dates";
import { setTicketStatus } from "@/server/actions/admin";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "Şikâyet ve Destek" };
const KIND: Record<string, string> = { destek: "Destek", sikayet: "Şikâyet", uyusmazlik: "Uyuşmazlık", ilan_bildirimi: "İlan bildirimi", kvkk_talebi: "KVKK talebi", firma_bildirimi: "Firma bildirimi", itiraz: "Karar itirazı" };
const STATUS = { open: ["Açık", "warning"], in_progress: ["İşlemde", "brand"], resolved: ["Çözüldü", "success"], closed: ["Kapandı", "neutral"] } as const;

export default async function SupportAdmin() {
  await requireAdmin("admin.support.manage");
  const list = await db.select({ t: s.supportTickets, business: s.businesses.displayName }).from(s.supportTickets).leftJoin(s.businesses, eq(s.businesses.id, s.supportTickets.businessId)).orderBy(desc(s.supportTickets.createdAt)).limit(200);
  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Şikâyet ve Destek</h1>
      <p className="text-sm text-muted">KVKK talepleri (hesap ve veri silme) yasal süre içinde (en geç 30 gün) sonuçlandırılmalıdır.</p>
      <Card>
        {list.length === 0 ? <EmptyState icon="Inbox" title="Talep yok" /> : (
          <ul className="divide-y divide-line p-5">
            {list.map(({ t, business }) => {
              const [l, tone] = STATUS[t.status as keyof typeof STATUS] ?? ["—", "neutral"];
              return (
                <li key={t.id} className="py-3">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <Badge tone={t.kind === "kvkk_talebi" || t.kind === "firma_bildirimi" ? "danger" : "neutral"}>{KIND[t.kind] ?? t.kind}</Badge>
                    <span className="font-medium">{t.subject}</span>
                    {business && <span className="text-muted">· {business}</span>}
                    <span className="text-xs text-muted">{formatDate(t.createdAt)}</span>
                    <Badge className="ml-auto" tone={tone}>{l}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted">{t.body}</p>
                  <form action={setTicketStatus} className="mt-2 flex gap-1">
                    <input type="hidden" name="id" value={t.id} />
                    {(Object.keys(STATUS) as (keyof typeof STATUS)[]).filter((k) => k !== t.status).map((k) => <button key={k} name="status" value={k} className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold hover:bg-powder-50">{STATUS[k][0]}</button>)}
                  </form>
                </li>
              );
            })}
          </ul>
        )}
      </Card>
    </div>
  );
}
