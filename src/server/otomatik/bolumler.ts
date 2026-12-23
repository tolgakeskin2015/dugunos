import "server-only";
import { and, count, eq, gte, inArray, isNull, lt, sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import type { ReportLine, ReportTodo } from "@/lib/daily-report";
import { formatTRY } from "@/lib/money";
import { sourceLabel } from "@/lib/traffic";
import { monthTotals, openWork } from "@/server/queries/accounting";
import { unreadMailCount } from "@/server/queries/mailbox";
import { autoInviteStats } from "@/server/auto-invite";
import { supportSummary } from "@/server/support/chat";
import { addDays, firstTrafficDay, linksWithResults, trafficByCampaign, trafficBySource, trafficTotals } from "./traffic";

/** Özetin anlattığı gün: Türkiye saatiyle [from, to) */
export type SectionCtx = { day: string; from: Date; to: Date };
export type Section = {
  key: string;
  title: string;
  icon: string;
  href: string;
  /** Satır yoksa bölüm özette görünmez. */
  build(ctx: SectionCtx): Promise<{ lines: ReportLine[]; todos?: ReportTodo[] }>;
};

const n = (v: number) => v.toLocaleString("tr-TR");
const members = (t: { couples: number; businesses: number }) => [t.couples && `${n(t.couples)} çift`, t.businesses && `${n(t.businesses)} firma`].filter(Boolean).join(", ");

const ziyaret: Section = {
  key: "ziyaret",
  title: "Ziyaret ve üyelik",
  icon: "TrendingUp",
  href: "/yonetim/otomatik/ziyaretler",
  async build({ day }) {
    const first = await firstTrafficDay();
    if (!first || first > day) return { lines: [{ text: "Sayım yeni başladı, ilk tam gün yarınki özette görünecek." }] };
    const t = await trafficTotals(day, day);
    const lines: ReportLine[] = [];
    const span = Math.min(7, Math.round((Date.parse(day) - Date.parse(first)) / 864e5));
    let compare = "";
    let tone: ReportLine["tone"];
    if (span >= 3) {
      const avg = Math.round((await trafficTotals(addDays(day, -span), addDays(day, -1))).visits / span);
      compare = ` (önceki ${span} günün ortalaması ${n(avg)})`;
      if (avg >= 20) tone = t.visits >= avg * 1.3 ? "good" : t.visits <= avg * 0.6 ? "bad" : undefined;
    }
    lines.push({ text: `${n(t.visits)} ziyaret${compare}.`, tone });
    lines.push(t.couples + t.businesses ? { text: `Yeni üye: ${members(t)}.`, tone: "good" } : { text: "Yeni üye olmadı." });
    const sources = await trafficBySource(day, day);
    const top = [...sources].sort((a, b) => b.visits - a.visits).filter((r) => r.visits > 0).slice(0, 3);
    if (top.length) lines.push({ text: `En çok ziyaret: ${top.map((r) => `${sourceLabel(r.source)}${r.medium === "reklam" ? " reklamı" : ""} ${n(r.visits)}`).join(", ")}.` });
    for (const c of (await trafficByCampaign(day, day)).filter((r) => r.couples + r.businesses > 0).slice(0, 3)) lines.push({ text: `Üye getiren: "${c.name}" (${sourceLabel(c.source)}), ${members(c)}.`, tone: "good" });
    return { lines };
  },
};

/** Bütçeye asla dokunmaz; yalnızca karşılaştırır ve öneri yazar. */
const reklam: Section = {
  key: "reklam",
  title: "Reklamlar",
  icon: "Megaphone",
  href: "/yonetim/otomatik/ziyaretler/baglantilar",
  async build() {
    const ads = (await linksWithResults()).filter((l) => l.medium === "reklam" && l.spent > 0);
    if (!ads.length) return { lines: [] };
    const lines: ReportLine[] = [{ text: `Yazdığınız toplam harcama ${formatTRY(ads.reduce((a, l) => a + l.spent, 0))}, gelen üye ${n(ads.reduce((a, l) => a + l.members, 0))}.` }];
    const best = ads.filter((l) => l.costPerMember !== null).sort((a, b) => a.costPerMember! - b.costPerMember!)[0];
    if (best) lines.push({ text: `En uygun reklam: "${best.name}", üye başına ${formatTRY(best.costPerMember)}.`, tone: "good" });
    const weak = ads.filter((l) => l.visits >= 100 && l.members === 0);
    return { lines, todos: weak.map((l) => ({ text: `"${l.name}" reklamı ${n(l.visits)} ziyaret getirdi ama üye getirmedi. Durdurmayı düşünün.`, href: "/yonetim/otomatik/ziyaretler/baglantilar" })) };
  },
};

const pazar: Section = {
  key: "pazaryeri",
  title: "Pazaryeri",
  icon: "Store",
  href: "/yonetim",
  async build({ from, to }) {
    const [req] = await db.select({ n: count() }).from(s.requests).where(and(gte(s.requests.createdAt, from), lt(s.requests.createdAt, to)));
    const [res] = await db.select({ n: count() }).from(s.reservations).where(and(gte(s.reservations.createdAt, from), lt(s.reservations.createdAt, to)));
    const [pending] = await db.select({ n: count() }).from(s.businesses).where(and(eq(s.businesses.status, "pending"), eq(s.businesses.isDemo, false)));
    const [disputed] = await db.select({ n: count() }).from(s.reservations).where(eq(s.reservations.status, "disputed"));
    const [reviews] = await db.select({ n: count() }).from(s.reviews).where(eq(s.reviews.status, "pending"));
    const todos: ReportTodo[] = [];
    if (pending.n) todos.push({ text: `${n(pending.n)} işletme onay bekliyor.`, href: "/yonetim/isletme-onaylari" });
    if (disputed.n) todos.push({ text: `${n(disputed.n)} rezervasyonda uyuşmazlık var.`, href: "/yonetim/rezervasyonlar" });
    if (reviews.n) todos.push({ text: `${n(reviews.n)} yorum denetim bekliyor.`, href: "/yonetim/yorumlar" });
    return { lines: [{ text: `${n(req.n)} teklif talebi, ${n(res.n)} yeni rezervasyon.` }], todos };
  },
};

const iletisim: Section = {
  key: "iletisim",
  title: "E-posta ve destek",
  icon: "Mail",
  href: "/yonetim/e-posta",
  async build() {
    const mail = await unreadMailCount();
    const [tickets] = await db.select({ n: count() }).from(s.supportTickets).where(inArray(s.supportTickets.status, ["open", "in_progress"]));
    const todos: ReportTodo[] = [];
    if (mail) todos.push({ text: `${n(mail)} okunmamış e-posta var.`, href: "/yonetim/e-posta" });
    if (tickets.n) todos.push({ text: `${n(tickets.n)} destek talebi açık.`, href: "/yonetim/destek" });
    return { lines: todos.length ? [] : [{ text: "Bekleyen e-posta ya da destek talebi yok." }], todos };
  },
};

const destek: Section = {
  key: "destek-hatti",
  title: "Destek hattı",
  icon: "MessageSquare",
  href: "/yonetim/destek-hatti",
  async build({ to }) {
    const d = await supportSummary(1, to);
    const lines: ReportLine[] = d.questions ? [{ text: `${n(d.questions)} soru geldi, asistan ${n(d.botAnswers)} yanıt verdi, ${n(d.handedOff)} sohbet size aktarıldı.` }] : [];
    if (d.bad) lines.push({ text: `${n(d.bad)} yanıt "işe yaramadı" olarak işaretlendi.`, tone: "bad" });
    return { lines, todos: d.waiting ? [{ text: `${n(d.waiting)} sohbet yanıtınızı bekliyor.`, href: "/yonetim/destek-hatti" }] : [] };
  },
};

const sosyal: Section = {
  key: "sosyal",
  title: "Sosyal medya",
  icon: "Share2",
  href: "/yonetim/sosyal-medya",
  async build({ from, to }) {
    const pubs = await db
      .select({ title: s.socialPosts.title, status: s.socialPublications.status })
      .from(s.socialPublications)
      .innerJoin(s.socialPosts, eq(s.socialPosts.id, s.socialPublications.postId))
      .where(sql`(${s.socialPublications.status} = 'published' and ${s.socialPublications.publishedAt} >= ${from.toISOString()} and ${s.socialPublications.publishedAt} < ${to.toISOString()}) or (${s.socialPublications.status} = 'failed' and ${s.socialPosts.status} = 'approved')`);
    const [drafts] = await db.select({ n: count() }).from(s.socialPosts).where(eq(s.socialPosts.status, "draft"));
    const done = pubs.filter((p) => p.status === "published");
    const failed = pubs.filter((p) => p.status === "failed");
    const todos: ReportTodo[] = [];
    if (failed.length) todos.push({ text: `${n(failed.length)} paylaşım yapılamadı.`, href: "/yonetim/sosyal-medya" });
    if (drafts.n) todos.push({ text: `${n(drafts.n)} gönderi onayınızı bekliyor.`, href: "/yonetim/sosyal-medya/icerikler?durum=taslak" });
    return { lines: [{ text: done.length ? `Paylaşıldı: ${[...new Set(done.map((p) => `"${p.title}"`))].join(", ")}.` : "Dün paylaşım yapılmadı." }], todos };
  },
};

const tanitim: Section = {
  key: "tanitim",
  title: "Firma davetleri",
  icon: "Send",
  href: "/yonetim/otomatik/tanitim",
  async build({ from, to }) {
    const v = s.vendorInvites;
    const sent = await db.$count(v, and(eq(v.source, "admin"), gte(v.emailSentAt, from), lt(v.emailSentAt, to)));
    const joined = await db.$count(v, and(gte(v.registeredAt, from), lt(v.registeredAt, to)));
    const st = await autoInviteStats();
    const check = st.unchecked + st.stale;
    const todos: ReportTodo[] = [];
    if (check) todos.push({ text: `${n(check)} firma adresi İYS denetimi bekliyor.`, href: "/yonetim/otomatik/tanitim" });
    if (st.unreported) todos.push({ text: `Davet almak istemeyen ${n(st.unreported)} adres İYS'ye bildirilmeli.`, href: "/yonetim/otomatik/tanitim" });
    if (!sent && !joined && !st.waiting) return { lines: [], todos };
    return { lines: [{ text: `${n(sent)} davet gönderildi, ${n(st.waiting)} davet sırada.` }, ...(joined ? [{ text: `Davetle gelen yeni firma: ${n(joined)}.`, tone: "good" as const }] : [])], todos };
  },
};

const saglik: Section = {
  key: "saglik",
  title: "Site sağlığı",
  icon: "Activity",
  href: "/yonetim/otomatik/gelisim",
  async build({ from }) {
    const e = await db.$count(s.systemErrors, and(isNull(s.systemErrors.resolvedAt), gte(s.systemErrors.lastSeenAt, from)));
    return { lines: [e ? { text: `Dünden bu yana ${n(e)} farklı hata görüldü. Haftalık bakımda ele alınır.`, tone: "bad" } : { text: "Hata görülmedi.", tone: "good" }] };
  },
};

const muhasebe: Section = {
  key: "muhasebe",
  title: "Muhasebe",
  icon: "Landmark",
  href: "/yonetim/muhasebe",
  async build({ day }) {
    const t = await monthTotals(day, addDays(day, 1));
    const w = await openWork(addDays(day, 1));
    const lines: ReportLine[] = [];
    if (t.income) lines.push({ text: `Gelen para ${formatTRY(t.income)}.`, tone: "good" });
    if (t.expense) lines.push({ text: `Giden para ${formatTRY(t.expense)}.` });
    if (t.invoices) lines.push({ text: `${n(t.invoices)} fatura kesildi.` });
    if (w.unpaidTotal) lines.push({ text: `Tahsil edilecek ${formatTRY(w.unpaidTotal)}.` });
    const todos: ReportTodo[] = [];
    if (w.failed) todos.push({ text: `${n(w.failed)} fatura kesilemedi.`, href: "/yonetim/muhasebe/faturalar?liste=taslak" });
    if (w.overdue) todos.push({ text: `${n(w.overdue)} faturanın ödeme günü geçti.`, href: "/yonetim/muhasebe/faturalar?liste=tahsilat" });
    if (w.unconfirmed) todos.push({ text: `${n(w.unconfirmed)} düzenli gider onayınızı bekliyor.`, href: "/yonetim/muhasebe/hareketler?durum=bekleyen" });
    if (w.drafts) todos.push({ text: `${n(w.drafts)} taslak fatura kesilmeyi bekliyor.`, href: "/yonetim/muhasebe/faturalar?liste=taslak" });
    return { lines, todos };
  },
};

/**
 * Sabah özetinin bölümleri, görünme sırasıyla. Yeni bir otomatik iş (destek hattı, muhasebe, tanıtım…)
 * kendi bölümünü buraya ekler. Bir bölüm hata verirse yalnızca o bölüm "okunamadı" yazar.
 */
export const SECTIONS: Section[] = [ziyaret, reklam, pazar, iletisim, destek, sosyal, tanitim, muhasebe, saglik];
