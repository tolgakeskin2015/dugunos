import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { requireBusiness } from "@/server/authz";
import { businessInsights, type Insight } from "@/server/queries/business-assistant";

export const metadata = { title: "İşletme Asistanı" };

const GROUPS: { tone: Insight["tone"]; title: string; icon: string }[] = [
  { tone: "urgent", title: "Hemen yapılacaklar", icon: "Zap" },
  { tone: "money", title: "Tahsilat ve sözleşmeler", icon: "Wallet" },
  { tone: "growth", title: "Daha çok müşteri için", icon: "TrendingUp" },
  { tone: "profile", title: "Profilinizi güçlendirin", icon: "Store" },
];

export default async function BusinessAssistantPage() {
  const ctx = await requireBusiness();
  const insights = await businessInsights(ctx);
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div>
        <h1 className="flex items-center gap-3 font-display text-3xl font-semibold text-plum"><Icon name="Sparkles" className="size-8 text-brand" />İşletme Asistanı</h1>
        <p className="mt-1 text-sm text-muted">Talepleriniz, rezervasyonlarınız, tahsilatlarınız ve profilinize bakarak bugün yapmanız gerekenleri sıralar. Yalnızca işletmenizin kendi kayıtlarını kullanır; fiyat veya tahmin uydurmaz, sizin adınıza işlem yapmaz.</p>
      </div>
      {insights.length === 0 ? (
        <Card className="flex items-center gap-4 p-6">
          <span className="grid size-12 place-items-center rounded-2xl bg-green-50"><Icon name="CheckCircle2" className="size-6 text-success" /></span>
          <div>
            <p className="font-semibold text-ink">Her şey yolunda</p>
            <p className="text-sm text-muted">Yanıt bekleyen talep, geciken tahsilat veya eksik profil bilgisi yok. Yeni bir şey çıktığında burada göreceksiniz.</p>
          </div>
        </Card>
      ) : (
        GROUPS.map((g) => {
          const list = insights.filter((i) => i.tone === g.tone);
          if (!list.length) return null;
          return (
            <section key={g.tone} className="space-y-3">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-ink"><Icon name={g.icon} className="size-5 text-brand" />{g.title} <span className="text-sm font-normal text-muted">({list.length})</span></h2>
              <div className="grid gap-3 md:grid-cols-2">
                {list.map((i) => (
                  <Card key={i.key} className={`flex flex-col p-5 ${g.tone === "urgent" ? "border-l-4 border-l-brand" : ""}`}>
                    <p className="flex items-start gap-2 font-semibold text-ink"><Icon name={i.icon} className="mt-0.5 size-5 shrink-0 text-brand" />{i.title}</p>
                    <p className="mt-1 flex-1 text-sm text-muted">{i.text}</p>
                    <Link href={i.href} className="mt-3 inline-flex items-center gap-1 self-start rounded-full bg-powder-50 px-3 py-1.5 text-sm font-semibold text-brand hover:bg-powder">{i.cta} <Icon name="ArrowRight" className="size-3.5" /></Link>
                  </Card>
                ))}
              </div>
            </section>
          );
        })
      )}
      <p className="text-xs text-muted">Öneriler her sayfa açılışında güncel kayıtlarınızdan yeniden hesaplanır.</p>
    </div>
  );
}
