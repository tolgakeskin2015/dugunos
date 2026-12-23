import Link from "next/link";
import { DESK, DeskHeader } from "@/components/support/desk-header";
import { ChatLive, ReplyForm } from "@/components/support/reply-form";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/cn";
import { formatDate, formatTime } from "@/lib/dates";
import { SUPPORT_STATUS } from "@/lib/support";
import { closeChat, saveSupportEntry } from "@/server/actions/support-desk";
import { requireAdmin } from "@/server/authz";
import { getChat, listChats, waitingChatCount } from "@/server/support/chat";
import { getSupportSettings } from "@/server/support/settings";

export const metadata = { title: "Destek Hattı" };
export const dynamic = "force-dynamic";

const VIEWS = [
  { key: "bekleyen", label: "Yanıt bekleyen", empty: "Yanıt bekleyen sohbet yok" },
  { key: "yanitlanan", label: "Yanıtladıklarınız", empty: "Henüz yanıtladığınız sohbet yok" },
  { key: "asistan", label: "Asistanın yanıtladıkları", empty: "Asistan henüz sohbet yanıtlamadı" },
  { key: "tumu", label: "Tümü", empty: "Henüz sohbet yok" },
] as const;
const WHO: Record<string, string> = { ziyaretci: "Ziyaretçi", cift: "Çift hesabı", isletme: "İşletme hesabı" };
const when = (d: Date) => `${formatDate(d, { day: "numeric", month: "short" })} ${formatTime(d)}`;

