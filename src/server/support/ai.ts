import "server-only";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { aiDailyUsage } from "@/db/schema";
import { DAILY_NEURON_CAP, neuronsFor } from "@/lib/support";

/**
 * Cloudflare Workers AI (wrangler.jsonc → "ai" bağlaması). Hesabın günde 10.000 nöronluk ücretsiz hakkı vardır; fazlası
 * ücretlidir. Bu yüzden her çağrıdan önce en kötü durum maliyeti veritabanında ayrılır; pay kalmadıysa model hiç çağrılmaz.
 * Bağlama yoksa (yerel geliştirme) ya da hak bittiyse null döner, sohbet hazır yanıtlar ve ekibe aktarma ile sürer.
 */
export type ChatTurn = { role: "system" | "user" | "assistant"; content: string };
type AiBinding = { run(model: string, input: Record<string, unknown>): Promise<unknown> };
type Reply = { choices?: { message?: { content?: string | null }; finish_reason?: string }[]; response?: string; usage?: { prompt_tokens?: number; completion_tokens?: number } };

const binding = () => (globalThis as unknown as Record<symbol, { env?: { AI?: AiBinding } } | undefined>)[Symbol.for("__cloudflare-context__")]?.env?.AI;
export const aiAvailable = () => !!binding();

const utcDay = () => new Date().toISOString().slice(0, 10);
export async function usageToday() {
  const [r] = await db.select().from(aiDailyUsage).where(eq(aiDailyUsage.day, utcDay())).limit(1);
  return { neurons: r?.neurons ?? 0, calls: r?.calls ?? 0 };
}

/** Günlük paydan ayırır; yetmiyorsa false. Tek SQL olduğu için eşzamanlı isteklerde de sınır aşılmaz. */
export async function reserveNeurons(day: string, n: number): Promise<boolean> {
  if (n > DAILY_NEURON_CAP) return false;
  const rows = await db
    .insert(aiDailyUsage)
    .values({ day, neurons: n, calls: 1 })
    .onConflictDoUpdate({ target: aiDailyUsage.day, set: { neurons: sql`${aiDailyUsage.neurons} + ${n}`, calls: sql`${aiDailyUsage.calls} + 1` }, setWhere: sql`${aiDailyUsage.neurons} + ${n} <= ${DAILY_NEURON_CAP}` })
    .returning({ day: aiDailyUsage.day });
  return rows.length > 0;
}

export async function runModel(model: string, messages: ChatTurn[], maxTokens: number, timeoutMs = 25_000): Promise<string | null> {
  const ai = binding();
  if (!ai) return null;
  const day = utcDay();
  // Türkçe metinde belirteç başına en az ~2 karakter: gerçek tüketimden yüksek, güvenli tahmin
  const estimate = neuronsFor(model, Math.ceil(messages.reduce((n, m) => n + m.content.length, 0) / 2), maxTokens);
  if (!(await reserveNeurons(day, estimate))) {
    console.warn("[destek] günlük ücretsiz yapay zekâ hakkı doldu");
    return null;
  }
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const res = (await Promise.race([
      ai.run(model, { messages, max_completion_tokens: maxTokens, max_tokens: maxTokens, temperature: 0.2, chat_template_kwargs: { enable_thinking: false } }),
      new Promise((_, reject) => (timer = setTimeout(() => reject(new Error("süre aşıldı")), timeoutMs))),
    ])) as Reply;
    if (res.usage?.prompt_tokens != null && res.usage.completion_tokens != null) {
      const actual = neuronsFor(model, res.usage.prompt_tokens, res.usage.completion_tokens);
      await db.update(aiDailyUsage).set({ neurons: sql`greatest(0, ${aiDailyUsage.neurons} + ${actual - estimate})` }).where(eq(aiDailyUsage.day, day));
    }
    const c = res.choices?.[0];
    // Yarıda kesilmiş yanıt gösterilmez
    if (c?.finish_reason === "length") return null;
    return (c?.message?.content ?? res.response ?? "").trim() || null;
  } catch (e) {
    // Süre aşımında tüketim bilinmez; ayrılan pay geri verilmez
    console.error("[destek] yapay zekâ yanıt vermedi:", e instanceof Error ? e.message.slice(0, 200) : "bilinmeyen hata");
    return null;
  } finally {
    clearTimeout(timer);
  }
}

