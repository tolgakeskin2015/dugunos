import Link from "next/link";
import { MailHeader } from "@/components/mail/header";
import { ThreadList } from "@/components/mail/thread-list";
import { ThreadView } from "@/components/mail/thread-view";
import { ButtonLink } from "@/components/ui/button";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { formatDate, formatTime, todayISO } from "@/lib/dates";
import { MAIL_VIEWS, isMailView, snippetOf } from "@/lib/mail-center";
import { deleteMailDraft } from "@/server/actions/mailbox";
import { requireAdmin } from "@/server/authz";
import { getMailSettings } from "@/server/mailbox/settings";
import { MAIL_PAGE, getThread, listDrafts, listTemplates, listThreads, unreadMailCount } from "@/server/queries/mailbox";

export const metadata = { title: "E-posta Merkezi" };
export const dynamic = "force-dynamic";
const ROOT = "/yonetim/e-posta";

/** Bugünse saat, bu yılsa gün ve ay, eskiyse tam tarih. */
function shortWhen(d: Date) {
  const iso = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(d);
  const today = todayISO();
  if (iso === today) return formatTime(d);
  return formatDate(d, iso.slice(0, 4) === today.slice(0, 4) ? { day: "numeric", month: "short" } : { day: "2-digit", month: "2-digit", year: "numeric" });
}

