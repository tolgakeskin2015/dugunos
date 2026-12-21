import Link from "next/link";
import { and, asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, Select, SubmitButton } from "@/components/ui/form";
import { ModuleHeader, ModuleTabs, Stat } from "@/components/panel/module-tabs";
import { cn } from "@/lib/cn";
import { formatDate, todayISO } from "@/lib/dates";
import { formatTRY } from "@/lib/money";
import { STOCK_DIRECTION, STOCK_KIND } from "@/lib/venue";
import { addStockItem, addStockMovement, addSupplier } from "@/server/actions/venue";
import { requireBusiness } from "@/server/authz";
import { reservationOptions } from "@/server/queries/venue";

export const metadata = { title: "Stok & Satın Alma" };

const TABS = [
  { href: "/isletme/stok", label: "Stok & ekipman", icon: "Boxes" },
  { href: "/isletme/stok?sekme=hareketler", label: "Hareketler & satın alma", icon: "Repeat" },
  { href: "/isletme/stok?sekme=tedarikciler", label: "Tedarikçiler", icon: "Truck" },
];

export default async function StockPage({ searchParams }: { searchParams: Promise<{ sekme?: string; kalem?: string }> }) {
  const ctx = await requireBusiness(["owner", "manager", "staff", "accountant"]);
  const { sekme, kalem } = await searchParams;
  const tab = sekme === "hareketler" || sekme === "tedarikciler" ? sekme : "stok";
  const canEdit = ctx.role !== "accountant";
  const [items, suppliers, moves, reservations] = await Promise.all([
    db.select({ i: s.stockItems, supplier: s.businessSuppliers.name }).from(s.stockItems).leftJoin(s.businessSuppliers, eq(s.businessSuppliers.id, s.stockItems.supplierId)).where(eq(s.stockItems.businessId, ctx.businessId)).orderBy(asc(s.stockItems.name)),
    db.select().from(s.businessSuppliers).where(eq(s.businessSuppliers.businessId, ctx.businessId)).orderBy(asc(s.businessSuppliers.name)),
    db
      .select({ m: s.stockMovements, item: s.stockItems.name, unit: s.stockItems.unit, supplier: s.businessSuppliers.name, resTitle: s.reservations.title })
      .from(s.stockMovements)
      .innerJoin(s.stockItems, eq(s.stockItems.id, s.stockMovements.itemId))
      .leftJoin(s.businessSuppliers, eq(s.businessSuppliers.id, s.stockMovements.supplierId))
      .leftJoin(s.reservations, eq(s.reservations.id, s.stockMovements.reservationId))
      .where(and(eq(s.stockMovements.businessId, ctx.businessId)))
      .orderBy(desc(s.stockMovements.movedOn), desc(s.stockMovements.createdAt))
      .limit(150),
    reservationOptions(ctx.businessId),
  ]);
  const low = items.filter(({ i }) => i.isActive && i.reorderLevel > 0 && i.quantity <= i.reorderLevel);
  const value = items.reduce((a, { i }) => a + i.quantity * (i.unitCost ?? 0), 0);
  const month = todayISO().slice(0, 7);
  const purchases = moves.filter(({ m }) => m.direction === "purchase" && m.movedOn.startsWith(month)).reduce((a, { m }) => a + m.quantity * (m.unitCost ?? 0), 0);

  const movementForm = (
    <Card id="hareket">
      <CardHeader title="Stok hareketi / satın alma" icon="Repeat" />
      {items.length === 0 ? (
        <p className="px-5 pb-5 text-sm text-muted">Önce bir stok kalemi ekleyin.</p>
      ) : (
        <ActionForm key={kalem ?? ""} action={addStockMovement} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
          <div className="col-span-2"><FormAlert /></div>
          <Field label="Kalem" name="itemId" className="col-span-2"><Select name="itemId" defaultValue={kalem ?? ""}><option value="">Seçin</option>{items.filter(({ i }) => i.isActive).map(({ i }) => <option key={i.id} value={i.id}>{i.name} ({i.quantity} {i.unit})</option>)}</Select></Field>
          <Field label="Hareket" name="direction" className="col-span-2"><Select name="direction">{Object.entries(STOCK_DIRECTION).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
          <Field label="Miktar" name="quantity" hint="Düzeltmede eksi girilebilir"><Input name="quantity" type="number" required /></Field>
          <Field label="Birim maliyet (₺)" name="unitCost"><Input name="unitCost" inputMode="decimal" /></Field>
          <Field label="Tedarikçi" name="supplierId"><Select name="supplierId" defaultValue=""><option value="">—</option>{suppliers.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</Select></Field>
          <Field label="Tarih" name="movedOn"><Input name="movedOn" type="date" defaultValue={todayISO()} required /></Field>
          <Field label="Etkinlik" name="reservationId" className="col-span-2" hint="Çıkışları etkinliğe bağlarsanız maliyeti kârlılığa yansır">
            <Select name="reservationId" defaultValue=""><option value="">Bağlama</option>{reservations.map((r) => <option key={r.id} value={r.id}>{formatDate(r.startsAt, { day: "numeric", month: "short" })} · {r.title}</option>)}</Select>
          </Field>
          <Field label="Not" name="note" className="col-span-2"><Input name="note" /></Field>
          <label className="col-span-2 flex items-center gap-2 text-sm"><input type="checkbox" name="asExpense" value="1" defaultChecked className="size-4 accent-[var(--color-brand)]" />Satın almayı giderlere de işle</label>
          <SubmitButton className="col-span-2">Kaydet</SubmitButton>
        </ActionForm>
      )}
    </Card>
  );

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <ModuleHeader icon="Boxes" title="Stok & Satın Alma" text="Ekipman ve sarf malzemesi, satın almalar, etkinliğe çıkışlar ve tedarikçiler." />
      <ModuleTabs tabs={TABS.map((t, i) => (i === 0 ? { ...t, count: low.length, alert: true } : t))} active={tab === "stok" ? "/isletme/stok" : `/isletme/stok?sekme=${tab}`} />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Stok kalemi" value={items.filter(({ i }) => i.isActive).length} icon="Boxes" />
        <Stat label="Kritik seviyede" value={low.length} hint={low.slice(0, 2).map(({ i }) => i.name).join(", ") || undefined} icon="TriangleAlert" tone={low.length ? "danger" : "neutral"} />
        <Stat label="Stok değeri (son alış)" value={formatTRY(value)} icon="Coins" tone="neutral" />
        <Stat label="Bu ay satın alma" value={formatTRY(purchases)} icon="ShoppingBag" tone="neutral" />
      </div>

      {tab === "stok" && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
          <Card>
            <CardHeader title="Stok ve ekipman" icon="Boxes" />
            {items.length === 0 ? (
              <EmptyState icon="Boxes" title="Henüz stok kalemi yok" text="Sandalye giydirme, masa örtüsü, peçete, mum, ses-ışık ekipmanı gibi kalemleri ekleyin. Kritik seviyeye düşenler burada uyarı verir." />
            ) : (
              <div className="overflow-x-auto px-5 pb-4">
                <table className="w-full min-w-[820px] text-sm [&_td]:pr-3 [&_th]:pr-3 [&_th]:whitespace-nowrap">
                  <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Kalem</th><th className="font-medium">Tür</th><th className="text-right font-medium">Mevcut</th><th className="text-right font-medium">Kritik seviye</th><th className="text-right font-medium">Birim maliyet</th><th className="font-medium">Tedarikçi</th><th /></tr></thead>
                  <tbody>
                    {items.map(({ i, supplier }) => {
                      const isLow = i.reorderLevel > 0 && i.quantity <= i.reorderLevel;
                      return (
                        <tr key={i.id} className={cn("border-b border-line/60", isLow && "bg-red-50/40")}>
                          <td className="py-2.5 font-medium">{i.name}</td>
                          <td>{STOCK_KIND[i.kind as keyof typeof STOCK_KIND] ?? i.kind}</td>
                          <td className={cn("text-right font-semibold", isLow && "text-red-700")}>{i.quantity} {i.unit}{isLow && <Badge tone="danger" className="ml-1.5">Sipariş ver</Badge>}</td>
                          <td className="text-right text-muted">{i.reorderLevel || "—"}</td>
                          <td className="text-right">{formatTRY(i.unitCost)}</td>
                          <td>{supplier ?? "—"}</td>
                          <td className="text-right">{canEdit && <Link href={`?sekme=hareketler&kalem=${i.id}#hareket`} className="rounded-full bg-powder-50 px-2.5 py-1 text-xs font-semibold text-brand hover:bg-powder">Hareket</Link>}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
          {canEdit && (
            <Card id="yeni">
              <CardHeader title="Stok kalemi ekle" icon="PlusCircle" />
              <ActionForm action={addStockItem} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
                <div className="col-span-2"><FormAlert /></div>
                <Field label="Kalem adı" name="name" className="col-span-2"><Input name="name" placeholder="Sandalye giydirme (beyaz)" required /></Field>
                <Field label="Tür" name="kind"><Select name="kind">{Object.entries(STOCK_KIND).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</Select></Field>
                <Field label="Birim" name="unit"><Input name="unit" defaultValue="adet" required /></Field>
                <Field label="Açılış miktarı" name="quantity"><Input name="quantity" type="number" min={0} defaultValue={0} /></Field>
                <Field label="Kritik seviye" name="reorderLevel"><Input name="reorderLevel" type="number" min={0} defaultValue={0} /></Field>
                <Field label="Birim maliyet (₺)" name="unitCost"><Input name="unitCost" inputMode="decimal" /></Field>
                <Field label="Tedarikçi" name="supplierId"><Select name="supplierId" defaultValue=""><option value="">—</option>{suppliers.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</Select></Field>
                <SubmitButton className="col-span-2">Ekle</SubmitButton>
              </ActionForm>
            </Card>
          )}
        </div>
      )}

      {tab === "hareketler" && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
          <Card>
            <CardHeader title="Son hareketler" icon="Repeat" />
            {moves.length === 0 ? (
              <EmptyState icon="Repeat" title="Henüz hareket yok" text="Satın alma girişlerini, etkinliğe çıkışları ve iadeleri kaydedin; stok miktarı otomatik güncellenir." />
            ) : (
              <div className="overflow-x-auto px-5 pb-4">
                <table className="w-full min-w-[760px] text-sm [&_td]:pr-3 [&_th]:pr-3 [&_th]:whitespace-nowrap">
                  <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Tarih</th><th className="font-medium">Kalem</th><th className="font-medium">Hareket</th><th className="text-right font-medium">Miktar</th><th className="text-right font-medium">Tutar</th><th className="font-medium">Tedarikçi / etkinlik</th></tr></thead>
                  <tbody>
                    {moves.map(({ m, item, unit, supplier, resTitle }) => (
                      <tr key={m.id} className="border-b border-line/60">
                        <td className="py-2.5 whitespace-nowrap">{formatDate(m.movedOn, { day: "numeric", month: "short" })}</td>
                        <td className="font-medium">{item}{m.note && <span className="block text-xs font-normal text-muted">{m.note}</span>}</td>
                        <td>{STOCK_DIRECTION[m.direction as keyof typeof STOCK_DIRECTION] ?? m.direction}</td>
                        <td className={cn("text-right font-semibold", m.quantity < 0 ? "text-red-700" : "text-success")}>{m.quantity > 0 ? "+" : ""}{m.quantity} {unit}</td>
                        <td className="text-right">{m.unitCost ? formatTRY(Math.abs(m.quantity) * m.unitCost) : "—"}</td>
                        <td className="text-muted">{[supplier, resTitle].filter(Boolean).join(" · ") || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
          {canEdit && movementForm}
        </div>
      )}

      {tab === "tedarikciler" && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
          <Card>
            <CardHeader title={`Tedarikçiler (${suppliers.length})`} icon="Truck" />
            {suppliers.length === 0 ? (
              <EmptyState icon="Truck" title="Henüz tedarikçi yok" text="Çiçekçi, pastane, içecek, temizlik, kiralık ekipman gibi tedarikçilerinizi ekleyin. DüğünOS'taki işletmelerle ortaklık için İş Ortakları bölümünü kullanın." />
            ) : (
              <div className="overflow-x-auto px-5 pb-4">
                <table className="w-full min-w-[640px] text-sm [&_td]:pr-3 [&_th]:pr-3 [&_th]:whitespace-nowrap">
                  <thead><tr className="border-b border-line text-left text-muted"><th className="py-2 font-medium">Tedarikçi</th><th className="font-medium">Kategori</th><th className="font-medium">Yetkili</th><th className="font-medium">İletişim</th></tr></thead>
                  <tbody>
                    {suppliers.map((x) => (
                      <tr key={x.id} className="border-b border-line/60 align-top">
                        <td className="py-2.5 font-medium">{x.name}{x.note && <span className="block text-xs font-normal text-muted">{x.note}</span>}</td>
                        <td>{x.category ?? "—"}</td>
                        <td>{x.contactName ?? "—"}</td>
                        <td className="text-xs">{x.phone && <a href={`tel:${x.phone}`} className="block hover:text-brand">{x.phone}</a>}{x.email && <a href={`mailto:${x.email}`} className="block text-muted hover:text-brand">{x.email}</a>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
          {canEdit && (
            <Card id="yeni">
              <CardHeader title="Tedarikçi ekle" icon="PlusCircle" />
              <ActionForm action={addSupplier} resetOnSuccess className="grid grid-cols-2 gap-3 px-5 pb-5">
                <div className="col-span-2"><FormAlert /></div>
                <Field label="Firma adı" name="name" className="col-span-2"><Input name="name" required /></Field>
                <Field label="Kategori" name="category"><Input name="category" placeholder="Çiçek, içecek…" /></Field>
                <Field label="Yetkili" name="contactName"><Input name="contactName" /></Field>
                <Field label="Telefon" name="phone"><Input name="phone" type="tel" /></Field>
                <Field label="E-posta" name="email"><Input name="email" type="email" /></Field>
                <Field label="Not" name="note" className="col-span-2"><Input name="note" /></Field>
                <SubmitButton className="col-span-2">Ekle</SubmitButton>
              </ActionForm>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
