import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { expenseFigures } from "@/lib/budget";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { requireCouple } from "@/server/authz";
import { getBudgetData } from "@/server/queries/couple";

export const metadata = { title: "Ödemelerim" };
const KIND: Record<string, string> = { deposit: "Kapora", installment: "Taksit", full: "Tam ödeme", refund: "İade" };

export default async function PaymentsPage() {
  const base = await requireCouple("payments");
  const ctx = { ...base, projectId: base.projectId! };
  const { expenses, payments } = await getBudgetData(ctx);
  const title = new Map(expenses.map((e) => [e.id, e.title]));
  const upcoming = expenses
    .filter((e) => e.status !== "cancelled" && e.dueDate)
    .map((e) => ({ e, f: expenseFigures({ id: e.id, budgetItemId: e.budgetItemId, status: e.status, planned: e.plannedAmount, contract: e.contractAmount, deposit: e.depositAmount, dueDate: e.dueDate }, payments.map((p) => ({ expenseId: p.expenseId, kind: p.kind, amount: p.amount }))) }))
    .filter(({ f }) => f.remainingDebt + f.plannedOnly > 0)
    .sort((a, b) => a.e.dueDate!.localeCompare(b.e.dueDate!));
  const today = todayISO();
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div>
        <h1 className="font-display text-3xl font-semibold text-plum">Ödemelerim</h1>
        <p className="text-muted">DüğünOS ödeme almaz ve müşteri parası tutmaz; bu ekran ödeme planınızı ve yaptığınız ödemelerin kaydını gösterir. Online ödeme, lisanslı ödeme kuruluşu entegrasyonuyla ileride eklenecektir.</p>
      </div>
      <Card>
        <CardHeader title="Yaklaşan ödeme tarihleri" icon="Calendar" />
        {upcoming.length === 0 ? (
          <EmptyState compact icon="Calendar" title="Yaklaşan ödeme yok" text="Harcamalarınıza ödeme tarihi eklediğinizde burada listelenir." action={<ButtonLink href="/panel/butce#harcama-ekle" size="sm" variant="outline">Harcama Ekle</ButtonLink>} />
        ) : (
          <ul className="divide-y divide-line px-5 pb-2">
            {upcoming.map(({ e, f }) => (
              <li key={e.id} className="flex items-center justify-between gap-3 py-3">
                <span>
                  <span className="font-medium">{e.title}</span>
                  <span className="block text-xs text-muted">{formatDate(e.dueDate)}{e.payerLabel ? ` · Ödeyen: ${e.payerLabel}` : ""}</span>
                </span>
                <span className="flex items-center gap-2">
                  {e.dueDate! < today && <Badge tone="danger">Gecikti</Badge>}
                  <span className="font-semibold">{formatTRY(f.remainingDebt + f.plannedOnly)}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
      <Card>
        <CardHeader title="Yapılan ödemeler" icon="Receipt" />
        {payments.length === 0 ? (
          <EmptyState compact icon="Receipt" title="Henüz ödeme kaydı yok" />
        ) : (
          <ul className="divide-y divide-line px-5 pb-2">
            {payments.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <span>
                  <span className="font-medium">{title.get(p.expenseId ?? "") ?? "Harcama"}</span>
                  <span className="block text-xs text-muted">{KIND[p.kind] ?? p.kind} · {formatDate(p.paidAt)}{p.payerLabel ? ` · ${p.payerLabel}` : ""}</span>
                </span>
                <span className={p.kind === "refund" ? "text-red-700" : "font-semibold"}>{p.kind === "refund" ? "−" : ""}{formatTRY(p.amount)}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