export default async function SupportDesk({ searchParams }: { searchParams: Promise<{ g?: string; k?: string }> }) {
  await requireAdmin("admin.support.manage");
  const sp = await searchParams;
  const waiting = await waitingChatCount();
  const openId = typeof sp.k === "string" && /^[0-9a-f-]{36}$/i.test(sp.k) ? sp.k : null;
  // Bildirimden gelindiğinde seçili sohbet listede de görünsün
  const view = VIEWS.find((v) => v.key === sp.g) ?? VIEWS[openId ? 3 : 0];
  const rows = await listChats({ view: view.key });
  const open = openId ? await getChat(openId) : null;
  const { chat: on } = await getSupportSettings();
  const list = `${DESK}?g=${view.key}`;

  return (
    <div className="mx-auto max-w-[1400px] space-y-5">
      <DeskHeader active={DESK} waiting={waiting} />
      <ChatLive id={open?.chat.id ?? null} unread={open?.chat.unread ?? false} />
      {!on && (
        <p className="flex flex-wrap items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <Icon name="Info" className="size-4" /> Sohbet düğmesi sitede kapalı. <Link href={`${DESK}/ayarlar`} className="font-semibold underline">Ayarlardan açın</Link>
        </p>
      )}
      <div className={cn("grid items-start gap-5", open && "lg:grid-cols-[minmax(280px,380px)_minmax(0,1fr)]")}>
        <Card className={cn("overflow-hidden", open && "hidden lg:block")}>
          <nav aria-label="Sohbet listeleri" className="flex flex-wrap gap-1.5 border-b border-line p-3">
            {VIEWS.map((v) => (
              <Link key={v.key} href={`${DESK}?g=${v.key}`} aria-current={v.key === view.key ? "page" : undefined} className={cn("rounded-full px-3 py-1.5 text-[13px] font-semibold", v.key === view.key ? "bg-plum text-white" : "text-ink ring-1 ring-line hover:bg-powder-50")}>
                {v.label}{v.key === "bekleyen" && waiting > 0 && ` (${waiting})`}
              </Link>
            ))}
          </nav>
          {rows.length === 0 ? (
            <EmptyState icon="MessageSquare" title={view.empty} text={view.key === "bekleyen" ? "Asistanın çözemediği sorular burada görünür, ayrıca size bildirim gelir." : undefined} />
          ) : (
            <ul className="divide-y divide-line">
              {rows.map((c) => (
                <li key={c.id}>
                  <Link href={`${list}&k=${c.id}`} scroll={false} aria-current={c.id === open?.chat.id ? "true" : undefined} className={cn("block px-4 py-3 hover:bg-powder-50/60", c.id === open?.chat.id && "bg-powder-50")}>
                    <span className="flex items-baseline gap-2 text-sm">
                      {c.unread && <span className="size-2 shrink-0 self-center rounded-full bg-brand" aria-label="Okunmadı" />}
                      <span className={cn("min-w-0 flex-1 truncate", c.unread ? "font-bold" : "font-medium")}>{c.name ?? "Ziyaretçi"}</span>
                      <span className="shrink-0 text-xs text-muted">{when(c.lastMessageAt)}</span>
                    </span>
                    <span className="mt-0.5 block truncate text-[13px] text-muted">{c.snippet}</span>
                    <span className="mt-1.5 flex gap-1.5"><Badge tone={SUPPORT_STATUS[c.status].tone}>{SUPPORT_STATUS[c.status].label}</Badge>{c.offerHuman && c.status === "bot" && <Badge tone="warning">Çözülemedi</Badge>}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {open && <ChatView data={open} listHref={list} />}
      </div>
    </div>
  );
}

function ChatView({ data: { chat, messages }, listHref }: { data: NonNullable<Awaited<ReturnType<typeof getChat>>>; listHref: string }) {
  const lastQuestion = messages.filter((m) => m.role === "visitor").at(-1)?.body ?? "";
  const lastHuman = messages.filter((m) => m.role === "human").at(-1)?.body;
  const st = SUPPORT_STATUS[chat.status];
  return (
    <Card className="min-w-0 overflow-hidden">
      <header className="space-y-1 border-b border-line px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link href={listHref} scroll={false} className="flex items-center gap-1 text-sm font-semibold text-brand hover:underline"><Icon name="ChevronLeft" className="size-4" /> Listeye dön</Link>
          {chat.status !== "closed" && <form action={closeChat}><input type="hidden" name="id" value={chat.id} /><button className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold text-plum hover:bg-powder-50"><Icon name="Check" className="size-4" /> Çözüldü, kapat</button></form>}
        </div>
        <h2 className="flex flex-wrap items-center gap-2 text-lg font-semibold">{chat.name ?? "Ziyaretçi"} <Badge tone={st.tone}>{st.label}</Badge></h2>
        <p className="text-[13px] break-words text-muted">{[WHO[chat.visitorType], chat.email, chat.page && `Yazdığı sayfa: ${chat.page}`, when(chat.createdAt)].filter(Boolean).join(" · ")}</p>
      </header>
      <ol className="space-y-3 px-4 py-5 sm:px-6">
        {messages.map((m) => (
          <li key={m.id} className={cn("max-w-[85%]", m.role !== "visitor" && "ml-auto")}>
            <p className={cn("w-fit rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed break-words whitespace-pre-line", m.role === "visitor" ? "rounded-bl-md bg-stone-100" : m.role === "human" ? "ml-auto rounded-br-md bg-plum text-white" : "ml-auto rounded-br-md bg-powder-50 ring-1 ring-powder")}>{m.body}</p>
            <p className={cn("mt-1 text-xs text-muted", m.role !== "visitor" && "text-right")}>
              {m.role === "human" ? "Siz" : m.role === "bot" ? "Asistan" : "Yazan"} · {when(m.createdAt)}{m.emailedAt && " · e-postayla da gönderildi"}{m.helpful === true && " · işe yaradı"}{m.helpful === false && " · işe yaramadı"}
            </p>
          </li>
        ))}
      </ol>
      <ReplyForm key={chat.id} id={chat.id} hint={chat.email ? "Kişi sitede değilse yanıt e-postayla da gider." : "Kişi e-posta bırakmadı; yanıtı yalnızca sohbet penceresinde görür."} />
      {lastQuestion && (
        <details className="border-t border-line px-4 py-4 sm:px-6">
          <summary className="cursor-pointer text-sm font-semibold text-plum">Bu yanıtı asistana öğret</summary>
          <ActionForm key={messages.length} action={saveSupportEntry} keepValues className="mt-4 space-y-3">
            <p className="text-[13px] text-muted">Aynı soru yeniden gelirse asistan bu yanıtı kullanır. Kişisel bilgi yazmayın.</p>
            <Field label="Soru" name="soru"><Input name="soru" defaultValue={lastQuestion.slice(0, 300)} maxLength={300} /></Field>
            <Field label="Yanıt" name="cevap"><Textarea name="cevap" rows={4} defaultValue={lastHuman?.slice(0, 1500)} maxLength={1500} /></Field>
            <FormAlert />
            <div className="flex flex-wrap gap-2"><SubmitButton size="sm">Öğret</SubmitButton><ButtonLink href={`${DESK}/bilgi`} variant="ghost" size="sm">Bilgi bankasını aç</ButtonLink></div>
          </ActionForm>
        </details>
      )}
    </Card>
  );
}
