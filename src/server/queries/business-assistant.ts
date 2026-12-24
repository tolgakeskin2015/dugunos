import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import type { BusinessContext } from "@/server/authz";

/**
 * İşletme Asistanı: ücretli yapay zekâ kullanmadan, yalnızca işletmenin kendi kayıtlarından
 * "bugün ne yapmalıyım" önerileri üretir. Fiyat, tahmin veya rakip verisi uydurmaz.
 */
export type Insight = { key: string; tone: "urgent" | "money" | "growth" | "profile"; icon: string; title: string; text: string; href: string; cta: string };

const TZ = "Europe/Istanbul";

export async function businessInsights(ctx: BusinessContext): Promise<Insight[]> {
  const id = ctx.businessId;
  const [r] = await db.execute<Record<string, unknown>>(sql`
    select
      (select count(*) from tenders t join requests q on q.id = t.request_id where t.business_id = ${id} and t.status = 'invited' and q.status = 'open')::int as open_tenders,
      (select min(t.notified_at) from tenders t join requests q on q.id = t.request_id where t.business_id = ${id} and t.status = 'invited' and q.status = 'open') as oldest_tender,
      (select count(*) from bids b join requests q on q.id = b.request_id where b.business_id = ${id} and b.status = 'submitted' and q.status = 'open' and b.submitted_at < now() - interval '3 days')::int as follow_ups,
      (select count(*) from reservations where business_id = ${id} and status = 'pending')::int as pending_res,
      (select count(*) from reservations where business_id = ${id} and status = 'awaiting_deposit' and updated_at < now() - interval '3 days')::int as stale_deposit,
      (select count(*) from reservations rr where rr.business_id = ${id} and rr.status in ('confirmed','completed') and rr.starts_at < now() and rr.total_amount is not null
        and rr.total_amount > coalesce((select sum(case when p.kind = 'refund' then -p.amount else p.amount end) from payments p where p.reservation_id = rr.id), 0))::int as unpaid_past,
      (select coalesce(sum(rr.total_amount - coalesce((select sum(case when p.kind = 'refund' then -p.amount else p.amount end) from payments p where p.reservation_id = rr.id), 0)), 0)
        from reservations rr where rr.business_id = ${id} and rr.status in ('confirmed','completed') and rr.starts_at < now() and rr.total_amount is not null) as unpaid_amount,
      (select count(*) from business_tasks where business_id = ${id} and status <> 'done' and due_at < now())::int as late_tasks,
      (select count(*) from contracts where business_id = ${id} and status = 'sent' and updated_at < now() - interval '5 days')::int as stale_contracts,
      (select count(*) from business_partnerships where partner_business_id = ${id} and status = 'pending')::int as partner_requests,
      (select count(*) from reviews where business_id = ${id} and status = 'published' and business_reply is null)::int as unreplied_reviews,
      (select count(*) from services where business_id = ${id} and status = 'active')::int as services,
      (select count(*) from packages where owner_business_id = ${id} and status = 'active')::int as packages,
      (select count(*) from media_assets where business_id = ${id} and purpose = 'gallery' and deleted_at is null)::int as gallery,
      (select count(*) from business_deals where business_id = ${id} and status = 'active' and valid_until >= (now() at time zone ${TZ})::date)::int as live_deals,
      (select count(*) from (
        select d::date as day from generate_series((now() at time zone ${TZ})::date + 1, (now() at time zone ${TZ})::date + 56, interval '1 day') d
        where extract(isodow from d) = 6
          and not exists (select 1 from reservations x where x.business_id = ${id} and x.status <> 'cancelled' and (x.starts_at at time zone ${TZ})::date = d::date)
      ) s)::int as free_saturdays`);
  const n = (k: string) => Number(r?.[k] ?? 0);
  const out: Insight[] = [];
  const b = ctx.business;

  if (n("open_tenders") > 0) {
    const oldest = r.oldest_tender ? Math.floor((Date.now() - new Date(String(r.oldest_tender)).getTime()) / 3600_000) : 0;
    out.push({ key: "tenders", tone: "urgent", icon: "Gavel", title: `${n("open_tenders")} teklif talebi yanıt bekliyor`, text: `En eskisi ${oldest < 24 ? `${Math.max(oldest, 1)} saat` : `${Math.floor(oldest / 24)} gün`} önce geldi. Hızlı yanıt veren işletmeler arama sonuçlarında “genellikle X saatte teklif verir” etiketi alır; talep ekranındaki teklif taslağıyla dakikalar içinde yanıtlayabilirsiniz.`, href: "/isletme/teklifler", cta: "Taleplere git" });
  }
  if (n("pending_res") > 0) out.push({ key: "pending", tone: "urgent", icon: "CalendarCheck", title: `${n("pending_res")} rezervasyon onayınızı bekliyor`, text: "Çift teklifinizi kabul etti. Onaylayın ya da kapora isteyin; bekleyen rezervasyon takviminizde tarihi tutar.", href: "/isletme/takvim#bekleyen", cta: "Rezervasyonlara git" });
  if (n("follow_ups") > 0) out.push({ key: "followups", tone: "urgent", icon: "Send", title: `${n("follow_ups")} teklif takip mesajı bekliyor`, text: "Teklif göndereli 3 günden fazla oldu, çift henüz karar vermedi. Kısa ve nazik bir takip mesajı kararı hızlandırır.", href: "/isletme/teklifler?sekme=teklif", cta: "Takip et" });
  if (n("partner_requests") > 0) out.push({ key: "partners", tone: "growth", icon: "Handshake", title: `${n("partner_requests")} iş ortaklığı talebi var`, text: "Bir işletme size ortaklık önerdi. Kabul ederseniz iki profilde de “Birlikte çalıştığı işletmeler” olarak görünürsünüz.", href: "/isletme/is-ortaklari", cta: "Talebi incele" });
  if (n("unpaid_past") > 0) out.push({ key: "unpaid", tone: "money", icon: "Wallet", title: `${n("unpaid_past")} geçmiş etkinliğin tahsilatı tamamlanmamış`, text: `Kayıtlarınıza göre toplam ${formatShort(n("unpaid_amount"))} alacak görünüyor. Tahsil ettiyseniz kaydedin, etmediyseniz müşterinize hatırlatın.`, href: "/isletme/finans", cta: "Finansa git" });
  if (n("stale_deposit") > 0) out.push({ key: "deposit", tone: "money", icon: "Hourglass", title: `${n("stale_deposit")} rezervasyonda kapora 3 günden fazladır bekleniyor`, text: "Kaporayı aldıysanız rezervasyonu kesinleştirin; almadıysanız çifte mesajla hatırlatın.", href: "/isletme/takvim#bekleyen", cta: "Kontrol et" });
  if (n("stale_contracts") > 0) out.push({ key: "contracts", tone: "money", icon: "ScrollText", title: `${n("stale_contracts")} sözleşme 5 günden fazladır onay bekliyor`, text: "Çift henüz onaylamadı. Takılan bir madde olup olmadığını mesajla sorabilirsiniz.", href: "/isletme/belgeler#sozlesmeler", cta: "Sözleşmeler" });
  if (n("late_tasks") > 0) out.push({ key: "tasks", tone: "urgent", icon: "ClipboardList", title: `${n("late_tasks")} görevin tarihi geçti`, text: "Tamamlandıysa işaretleyin, değilse ekibinizden birine atayın.", href: "/isletme/operasyon", cta: "Görevler" });
  if (n("unreplied_reviews") > 0) out.push({ key: "reviews", tone: "growth", icon: "Star", title: `${n("unreplied_reviews")} değerlendirme yanıtınızı bekliyor`, text: "Değerlendirmelere teşekkür ve açıklama yazmak, profilinizi inceleyen çiftlere güven verir.", href: "/isletme/yorumlar", cta: "Yanıtla" });
  if (n("free_saturdays") >= 3 && n("live_deals") === 0) out.push({ key: "saturdays", tone: "growth", icon: "Megaphone", title: `Önümüzdeki 8 haftada ${n("free_saturdays")} cumartesiniz boş`, text: "Boş tarihler için süreli bir kampanya açın; kampanyalar profilinizde ve Kampanyalar sayfasında görünür.", href: "/isletme/pazarlama", cta: "Kampanya aç" });
  if (n("services") === 0 && n("packages") === 0) out.push({ key: "catalog", tone: "profile", icon: "Package", title: "Hizmet ve fiyatlarınızı ekleyin", text: "Fiyat bilgisi olan işletmeler arama sonuçlarında “başlayan fiyat” ile görünür; çiftler fiyat göremediği işletmeyi çoğu zaman geçer.", href: "/isletme/urunler", cta: "Hizmet ekle" });
  if (n("gallery") < 4) out.push({ key: "gallery", tone: "profile", icon: "Image", title: "Galerinize fotoğraf ekleyin", text: `Profilinizde ${n("gallery")} fotoğraf var. Kendi çalışmalarınızdan en az 6–8 fotoğraf, profilinizi çok daha ikna edici yapar.`, href: "/isletme/ayarlar", cta: "Fotoğraf ekle" });
  if (!b.description || b.description.length < 120) out.push({ key: "about", tone: "profile", icon: "PenLine", title: "Tanıtım metninizi güçlendirin", text: "Neler sunduğunuzu, kapasitenizi ve sizi farklı kılanı birkaç cümleyle yazın. Kısa veya boş metin aramalarda geride kalır.", href: "/isletme/ayarlar", cta: "Düzenle" });
  if (!b.autoReplyEnabled) out.push({ key: "autoreply", tone: "profile", icon: "MessageSquare", title: "Otomatik karşılamayı açın", text: "Yeni talep geldiğinde çifte sizin adınıza kısa bir karşılama mesajı gider; siz teklif hazırlarken çift beklemez.", href: "/isletme/mesajlar#otomatik-karsilama", cta: "Aç" });
  if (b.styleTags.length === 0) out.push({ key: "style", tone: "profile", icon: "Palette", title: "Tarzınızı seçin", text: "Stil testini çözen çiftlere tarzı uyan işletmeler önerilir.", href: "/isletme/ayarlar#tarz", cta: "Tarz seç" });
  return out;
}

function formatShort(kurus: number) {
  return new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(kurus / 100);
}
