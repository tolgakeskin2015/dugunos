import Link from "next/link";
import { asc, and, count, desc, eq, inArray, type SQL } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ActionForm, Field, FormAlert, Input, SubmitButton, Textarea } from "@/components/ui/form";
import { Pager, pageOf } from "@/components/ui/pager";
import { formatDate, formatTime } from "@/lib/dates";
import { answerTicket, eraseUserData } from "@/server/actions/admin";
import { requireAdmin } from "@/server/authz";
import { ERASE_DEADLINE_DAYS } from "@/server/privacy";

export const metadata = { title: "Şikâyet ve Destek" };
const KIND: Record<string, string> = { mesaj_bildirimi: "Mesaj bildirimi", destek: "Destek", sikayet: "Şikâyet", uyusmazlik: "Uyuşmazlık", ilan_bildirimi: "İlan bildirimi", kvkk_talebi: "KVKK talebi", firma_bildirimi: "Firma bildirimi", itiraz: "Karar itirazı" };
const STATUS = { open: ["Açık", "warning"], in_progress: ["İşlemde", "brand"], resolved: ["Çözüldü", "success"], closed: ["Kapandı", "neutral"] } as const;
type Status = keyof typeof STATUS;
const OPEN: Status[] = ["open", "in_progress"];
const DONE: Status[] = ["resolved", "closed"];
const SIZE = 30;

