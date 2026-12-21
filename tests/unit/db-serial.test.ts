import { describe, expect, it } from "vitest";
import type postgres from "postgres";
import { serialQueries } from "@/db/serial";

/** Sahte postgres istemcisi: her sorgu elle bitirilene kadar bekler; aynı anda kaç sorgu açık, kaydeder. */
function fakeClient() {
  let open = 0;
  let maxOpen = 0;
  const pending: Array<() => void> = [];
  const client = {
    options: { parsers: {}, serializers: {} },
    unsafe(query: string) {
      const run = (values: boolean) =>
        new Promise((resolve, reject) => {
          open++;
          maxOpen = Math.max(maxOpen, open);
          pending.push(() => {
            open--;
            if (query === "fail") reject(new Error("boom"));
            else resolve(values ? [[query]] : [{ q: query }]);
          });
        });
      return { values: () => run(true), then: (a: (v: unknown) => unknown, b: (e: unknown) => unknown) => run(false).then(a, b) };
    },
  };
  const flush = async () => {
    for (let i = 0; i < 20; i++) {
      await new Promise((r) => setTimeout(r, 0));
      pending.shift()?.();
    }
  };
  return { client: client as unknown as ReturnType<typeof postgres>, flush, max: () => maxOpen };
}

describe("serialQueries", () => {
  it("sorguları sırayla çalıştırır, sonuç ve hataları aynen döner", async () => {
    const f = fakeClient();
    const sql = serialQueries(f.client);
    const a = sql.unsafe("a");
    const b = sql.unsafe("b").values();
    const c = sql.unsafe("fail");
    const d = sql.unsafe("d");
    const all = Promise.allSettled([a, b, c, d] as unknown as Promise<unknown>[]);
    await f.flush();
    const r = await all;
    expect(f.max()).toBe(1);
    expect(r[0]).toEqual({ status: "fulfilled", value: [{ q: "a" }] });
    expect(r[1]).toEqual({ status: "fulfilled", value: [["b"]] });
    expect(r[2].status).toBe("rejected");
    expect(r[3]).toEqual({ status: "fulfilled", value: [{ q: "d" }] });
  });

  it("diğer özellikleri değiştirmeden geçirir", () => {
    const f = fakeClient();
    const sql = serialQueries(f.client);
    expect(sql.options).toBe(f.client.options);
  });
});