export default async function MailCenter({ searchParams }: { searchParams: Promise<{ klasor?: string; q?: string; k?: string; s?: string }> }) {
  await requireAdmin("admin.mail.manage");
  const sp = await searchParams;
  const view = isMailView(sp.klasor) ? sp.klasor : "gelen";
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 100) : "";
  const page = Math.max(1, Math.min(10_000, Number(sp.s) || 1));
  const openId = typeof sp.k === "string" && /^[0-9a-f-]{36}$/i.test(sp.k) ? sp.k : null;
  const href = (o: { k?: string; s?: number }) => {
    const p = new URLSearchParams();
    if (view !== "gelen") p.set("klasor", view);
    if (q) p.set("q", q);
    if ((o.s ?? page) > 1) p.set("s", String(o.s ?? page));
    if (o.k) p.set("k", o.k);
    return `${ROOT}${p.size ? `?${p}` : ""}`;
  };

  const drafts = await listDrafts();
  const unread = await unreadMailCount();
  const list = view === "taslaklar" && !q ? null : await listThreads({ view: view === "taslaklar" ? "gelen" : view, q, page });
  const open = openId ? await getThread(openId) : null;
  const [templates, settings] = open ? [await listTemplates(), await getMailSettings()] : [[], null];
  const info = MAIL_VIEWS.find((v) => v.key === view)!;
  const listView = view === "taslaklar" ? "gelen" : view;
  const pages = list ? Math.max(1, Math.ceil(list.total / MAIL_PAGE)) : 1;
  const counts: Partial<Record<string, number>> = { gelen: unread, taslaklar: drafts.length };

  return (
    <div className="mx-auto max-w-[1500px] space-y-5">
      <MailHeader />
      <div className="grid gap-4 xl:grid-cols-[210px_minmax(0,1fr)] xl:gap-5">
        <nav aria-label="E-posta klasörleri" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 xl:mx-0 xl:flex-col xl:overflow-visible xl:px-0">
          {MAIL_VIEWS.map((v) => {
            const on = v.key === view && !q;
            return (
              <Link key={v.key} href={v.key === "gelen" ? ROOT : `${ROOT}?klasor=${v.key}`} aria-current={on ? "page" : undefined} className={cn("flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold", on ? "bg-plum text-white" : "bg-white text-ink ring-1 ring-line hover:bg-powder-50 xl:bg-transparent xl:ring-0")}>
                <Icon name={v.icon} className="size-[18px]" />
                <span className="xl:flex-1">{v.label}</span>
                {!!counts[v.key] && <span className={cn("rounded-full px-1.5 text-[11px] leading-5", on ? "bg-white/20" : v.key === "gelen" ? "bg-brand text-white" : "bg-stone-100 text-stone-600")}>{counts[v.key]}</span>}
              </Link>
            );
          })}
        </nav>

        <div className={cn("grid items-start gap-5", open && "lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)]")}>
          <Card className={cn("overflow-hidden", open && "hidden lg:block")}>
            <form role="search" action={ROOT} className="flex gap-2 border-b border-line p-3">
              <Input type="search" name="q" defaultValue={q} key={q} placeholder="Kişi, konu ya da metin ara" aria-label="E-postalarda ara" />
              <button className="grid size-11 shrink-0 place-items-center rounded-xl bg-powder-50 text-brand hover:bg-powder" aria-label="Ara"><Icon name="Search" className="size-5" /></button>
            </form>
            {q && (
              <p className="flex items-center justify-between gap-2 border-b border-line px-4 py-2 text-[13px] text-muted">
                <span>“{q}” için {list?.total ?? 0} sonuç</span>
                <Link href={ROOT} className="font-semibold text-brand hover:underline">Aramayı temizle</Link>
              </p>
            )}
            {(view === "cop" || view === "istenmeyen") && !q && <p className="border-b border-line px-4 py-2 text-[13px] text-muted">Buradaki e-postalar 30 gün sonra kalıcı olarak silinir.</p>}

            {!list ? (
              drafts.length === 0 ? <EmptyState icon={info.icon} title={info.empty} text="Yazmaya başladığınız e-postalar burada kendiliğinden saklanır." /> : (
                <ul className="divide-y divide-line">
                  {drafts.map((d) => (
                    <li key={d.id} className="flex items-center gap-2 pr-3 hover:bg-powder-50/60">
                      <Link href={d.threadId ? `${ROOT}?k=${d.threadId}#yanit` : `${ROOT}/yeni?taslak=${d.id}`} className="block min-w-0 flex-1 px-4 py-3">
                        <span className="flex items-baseline gap-2 text-sm"><span className="min-w-0 flex-1 truncate font-medium">{d.toText || "(Alıcı yok)"}</span><span className="shrink-0 text-xs text-muted">{shortWhen(d.updatedAt)}</span></span>
                        <span className="mt-0.5 block truncate text-sm text-ink/85">{d.subject || "(Konu yok)"}</span>
                        <span className="mt-0.5 block truncate text-[13px] text-muted">{snippetOf(d.body)}</span>
                      </Link>
                      <form action={deleteMailDraft}><input type="hidden" name="id" value={d.id} /><ConfirmButton question="Taslak silinsin mi?" ariaLabel="Taslağı sil" className="grid size-9 place-items-center rounded-full text-muted hover:bg-white hover:text-red-700"><Icon name="Trash2" className="size-4" /></ConfirmButton></form>
                    </li>
                  ))}
                </ul>
              )
            ) : list.rows.length === 0 ? (
              <EmptyState icon={q ? "Search" : info.icon} title={q ? "Sonuç bulunamadı" : info.empty} text={q ? "Başka bir kelimeyle arayın." : view === "gelen" ? "info@dugunos.com adresine gelen e-postalar burada görünür." : undefined} action={view === "gonderilen" && !q ? <ButtonLink href={`${ROOT}/yeni`}>Yeni e-posta yaz</ButtonLink> : undefined} />
            ) : (
              <ThreadList
                key={`${view}-${q}-${page}`}
                view={q ? "gelen" : listView}
                activeId={open?.thread.id}
                compact={!!open}
                rows={list.rows.map((t) => ({ id: t.id, who: t.contactName ?? t.contactEmail, subject: t.subject, snippet: t.snippet, when: shortWhen(view === "gonderilen" && t.lastOutboundAt ? t.lastOutboundAt : t.lastMessageAt), unread: t.unread, starred: t.starred, files: t.hasAttachments, count: t.messageCount, href: href({ k: t.id }) }))}
              />
            )}
            {list && pages > 1 && (
              <div className="flex items-center justify-between border-t border-line px-4 py-3 text-sm">
                {page > 1 ? <Link href={href({ s: page - 1 })} className="font-semibold text-brand hover:underline">Daha yeni</Link> : <span />}
                <span className="text-muted">{page} / {pages}</span>
                {page < pages ? <Link href={href({ s: page + 1 })} className="font-semibold text-brand hover:underline">Daha eski</Link> : <span />}
              </div>
            )}
          </Card>
          {open && settings && <Card className="min-w-0 overflow-hidden"><ThreadView data={open} listHref={href({})} templates={templates} settings={settings} /></Card>}
        </div>
      </div>
    </div>
  );
}
