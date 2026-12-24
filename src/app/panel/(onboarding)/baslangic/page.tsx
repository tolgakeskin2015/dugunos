import { CityDistrictFields } from "@/components/home/district-select";
import { ActionForm, Field, FormAlert, FormIncomplete, Input, Label, Select, SubmitButton, Textarea, inputClass } from "@/components/ui/form";
import { Icon } from "@/components/ui/icon";
import { BUDGET_RANGES, CONCEPTS, SERVICE_NEEDS } from "@/lib/wedding-options";
import { completeOnboarding } from "@/server/actions/couple";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { safeNext } from "@/lib/url";
import { db } from "@/db";
import * as s from "@/db/schema";
import { todayISO } from "@/lib/dates";
import { panelHref } from "@/lib/nav";
import { getCities } from "@/server/queries/public";
import { loadCoupleContext, requireViewer } from "@/server/authz";

export const metadata = { title: "İhtiyaç Analizi" };

type SP = { il?: string; ilce?: string; tarih?: string; butce?: string; misafir?: string; hizmet?: string | string[]; konsept?: string; next?: string };

function Q({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-soft)]">
      <legend className="sr-only">{title}</legend>
      <p className="mb-3 flex items-center gap-2 font-semibold text-ink">
        <span className="grid size-7 place-items-center rounded-full bg-powder-50 text-sm text-brand">{n}</span>
        {title}
      </p>
      {children}
    </fieldset>
  );
}

