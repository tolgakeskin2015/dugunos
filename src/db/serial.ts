import type postgres from "postgres";

type PgClient = ReturnType<typeof postgres>;

/**
 * Tek bağlantıda eşzamanlı sorgular postgres.js tarafından art arda (pipeline) gönderilir.
 * Supabase havuzlayıcısı (işlem modu) bu art arda gönderimde zaman zaman cevapsız kalıyor ve
 * sayfa hiç açılmıyordu (canlıda /yonetim beyaz ekran). Burada her sorgu bir öncekinin bitmesini
 * bekler; sonuçlar ve hatalar aynen döner. İşlemler (begin) zaten bağlantıyı kendisi ayırır.
 */
export function serialQueries(client: PgClient): PgClient {
  let chain: Promise<unknown> = Promise.resolve();
  const enqueue = <T>(run: () => PromiseLike<T>): Promise<T> => {
    const p = chain.then(run);
    chain = p.then(
      () => undefined,
      () => undefined,
    );
    return p;
  };
  return new Proxy(client, {
    get(target, prop, receiver) {
      if (prop !== "unsafe") return Reflect.get(target, prop, receiver);
      return (query: string, params?: unknown[], opts?: unknown) => {
        let started: Promise<unknown> | undefined;
        const start = (values: boolean) =>
          (started ??= enqueue(() => {
            const q = (target.unsafe as (...a: unknown[]) => ReturnType<PgClient["unsafe"]>)(query, params, opts);
            return values ? q.values() : q;
          }));
        // Drizzle ya doğrudan bekler ya da .values() ile bekler; sorgu ilk istendiğinde sıraya girer.
        return {
          values: () => start(true),
          then: (ok?: (v: unknown) => unknown, ko?: (e: unknown) => unknown) => start(false).then(ok, ko),
          catch: (ko?: (e: unknown) => unknown) => start(false).catch(ko),
          finally: (f?: () => void) => start(false).finally(f),
        };
      };
    },
  });
}