export default async function SupportAdmin({ searchParams }: { searchParams: Promise<{ liste?: string; talep?: string; sayfa?: string }> }) {
  const { perms } = await requireAdmin("admin.support.manage");
  const { liste, talep, sayfa } = await searchParams;
  const one = /^[0-9a-f-]{36}$/i.test(talep ?? "") ? talep! : null;
  const done = liste === "sonuclanan";
  const page = pageOf(sayfa);
  const where: SQL = one ? eq(s.supportTickets.id, one) : inArray(s.supportTickets.status, done ? DONE : OPEN);
  const [{ n: total }] = await db.select({ n: count() }).from(s.supportTickets).where(where);
  const list = await db
    .select({ t: s.supportTickets, business: s.businesses.displayName, first: s.userProfiles.firstName, last: s.userProfiles.lastName, email: s.users.email, userStatus: s.users.status })
    .from(s.supportTickets)
    .innerJoin(s.users, eq(s.users.id, s.supportTickets.openedBy))
    .leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.users.id))
    .leftJoin(s.businesses, eq(s.businesses.id, s.supportTickets.businessId))
    .where(where)
    // Açık taleplerde en eskisi üstte: yasal süresi önce dolan odur
    .orderBy(done ? desc(s.supportTickets.createdAt) : asc(s.supportTickets.createdAt))
    .limit(SIZE)
    .offset((page - 1) * SIZE);
  const log = list.length
    ? await db.select({ id: s.auditLogs.id, ticket: s.auditLogs.entityId, action: s.auditLogs.action, metadata: s.auditLogs.metadata, at: s.auditLogs.createdAt, by: s.userProfiles.firstName }).from(s.auditLogs).leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.auditLogs.actorUserId)).where(and(eq(s.auditLogs.entityType, "support_ticket"), inArray(s.auditLogs.entityId, list.map((x) => x.t.id)))).orderBy(asc(s.auditLogs.createdAt))
    : [];
  const tab = (href: string, text: string, on: boolean) => <Link href={href} aria-current={on ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm font-semibold ${on ? "bg-brand text-white" : "bg-white ring-1 ring-line hover:bg-powder-50"}`}>{text}</Link>;
  return (
    <div className="mx-auto max-w-[1100px] space-y-5">
      <h1 className="font-display text-3xl font-semibold text-plum">Şikâyet ve Destek</h1>
      <p className="text-sm text-muted">Yazdığınız yanıt, talebi açan kişiye bildirim ve e-posta olarak gider. KVKK talepleri (hesap ve veri silme) en geç {ERASE_DEADLINE_DAYS} gün içinde sonuçlandırılmalıdır.</p>
      <div className="flex flex-wrap gap-2">{tab("/yonetim/destek", "Bekleyen", !done && !one)}{tab("/yonetim/destek?liste=sonuclanan", "Sonuçlanan", done && !one)}{one && tab("#", "Seçilen talep", true)}</div>
      {list.length === 0 ? <Card><EmptyState icon="Inbox" title={done ? "Sonuçlanan talep yok" : "Bekleyen talep yok"} /></Card> : (
        <ul className="space-y-4">
          {list.map(({ t, business, first, last, email, userStatus }) => {
            const status = (t.status in STATUS ? t.status : "open") as Status;
            const [l, tone] = STATUS[status];
            const open = OPEN.includes(status);
            const erase = t.kind === "kvkk_talebi" && userStatus === "deleted" && !email.endsWith("@silindi.invalid");
            const left = ERASE_DEADLINE_DAYS - Math.floor((new Date().getTime() - t.createdAt.getTime()) / 864e5);
            return (
              <li key={t.id}>
                <Card className="space-y-3 p-5">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <Badge tone={t.kind === "kvkk_talebi" || t.kind === "firma_bildirimi" ? "danger" : "neutral"}>{KIND[t.kind] ?? t.kind}</Badge>
                    <span className="font-semibold">{t.subject}</span>
                    <Badge className="ml-auto" tone={tone}>{l}</Badge>
                  </div>
                  <p className="text-xs text-muted">
                    {[first, last].filter(Boolean).join(" ") || "Üye"} · {formatDate(t.createdAt)} {formatTime(t.createdAt)}
                    {business && t.businessId && <> · Firma: {perms.has("admin.businesses.manage") ? <Link href={`/yonetim/isletmeler/${t.businessId}`} className="font-semibold text-brand hover:underline">{business}</Link> : business}</>}
                    {erase && <span className={left <= 7 ? "font-semibold text-red-700" : ""}> · {left > 0 ? `Yasal süre: ${left} gün kaldı` : "Yasal süre doldu"}</span>}
                  </p>
                  <p className="text-sm break-words whitespace-pre-line">{t.body}</p>
                  {log.some((x) => x.ticket === t.id) && (
                    <ul className="space-y-2 border-l-2 border-powder pl-3 text-sm">
                      {log.filter((x) => x.ticket === t.id).map((x) => (
                        <li key={x.id}>
                          <span className="text-xs text-muted">{x.by ?? "Yönetici"} · {STATUS[x.action.slice(7) as Status]?.[0] ?? x.action} · {formatDate(x.at, { day: "numeric", month: "short" })} {formatTime(x.at)}</span>
                          {typeof x.metadata.note === "string" && <p className="break-words whitespace-pre-line">{x.metadata.note}</p>}
                        </li>
                      ))}
                    </ul>
                  )}
                  {erase ? (
                    perms.has("admin.sensitive.view") ? (
                      <ActionForm action={eraseUserData} className="space-y-3 rounded-xl border border-red-200 bg-red-50/60 p-4">
                        <input type="hidden" name="userId" value={t.openedBy} />
                        <p className="text-sm">Bu işlem adı, e-postayı, telefonu, fotoğrafları, planı, misafir listesini ve bildirimleri kalıcı olarak siler, <strong>geri alınamaz</strong>. Rezervasyon, sözleşme, ödeme ve yorum kayıtları isimsiz kalır. Eşin hesabı açıksa ortak plan silinmez.</p>
                        <Field label="Onaylamak için SİL yazın" name="onay"><Input id={`onay-${t.id}`} name="onay" autoComplete="off" className="max-w-40 bg-white" /></Field>
                        <FormAlert />
                        <SubmitButton variant="danger" size="sm" pendingText="Siliniyor…">Kişisel verileri kalıcı sil</SubmitButton>
                      </ActionForm>
                    ) : <p className="text-sm text-muted">Veri silme yetkisi yalnızca Süper Yöneticidedir.</p>
                  ) : (
                    <ActionForm action={answerTicket} className="space-y-3 border-t border-line pt-3">
                      <input type="hidden" name="id" value={t.id} />
                      <Field label={open ? "Yanıtınız" : "Ek not"} name="note" hint="Talebi açan kişi görür"><Textarea id={`note-${t.id}`} name="note" rows={3} maxLength={2000} /></Field>
                      <div className="flex flex-wrap items-center gap-2">
                        <select name="status" aria-label="Talebin durumu" defaultValue={open ? "resolved" : status} className="h-10 rounded-full border border-line bg-white px-4 text-sm">
                          {(Object.keys(STATUS) as Status[]).map((k) => <option key={k} value={k}>{STATUS[k][0]}</option>)}
                        </select>
                        <SubmitButton size="sm">Kaydet ve bildir</SubmitButton>
                      </div>
                      <FormAlert />
                    </ActionForm>
                  )}
                </Card>
              </li>
            );
          })}
        </ul>
      )}
      <Pager page={page} size={SIZE} total={total} params={{ liste }} />
    </div>
  );
}
