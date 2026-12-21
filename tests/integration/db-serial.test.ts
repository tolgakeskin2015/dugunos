import { afterAll, describe, expect, it } from "vitest";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import { count, sql } from "drizzle-orm";
import * as schema from "@/db/schema";
import { serialQueries } from "@/db/serial";

/** Workers'taki tek bağlantılı, sıralı istemciyle Drizzle'ın her kullanım şekli çalışmalı. */
describe("sıralı veritabanı istemcisi (Workers)", () => {
  const client = serialQueries(postgres(process.env.TEST_DATABASE_URL ?? process.env.DATABASE_URL!, { max: 1, prepare: false }));
  const db = drizzle(client, { schema, casing: "snake_case" });
  afterAll(() => client.end());

  it("eşzamanlı select, execute, relational query ve işlem birlikte tamamlanır", async () => {
    const r = await Promise.all([
      db.select({ n: count() }).from(schema.categories),
      db.execute(sql`select pg_sleep(0.05), 1 as x`),
      db.query.categories.findFirst(),
      db.transaction(async (tx) => (await tx.select({ n: count() }).from(schema.users))[0].n),
      db.select({ n: count() }).from(schema.cities),
    ]);
    expect(r[0][0].n).toBeGreaterThan(0);
    expect(r[4][0].n).toBe(81);
  });

  it("hata dönen sorgu sonrakileri durdurmaz", async () => {
    await expect(db.execute(sql`select 1/0`)).rejects.toThrow();
    const [c] = await db.select({ n: count() }).from(schema.cities);
    expect(c.n).toBe(81);
  });
});
