import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { Composer, type ComposerProps } from "@/components/mail/composer";
import { MailHeader } from "@/components/mail/header";
import { Card } from "@/components/ui/card";
import { db } from "@/db";
import * as s from "@/db/schema";
import { formatDate } from "@/lib/dates";
import { displayName, forwardSubject, parseAddressList } from "@/lib/mail-center";
import { requireAdmin } from "@/server/authz";
import { getMailSettings } from "@/server/mailbox/settings";
import { listTemplates, mailContacts } from "@/server/queries/mailbox";

export const metadata = { title: "Yeni e-posta | E-posta Merkezi" };
export const dynamic = "force-dynamic";
const isId = (v: unknown): v is string => typeof v === "string" && /^[0-9a-f-]{36}$/i.test(v);

export default async function NewMail({ searchParams }: { searchParams: Promise<{ taslak?: string; ilet?: string; kime?: string }> }) {
  await requireAdmin("admin.mail.manage");
  const sp = await searchParams;
  let draft: ComposerProps["draft"] = null;
  let initial: ComposerProps["initial"] = { to: typeof sp.kime === "string" ? parseAddressList(sp.kime).list.map((a) => a.email).join(", ") : "" };
  let carried: ComposerProps["carried"] = [];
  if (isId(sp.taslak)) {
    const [d] = await db.select().from(s.mailDrafts).where(eq(s.mailDrafts.id, sp.taslak)).limit(1);
    if (!d) redirect("/yonetim/e-posta?klasor=taslaklar");
    if (d.threadId) redirect(`/yonetim/e-posta?k=${d.threadId}#yanit`);
    draft = { id: d.id, to: d.toText, cc: d.ccText, subject: d.subject, body: d.body };
  } else if (isId(sp.ilet)) {
    const [m] = await db.select().from(s.mailMessages).where(eq(s.mailMessages.id, sp.ilet)).limit(1);
    if (m) {
      const head = ["---------- İletilen e-posta ----------", `Gönderen: ${m.fromName ? `${m.fromName} (${m.fromEmail})` : m.fromEmail}`, `Tarih: ${formatDate(m.createdAt, { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })}`, `Konu: ${m.subject}`, `Kime: ${m.toList.map(displayName).join(", ") || m.mailbox}`];
      initial = { subject: forwardSubject(m.subject), body: `\n\n${head.join("\n")}\n\n${m.bodyText}`.slice(0, 90_000) };
      carried = (await db.select().from(s.mailAttachments).where(eq(s.mailAttachments.messageId, m.id))).map((a) => ({ id: a.id, name: a.filename, size: a.sizeBytes }));
    }
  }
  const [templates, contacts, settings] = [await listTemplates(), await mailContacts(), await getMailSettings()];
  return (
    <div className="mx-auto max-w-[900px] space-y-5">
      <MailHeader back />
      <Card className="p-4 sm:p-6">
        <h2 className="mb-4 text-xl font-semibold">{isId(sp.ilet) ? "E-postayı ilet" : "Yeni e-posta"}</h2>
        <Composer key={sp.taslak ?? sp.ilet ?? "yeni"} draft={draft} initial={initial} carried={carried} contacts={contacts} templates={templates} signature={settings.signature} />
      </Card>
    </div>
  );
}
