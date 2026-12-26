import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { expenseFigures } from "@/lib/budget";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { addExpense, addPayment, deleteExpense, setExpenseStatus, updateBudget } from "@/server/actions/couple";
import { requireCouple } from "@/server/authz";
import { getBudgetData } from "@/server/queries/couple";

export const metadata = { title: "Bütçe ve Harcamalar" };

const fmtInput = (k: number) => (k / 100).toLocaleString("tr-TR", { maximumFractionDigits: 2 });
const STATUS = { planned: { label: "Planlandı", tone: "neutral" }, contracted: { label: "Sözleşmeli", tone: "brand" }, cancelled: { label: "İptal", tone: "danger" } } as const;
const KIND = { deposit: "Kapora", installment: "Taksit", full: "Peşin / tam ödeme", refund: "İade" } as const;

export default async function BudgetPage() {
  const base = await requireCouple();
  const ctx = { ...base, projectId: base.projectId! };
  const { items, expenses, payments, summary, fullBudget } = await getBudgetData(ctx);
  if (!fullBudget && items.length === 0) return <EmptyState icon="Lock" title="Bütçe erişiminiz yok" text="Size bütçe bölümü açılmamış." />;
  const canEdit = ctx.role === "partner" || ctx.canEdit;
  const itemName = new Map(items.map((i) => [i.id, i.name]));
  const paymentsByExpense = new Map<string, typeof payments>();
  for (const p of payments) paymentsByExpense.set(p.expenseId!, [...(paymentsByExpense.get(p.expenseId!) ?? []), p]);

  return (
    <div className="mx-auto max-w-[1300px] space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">Bütçe ve Harcamalar</h1>
          <p className="text-muted">Ödenen, sözleşme ve planlanan tutarlar ayrı tutulur; aynı harcama iki kez hesaplanmaz.</p>
        </div>
        {!fullBudget && <Badge tone="warning">Yalnızca size açılan bütçe kalemlerini görüyorsunuz</Badge>}
      </div>

      <div className="stat-grid grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Toplam bütçe", summary.total, "Wallet", "text-ink"],
          ["Gerçekleşen (ödenen)", summary.spent, "Receipt", "text-brand"],
          ["Planlanan / bekleyen", summary.planned, "Clock", "text-amber-700"],
          ["Kalan kullanılabilir", summary.available, "HandCoins", summary.available < 0 ? "text-red-700" : "text-success"],
        ].map(([l, v, i, c]) => (
          <Card key={l as string} className="flex items-center gap-4 p-5">
            <span className="grid size-12 place-items-center rounded-xl bg-powder-50 text-brand">
              <Icon name={i as string} className="size-6" />
            </span>
            <div>
              <p className="text-sm text-muted">{l}</p>
              <p className={`text-2xl font-bold ${c}`}>{formatTRY(v as number)}</p>
            </div>
          </Card>
        ))}
      </div>
      {summary.overBudget && (
        <p className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <Icon name="TriangleAlert" className="size-5" /> Ödenen ve planlanan harcamalar toplam bütçenizi aşıyor. Kategori dağılımını veya harcamaları gözden geçirin.
        </p>
      )}

      <Card>
        <CardHeader title="Kategori bazlı bütçe" icon="Layers" />
        <ActionForm action={updateBudget} className="px-5 pb-5">
          <FormAlert />
          <div className="overflow-x-auto">
            <table className="card-table mt-2 w-full min-w-[820px] text-sm">
              <thead>
                <tr className="border-b border-line text-left text-muted">
                  <th className="py-2 font-medium">Kategori</th>
                  <th className="py-2 font-medium">Ayrılan bütçe (₺)</th>
                  <th className="py-2 text-right font-medium">Gerçekleşen</th>
                  <th className="py-2 text-right font-medium">Kalan borç</th>
                  <th className="py-2 text-right font-medium">Planlanan</th>
                  <th className="py-2 text-right font-medium">Kapora</th>
                  <th className="py-2 text-right font-medium">Kalan</th>
                  <th className="py-2 text-right font-medium">Sonraki ödeme</th>
                </tr>
              </thead>
              <tbody>
                {summary.categories.map((c) => (
                  <tr key={c.id} className="border-b border-line/60">
                    <td className="py-2.5 font-medium text-ink">
                      {c.name} {c.over && <Badge tone="danger">Aşıldı</Badge>}
                    </td>
                    <td data-label="Ayrılan bütçe (₺)" className="py-2 pr-3">
                      {canEdit && fullBudget ? <Input name={`item_${c.id}`} defaultValue={fmtInput(c.allocated)} inputMode="decimal" className="h-9 max-w-40 py-1.5" aria-label={`${c.name} ayrılan bütçe`} /> : formatTRY(c.allocated)}
                    </td>
                    <td data-label="Gerçekleşen" className="py-2 text-right">{formatTRY(c.spent)}</td>
                    <td data-label="Kalan borç" className="py-2 text-right">{formatTRY(c.pendingDebt)}</td>
                    <td data-label="Planlanan" className="py-2 text-right">{formatTRY(c.planned)}</td>
                    <td data-label="Kapora" className="py-2 text-right">{formatTRY(c.deposit)}</td>
                    <td data-label="Kalan" className={`py-2 text-right font-semibold ${c.remaining < 0 ? "text-red-700" : "text-success"}`}>{formatTRY(c.remaining)}</td>
                    <td data-label="Sonraki ödeme" className="py-2 text-right text-muted">{c.nextDue ? formatDate(c.nextDue, { day: "numeric", month: "short" }) : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {canEdit && fullBudget && (
            <div className="mt-4 flex flex-wrap items-end gap-3">
              <Field label="Toplam bütçe (₺)" name="total">
                <Input name="total" defaultValue={fmtInput(summary.total)} inputMode="decimal" className="max-w-52" />
              </Field>
              <p className="pb-2.5 text-sm text-muted">Dağıtılmamış: {formatTRY(summary.unallocated)}</p>
              <SubmitButton className="ml-auto">Bütçeyi Kaydet</SubmitButton>
            </div>
          )}
        </ActionForm>
      </Card>

      <div className="grid gap-5 xl:grid-cols-[380px_1fr]">
        {canEdit && (
          <Card id="harcama-ekle" className="self-start">
            <CardHeader title="Harcama ekle" icon="Plus" />
            <ActionForm action={addExpense} resetOnSuccess className="space-y-3 px-5 pb-5">
              <FormAlert />
              <Field label="Harcama" name="title">
                <Input name="title" placeholder="Örn. Düğün salonu kaporası" required />
              </Field>
              <Field label="Firma" name="vendorName" hint="(isteğe bağlı)">
                <Input name="vendorName" />
              </Field>
              <Field label="Kategori" name="budgetItemId">
                <Select name="budgetItemId" required defaultValue="">
                  <option value="" disabled>
                    Seçin
                  </option>
                  {items.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Durum" name="status">
                <Select name="status" defaultValue="planned">
                  <option value="planned">Planlandı (henüz sözleşme yok)</option>
                  <option value="contracted">Sözleşme yapıldı</option>
                </Select>
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Planlanan tutar" name="plannedAmount">
                  <Input name="plannedAmount" inputMode="decimal" required />
                </Field>
                <Field label="Sözleşme tutarı" name="contractAmount">
                  <Input name="contractAmount" inputMode="decimal" />
                </Field>
                <Field label="Kapora" name="depositAmount">
                  <Input name="depositAmount" inputMode="decimal" />
                </Field>
                <Field label="Ödeme tarihi" name="dueDate">
                  <Input name="dueDate" type="date" />
                </Field>
              </div>
              <Field label="Ödeyen" name="payerLabel" hint="(ör. gelin, damat, gelinin ailesi)">
                <Input name="payerLabel" />
              </Field>
              <label className="flex items-start gap-2 text-sm text-ink">
                <input type="checkbox" name="private" className="mt-0.5 size-4 accent-brand" />
                <span>
                  Kişisel harcama <span className="text-muted">— eşinize ve aile üyelerine gösterilmez, ortak toplamlara yalnızca sizin görünümünüzde eklenir.</span>
                </span>
              </label>
              <SubmitButton className="w-full">Harcamayı Ekle</SubmitButton>
            </ActionForm>
          </Card>
        )}

        <Card>
          <CardHeader title="Harcamalar ve ödemeler" icon="Receipt" />
          {expenses.length === 0 ? (
            <EmptyState icon="Receipt" title="Henüz harcama yok" text="Kapora, sözleşme ve planlanan harcamalarınızı ekleyin; bütçeniz otomatik güncellensin." />
          ) : (
            <ul className="divide-y divide-line px-5 pb-3">
              {expenses.map((e) => {
                const f = expenseFigures(
                  { id: e.id, budgetItemId: e.budgetItemId, status: e.status, planned: e.plannedAmount, contract: e.contractAmount, deposit: e.depositAmount, dueDate: e.dueDate },
                  (paymentsByExpense.get(e.id) ?? []).map((p) => ({ expenseId: p.expenseId, kind: p.kind, amount: p.amount })),
                );
                const st = STATUS[e.status as keyof typeof STATUS] ?? STATUS.planned;
                const late = e.dueDate && e.dueDate < todayISO() && f.remainingDebt + f.plannedOnly > 0 && e.status !== "cancelled";
                return (
                  <li key={e.id} className="py-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-ink">
                          {e.title} {e.visibility === "private" && <Badge tone="neutral">Kişisel</Badge>}
                        </p>
                        <p className="text-sm text-muted">
                          {itemName.get(e.budgetItemId ?? "") ?? "Kategorisiz"}
                          {e.vendorName ? ` · ${e.vendorName}` : ""}
                          {e.payerLabel ? ` · Ödeyen: ${e.payerLabel}` : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge tone={st.tone}>{st.label}</Badge>
                        {late && <Badge tone="danger">Ödeme gecikti</Badge>}
                      </div>
                    </div>
                    <dl className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:grid-cols-5">
                      <div><dt className="text-muted">Planlanan</dt><dd className="font-medium">{formatTRY(e.plannedAmount)}</dd></div>
                      <div><dt className="text-muted">Sözleşme</dt><dd className="font-medium">{formatTRY(e.contractAmount)}</dd></div>
                      <div><dt className="text-muted">Ödenen</dt><dd className="font-medium text-brand">{formatTRY(f.paid)}</dd></div>
                      <div><dt className="text-muted">Kalan borç</dt><dd className="font-medium">{formatTRY(f.remainingDebt)}</dd></div>
                      <div><dt className="text-muted">Ödeme tarihi</dt><dd className="font-medium">{formatDate(e.dueDate, { day: "numeric", month: "short", year: "numeric" })}</dd></div>
                    </dl>
                    {(paymentsByExpense.get(e.id) ?? []).length > 0 && (
                      <ul className="mt-2 space-y-1 rounded-xl bg-ivory p-3 text-sm">
                        {paymentsByExpense.get(e.id)!.map((p) => (
                          <li key={p.id} className="flex justify-between gap-3">
                            <span>
                              {KIND[p.kind as keyof typeof KIND] ?? p.kind} · {formatDate(p.paidAt)}
                              {p.payerLabel ? ` · ${p.payerLabel}` : ""}
                            </span>
                            <span className={p.kind === "refund" ? "text-red-700" : "font-medium"}>{p.kind === "refund" ? "−" : ""}{formatTRY(p.amount)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {canEdit && e.status !== "cancelled" && (
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <details className="group">
                          <summary className="inline-flex h-8 cursor-pointer list-none items-center gap-1.5 rounded-full bg-powder-50 px-3.5 text-[13px] font-semibold text-brand">
                            <Icon name="Plus" className="size-4" /> Ödeme kaydet
                          </summary>
                          <ActionForm action={addPayment} resetOnSuccess className="mt-2 grid gap-2 rounded-xl border border-line p-3 sm:grid-cols-5 sm:items-end">
                            <input type="hidden" name="expenseId" value={e.id} />
                            <Field label="Tutar" name="amount"><Input name="amount" inputMode="decimal" required /></Field>
                            <Field label="Tür" name="kind">
                              <Select name="kind" defaultValue="installment">
                                {Object.entries(KIND).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                              </Select>
                            </Field>
                            <Field label="Tarih" name="paidAt"><Input name="paidAt" type="date" defaultValue={todayISO()} required /></Field>
                            <Field label="Ödeyen" name="payerLabel"><Input name="payerLabel" /></Field>
                            <SubmitButton size="sm">Kaydet</SubmitButton>
                            <div className="sm:col-span-5"><FormAlert /></div>
                          </ActionForm>
                        </details>
                        {e.status === "planned" && (
                          <form action={setExpenseStatus}>
                            <input type="hidden" name="id" value={e.id} />
                            <input type="hidden" name="status" value="contracted" />
                            <button className="h-8 rounded-full border border-line px-3.5 text-[13px] font-medium hover:bg-powder-50">Sözleşmeli yap</button>
                          </form>
                        )}
                        <form action={deleteExpense}>
                          <input type="hidden" name="id" value={e.id} />
                          <button className="h-8 rounded-full px-3 text-[13px] font-medium text-red-700 hover:bg-red-50">{f.paid > 0 ? "İptal et" : "Sil"}</button>
                        </form>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
