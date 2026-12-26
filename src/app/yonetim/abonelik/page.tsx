import { asc, count, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { formatTRY } from "@/lib/money";
import { requireAdmin } from "@/server/authz";

export const metadata = { title: "Abonelik Yönetimi" };

export default async function PlansAdmin() {
  await requireAdmin("admin.plans.manage");
  const [plans, subs] = await Promise.all([
    db.select().from(s.subscriptionPlans).orderBy(asc(s.subscriptionPlans.sortOrder)),
    db.select({ id: s.subscriptions.planId, n: count() }).from(s.subscriptions).where(eq(s.subscriptions.status, "active")).groupBy(s.subscriptions.planId),
  ]);
  const n = new Map(subs.map((x) => [x.id, x.n]));
  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Abonelik Yönetimi</h1>
      <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-800">Ücretlendirme kapalıdır. Tüm işletmeler şu an ücretsiz plandadır. Ücretli planların açılması, ödeme kuruluşu sözleşmesi ve proje sahibinin onayı gerektirir; bu nedenle panelden tek tıkla açılamaz.</p>
      {plans.length === 0 ? <Card><EmptyState icon="CreditCard" title="Plan tanımlı değil" text="npm run db:seed ile varsayılan planlar yüklenir." /></Card> : (
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((p) => (
            <Card key={p.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1"><h2 className="font-semibold">{p.name}</h2><Badge tone={p.isBillingEnabled ? "success" : "neutral"}>{p.isBillingEnabled ? "Ücretli" : "Ücretlendirme kapalı"}</Badge></div>
              <p className="mt-2 text-2xl font-bold">{p.monthlyPrice ? `${formatTRY(p.monthlyPrice)}/ay` : "Ücretsiz"}</p>
              <p className="text-sm text-muted">{n.get(p.id) ?? 0} aktif abone</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
