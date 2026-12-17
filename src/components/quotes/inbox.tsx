import Link from "next/link";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate } from "@/lib/dates";

export function Inbox({ items, emptyText }: { items: { id: string; href: string; name: string; lastMessageAt: Date | null; last: string | null; unread: number }[]; emptyText: string }) {
  if (!items.length) return <EmptyState icon="MessageSquare" title="Henüz mesajınız yok" text={emptyText} />;
  return (
    <Card className="divide-y divide-line">
      {items.map((i) => (
        <Link key={i.id} href={i.href} className="flex items-center justify-between gap-3 p-4 hover:bg-powder-50">
          <div className="min-w-0">
            <p className={`truncate ${i.unread ? "font-semibold" : "font-medium"}`}>{i.name}</p>
            <p className="truncate text-sm text-muted">{i.last ?? "—"}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className="text-xs text-muted">{i.lastMessageAt ? formatDate(i.lastMessageAt, { day: "numeric", month: "short" }) : ""}</span>
            {i.unread > 0 && <span className="rounded-full bg-brand px-2 text-xs font-semibold text-white">{i.unread}</span>}
          </div>
        </Link>
      ))}
    </Card>
  );
}
