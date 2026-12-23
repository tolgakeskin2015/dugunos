import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { ActionForm, FormAlert, SubmitButton } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";
import { MAILBOX, displayName, formatAddress, formatBytes, replySubject, type MailAddress, type MailSettings } from "@/lib/mail-center";
import { retryMailMessage } from "@/server/actions/mailbox";
import type { MailThreadDetail } from "@/server/queries/mailbox";
import { Composer } from "./composer";
import { MailBody } from "./mail-body";
import { MarkRead } from "./mark-read";
import { ThreadActions } from "./thread-actions";

type Message = MailThreadDetail["messages"][number];
const when = (d: Date) => formatDate(d, { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
const names = (l: MailAddress[]) => l.map(displayName).join(", ");

function replyDefaults(messages: Message[]) {
  const lastIn = messages.filter((m) => m.direction === "in").at(-1);
  if (!lastIn) return { to: (messages.at(-1)?.toList ?? []).map(formatAddress).join(", "), others: "" };
  const target = lastIn.replyTo ?? lastIn.fromEmail;
  const others = [...lastIn.toList, ...lastIn.ccList].filter((a) => a.email !== target && a.email !== lastIn.fromEmail && !a.email.endsWith("@dugunos.com"));
  return { to: target === lastIn.fromEmail ? formatAddress({ email: target, name: lastIn.fromName ?? undefined }) : target, others: others.map((a) => a.email).join(", ") };
}

export function ThreadView({ data, listHref, templates, settings }: { data: MailThreadDetail; listHref: string; templates: { id: string; title: string; body: string }[]; settings: MailSettings }) {
  const { thread, messages, draft } = data;
  const reply = replyDefaults(messages);
  const latest = messages.at(-1);
  return (
    <article>
      <MarkRead key={thread.id} id={thread.id} unread={thread.unread} />
      <header className="border-b border-line px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link href={listHref} scroll={false} className="flex items-center gap-1 text-sm font-semibold text-brand hover:underline"><Icon name="ChevronLeft" className="size-4" /> Listeye dön</Link>
          <ThreadActions id={thread.id} folder={thread.folder} starred={thread.starred} listHref={listHref} />
        </div>
        <h2 className="mt-1 text-xl font-semibold break-words text-ink">{thread.subject}</h2>
      </header>
      <div className="divide-y divide-line">
        {messages.map((m) => <MessageItem key={m.id} m={m} open={m.id === latest?.id || m.status === "failed"} />)}
      </div>
      <section id="yanit" className="border-t border-line bg-ivory px-4 py-5 sm:px-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-[17px] font-semibold">Yanıtla</h3>
          {latest && <ButtonLink href={`/yonetim/e-posta/yeni?ilet=${latest.id}`} variant="ghost" size="sm"><Icon name="Forward" className="size-4" /> Başkasına ilet</ButtonLink>}
        </div>
        <Composer key={thread.id} threadId={thread.id} draft={draft && { id: draft.id, to: draft.toText, cc: draft.ccText, subject: draft.subject, body: draft.body, ai: draft.ai }} initial={{ to: reply.to, subject: replySubject(thread.subject) }} others={reply.others} templates={templates} signature={settings.signature} />
      </section>
    </article>
  );
}

function MessageItem({ m, open }: { m: Message; open: boolean }) {
  const out = m.direction === "out";
  const who = out ? "DüğünOS" : (m.fromName ?? m.fromEmail);
  const files = m.files.filter((f) => !f.contentId || !m.bodyHtml?.includes(f.contentId));
  const cids = Object.fromEntries(m.files.filter((f) => f.contentId).map((f) => [f.contentId!, f.id]));
  return (
    <details open={open} className="group px-4 sm:px-6">
      <summary className="flex cursor-pointer list-none items-center gap-3 py-4">
        <span className={`grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold ${out ? "brand-gradient text-white" : "bg-plum text-white"}`} aria-hidden>{who.slice(0, 1).toLocaleUpperCase("tr")}</span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2">
            <span className="truncate text-sm font-semibold">{who}</span>
            {!out && <span className="truncate text-[13px] text-muted">{m.fromEmail}</span>}
            {m.status === "failed" && <Badge tone="danger">Gönderilemedi</Badge>}
            {m.status === "sending" && <Badge tone="warning">Gönderiliyor</Badge>}
          </span>
          <span className="block truncate text-[13px] text-muted">
            Kime: {names(m.toList) || m.mailbox}{m.ccList.length > 0 && ` · Bilgi: ${names(m.ccList)}`}{out && m.sender && ` · Yazan: ${m.sender}`}
          </span>
        </span>
        <span className="shrink-0 text-right text-xs text-muted">{when(m.createdAt)}</span>
      </summary>
      <div className="pb-5 sm:pl-[52px]">
        {m.authFailed && (
          <div className="mb-3 flex gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[13px] text-amber-800">
            <Icon name="TriangleAlert" className="size-4 shrink-0" />
            <span>Bu e-postanın gerçekten {m.fromEmail.split("@")[1]} adresinden geldiği doğrulanamadı. Bağlantılara tıklamadan ve ödeme bilgisi paylaşmadan önce göndereni başka yoldan teyit edin.</span>
          </div>
        )}
        {m.replyTo && m.replyTo !== m.fromEmail && <p className="mb-3 text-[13px] text-muted">Yanıtlar şu adrese gider: <strong className="text-ink">{m.replyTo}</strong></p>}
        <MailBody text={m.bodyText} html={m.bodyHtml} cids={cids} />
        {files.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {files.map((f) => (
              <li key={f.id} className="max-w-full">
                <a href={`/api/v1/eposta/ek/${f.id}`} download={f.filename} className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-[13px] hover:border-brand">
                  <Icon name="Download" className="size-4 shrink-0 text-brand" />
                  <span className="min-w-0 truncate font-medium">{f.filename}</span>
                  <span className="shrink-0 text-muted">{formatBytes(f.sizeBytes)}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        {m.status === "failed" && (
          <ActionForm action={retryMailMessage} className="mt-4 space-y-3">
            <input type="hidden" name="id" value={m.id} />
            <p className="text-sm text-red-700">{m.error}</p>
            <FormAlert />
            <SubmitButton size="sm" variant="outline" pendingText="Gönderiliyor…">Yeniden gönder</SubmitButton>
          </ActionForm>
        )}
        {!out && m.mailbox !== MAILBOX && <p className="mt-3 text-xs text-muted">Geldiği adres: {m.mailbox}</p>}
      </div>
    </details>
  );
}