export default async function OnboardingPage({ searchParams }: { searchParams: Promise<SP> }) {
  const viewer = await requireViewer("/panel/baslangic");
  if (viewer.accountType !== "couple") redirect(panelHref(viewer));
  const sp = await searchParams;
  // Plan daha önce oluşturulduysa form kayıtlı bilgilerle açılır; boş formla kaydedip mevcut planı silmek mümkün olmasın
  const ctx = await loadCoupleContext(viewer);
  if (ctx?.projectId && ctx.role !== "partner") redirect("/panel?yetki=yok");
  const [saved] = ctx?.projectId
    ? await db.select({ p: s.weddingProjects, total: s.weddingBudgets.totalAmount }).from(s.weddingProjects).leftJoin(s.weddingBudgets, eq(s.weddingBudgets.projectId, s.weddingProjects.id)).where(eq(s.weddingProjects.id, ctx.projectId))
    : [];
  const partners = saved ? await db.select({ userId: s.coupleMembers.userId, name: s.userProfiles.firstName, role: s.coupleMembers.role }).from(s.coupleMembers).leftJoin(s.userProfiles, eq(s.userProfiles.userId, s.coupleMembers.userId)).where(eq(s.coupleMembers.coupleId, ctx!.coupleId)) : [];
  const joined = partners.find((m) => m.role === "partner" && m.userId !== viewer.id)?.name;
  const old = (saved?.p.needsAnalysis ?? {}) as { needs?: string[]; priorities?: string[]; myRole?: string; homeSetup?: string; trousseauNeeds?: string; honeymoon?: string; savings?: string };
  const partnerName = joined ?? (saved ? (ctx!.coupleName.split("&")[1] ?? "").trim() : "");
  const back = safeNext(sp.next, "");
  const cities = await getCities();
  // Planlayıcıdan gelen değerler: hizmetler tekrarlı ya da virgüllü, bütçe noktalı ya da düz yazılmış olabilir (parsePlanParams ile aynı kural)
  const preNeeds = (Array.isArray(sp.hizmet) ? sp.hizmet : sp.hizmet ? [sp.hizmet] : []).flatMap((x) => x.split(",")).map((x) => x.trim()).filter(Boolean);
  const budgetRaw = (sp.butce ?? "").replace(/[.\s₺]/g, "");
  const budgetFromUrl = /^\d{1,10}$/.test(budgetRaw) ? Number(budgetRaw).toLocaleString("tr-TR") : "";
  const budgetDefault = budgetFromUrl || (saved?.total ? (saved.total / 100).toLocaleString("tr-TR") : "");
  const needs = preNeeds.length ? preNeeds : saved ? (old.needs ?? []) : ["salon", "organizasyon", "gelinlik", "fotograf"];
  const concept = sp.konsept ?? saved?.p.concept ?? "";
  return (
    <>
      <div className="mb-8 flex items-start gap-4">
        <span className="brand-gradient grid size-12 shrink-0 place-items-center rounded-2xl text-white">
          <Icon name="Sparkles" className="size-6" />
        </span>
        <div>
          <h1 className="font-display text-3xl font-semibold text-plum">{saved ? "Düğün planınızı güncelleyin" : `Hoş geldiniz ${viewer.firstName}, planınızı birlikte oluşturalım`}</h1>
          <p className="mt-1 text-muted">
            {saved
              ? "Yalnızca değişen bilgileri düzeltin. Tarih değişirse hazır planlama adımlarının günleri de yenilenir; kendi eklediğiniz adımlar, harcamalar ve misafirler olduğu gibi kalır."
              : "Bu sorular kişisel evlilik planınızın temelini oluşturur: planlama adımları, kategori bazlı bütçe dağılımı ve önerilen hizmetler bu yanıtlara göre hazırlanır. Emin olmadığınız alanı boş bırakın; hepsini sonradan değiştirebilirsiniz."}
          </p>
        </div>
      </div>
      <ActionForm action={completeOnboarding} className="space-y-4">
        <FormAlert />
        {!saved && back && (
          <p className="rounded-2xl border border-line bg-white px-4 py-3 text-sm text-muted">Eşinizin adını yazmanız yeterli; planınız oluşunca <strong className="text-ink">kaldığınız sayfaya dönersiniz</strong>. Diğer soruları sonra da yanıtlayabilirsiniz.</p>
        )}
        <input type="hidden" name="next" value={back} />
        <Q n={1} title="Siz ve eşiniz">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Eşinizin adı" name="partnerName">
              <Input name="partnerName" required defaultValue={partnerName} readOnly={!!joined} />
            </Field>
            <Field label="Rolünüz" name="myRole">
              <Select name="myRole" defaultValue={old.myRole ?? "gelin"}>
                <option value="gelin">Gelin</option>
                <option value="damat">Damat</option>
                <option value="diger">Belirtmek istemiyorum</option>
              </Select>
            </Field>
          </div>
        </Q>
        <Q n={2} title="Nerede evleneceksiniz?">
          <div className="grid gap-4 sm:grid-cols-2">
            <CityDistrictFields cities={cities} defaultCity={sp.il ?? saved?.p.cityId ?? undefined} defaultDistrict={sp.il ? sp.ilce : (saved?.p.districtId ?? undefined)} selectClass={inputClass} cityLabel={<Label htmlFor="cityId">İl</Label>} districtLabel={<Label htmlFor="districtId">İlçe</Label>} />
          </div>
        </Q>
        <Q n={3} title="Düğün tarihiniz, bütçeniz ve misafir sayınız">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Düğün tarihi" name="weddingDate" hint="(belli değilse boş bırakın)">
              <Input name="weddingDate" type="date" min={saved ? undefined : todayISO()} defaultValue={sp.tarih ?? saved?.p.weddingDate ?? undefined} />
            </Field>
            <Field label="Toplam bütçe (₺)" name="totalBudget">
              <Input name="totalBudget" inputMode="numeric" placeholder="Örn. 1.000.000" defaultValue={budgetDefault} list="budget-ranges" />
              <datalist id="budget-ranges">
                {BUDGET_RANGES.map((b) => (
                  <option key={b.value} value={Number(b.value).toLocaleString("tr-TR")} />
                ))}
              </datalist>
            </Field>
            <Field label="Misafir sayısı" name="guestCount">
              <Input name="guestCount" type="number" min={0} defaultValue={sp.misafir ?? saved?.p.guestCount ?? ""} placeholder="Örn. 300" />
            </Field>
          </div>
        </Q>
        <Q n={4} title="Nasıl bir düğün hayal ediyorsunuz?">
          <Field label="Düğün konsepti" name="concept">
            <Select name="concept" defaultValue={concept}>
              <option value="">Henüz karar vermedik</option>
              {concept && !(CONCEPTS as readonly string[]).includes(concept) && <option>{concept}</option>}
              {CONCEPTS.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </Select>
          </Field>
        </Q>
        <Q n={5} title="Hangi hizmetlere ihtiyacınız var?">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {SERVICE_NEEDS.map((n) => (
              <label key={n.key} className="flex items-center gap-2 rounded-xl border border-line px-3 py-2 text-sm has-[:checked]:border-brand has-[:checked]:bg-brand-50">
                <input type="checkbox" name="needs" value={n.key} defaultChecked={needs.includes(n.key)} className="size-4 accent-brand" />
                {n.label}
              </label>
            ))}
          </div>
        </Q>
        <Q n={6} title="Ev kuracak mısınız? Çeyiz ihtiyaçlarınız neler?">
          <div className="grid gap-4 sm:grid-cols-[200px_1fr]">
            <Field label="Ev kurulumu" name="homeSetup">
              <Select name="homeSetup" defaultValue={old.homeSetup ?? "belirsiz"}>
                <option value="evet">Evet, ev kuracağız</option>
                <option value="hayir">Hayır</option>
                <option value="belirsiz">Henüz belli değil</option>
              </Select>
            </Field>
            <Field label="Çeyiz ihtiyaçları" name="trousseauNeeds" hint="(isteğe bağlı)">
              <Textarea name="trousseauNeeds" rows={2} defaultValue={old.trousseauNeeds} placeholder="Örn. yemek takımı, nevresim, küçük ev aletleri…" />
            </Field>
          </div>
        </Q>
        <Q n={7} title="Balayı düşünüyor musunuz?">
          <Select name="honeymoon" defaultValue={old.honeymoon ?? "belirsiz"} aria-label="Balayı">
            <option value="evet">Evet</option>
            <option value="hayir">Hayır</option>
            <option value="belirsiz">Henüz belli değil</option>
          </Select>
        </Q>
        <Q n={8} title="Hangi konularda tasarruf etmek, hangilerine öncelik vermek istiyorsunuz?">
          <Field label="Tasarruf etmek istedikleriniz" name="savings" hint="(isteğe bağlı)">
            <Textarea name="savings" rows={2} defaultValue={old.savings} placeholder="Örn. davetiye, gelin arabası" />
          </Field>
          <p className="mt-4 mb-2 text-sm font-medium text-ink">Sizin için öncelikli hizmetler</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {SERVICE_NEEDS.map((n) => (
              <label key={n.key} className="flex items-center gap-2 text-sm">
                <input type="checkbox" name="priorities" value={n.key} defaultChecked={old.priorities?.includes(n.key)} className="size-4 accent-brand" /> {n.label}
              </label>
            ))}
          </div>
        </Q>
        <div className="rounded-2xl bg-powder-50 p-4 text-sm text-ink">
          <p className="flex items-center gap-2 font-semibold">
            <Icon name="Info" className="size-4 text-brand" /> Planınız nasıl oluşturulur?
          </p>
          <p className="mt-1 text-muted">
            Bu sürümde planlama adımları ve bütçe dağılımı, yanıtlarınıza göre kural tabanlı olarak oluşturulur. Kategori bütçeleri <strong>tahmini oransal dağılımdır</strong>, gerçek işletme fiyatı değildir. Gerçek fiyatları
            işletmelerden teklif isteyerek alırsınız. Hiçbir rezervasyon, satın alma veya ödeme onayınız olmadan yapılmaz.
          </p>
        </div>
        <FormIncomplete>{saved ? "Değişiklikler kaydedilmedi." : "Planınız henüz oluşturulmadı."}</FormIncomplete>
        <SubmitButton size="lg" className="w-full" pendingText={saved ? "Kaydediliyor…" : "Planınız hazırlanıyor…"}>
          {saved ? "Değişiklikleri Kaydet" : "Planımı Oluştur"}
        </SubmitButton>
      </ActionForm>
    </>
  );
}
