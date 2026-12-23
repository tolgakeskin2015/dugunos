import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";

export function MonthNav({ range, extra }: { range: { from: string; prev: string; next: string }; extra?: string }) {
  const cls = "rounded-full border border-line bg-white p-2 hover:bg-powder-50";
  const q = (ay: string) => `?ay=${ay}${extra ? `&${extra}` : ""}`;
  return (
    <div className="flex items-center gap-2">
      <Link href={q(range.prev)} className={cls} aria-label="Önceki ay"><Icon name="ChevronLeft" className="size-4" /></Link>
      <span className="min-w-32 text-center font-semibold capitalize">{formatDate(range.from, { month: "long", year: "numeric" })}</span>
      <Link href={q(range.next)} className={cls} aria-label="Sonraki ay"><Icon name="ChevronRight" className="size-4" /></Link>
    </div>
  );
}
