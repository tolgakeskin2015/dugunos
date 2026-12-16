import { bigint, timestamp, uuid } from "drizzle-orm/pg-core";

/** Para tutarları kuruş cinsinden tamsayı olarak saklanır (yuvarlama hatası olmaz). */
export const money = (name: string) => bigint(name, { mode: "number" });
export const id = () => uuid("id").primaryKey().defaultRandom();
export const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
export const updatedAt = () =>
  timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date());
export const ts = (name: string) => timestamp(name, { withTimezone: true });
