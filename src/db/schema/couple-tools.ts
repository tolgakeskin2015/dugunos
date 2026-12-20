import { boolean, date, index, integer, jsonb, pgTable, text, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { createdAt, id, money, ts, updatedAt } from "./_common";
import { users } from "./identity";
import { weddingProjects } from "./couple";

/** Çeyiz listesi kalemleri (çifte ücretsiz). Fiyat önerisi yapılmaz; tutarı çift kendisi girer. */
export const trousseauItems = pgTable(
  "trousseau_items",
  {
    id: id(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => weddingProjects.id, { onDelete: "cascade" }),
    category: varchar("category", { length: 40 }).notNull(),
    name: varchar("name", { length: 120 }).notNull(),
    quantity: integer("quantity").notNull().default(1),
    /** needed | bought | gift (hediye geldi) */
    status: varchar("status", { length: 16 }).notNull().default("needed"),
    /** gelin | damat | ortak — kim alacak */
    side: varchar("side", { length: 16 }).notNull().default("ortak"),
    /** Çiftin girdiği tutar (kuruş). Boş olabilir. */
    amount: money("amount"),
    note: varchar("note", { length: 300 }),
    doneAt: ts("done_at"),
    createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("trousseau_items_project_idx").on(t.projectId)],
);

/** Randevular: nikâh işlemleri ve gelinlik/damatlık/kuaför provaları. Hatırlatma takvim dosyasıyla (.ics) telefona eklenir. */
export const coupleAppointments = pgTable(
  "couple_appointments",
  {
    id: id(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => weddingProjects.id, { onDelete: "cascade" }),
    /** nikah | prova */
    area: varchar("area", { length: 16 }).notNull(),
    /** Şablon türü (ör. saglik_raporu, gelinlik_prova) ya da "diger" */
    kind: varchar("kind", { length: 40 }).notNull().default("diger"),
    title: varchar("title", { length: 120 }).notNull(),
    date: date("date", { mode: "string" }).notNull(),
    time: varchar("time", { length: 5 }),
    place: varchar("place", { length: 200 }),
    /** gelin | damat | ortak */
    who: varchar("who", { length: 16 }).notNull().default("ortak"),
    note: varchar("note", { length: 500 }),
    done: boolean("done").notNull().default(false),
    createdBy: uuid("created_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [index("couple_appointments_project_idx").on(t.projectId, t.area)],
);

/** Küçük araç durumları (ör. nikâh belge kontrol listesi): proje başına anahtar → JSON */
export const coupleToolData = pgTable(
  "couple_tool_data",
  {
    id: id(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => weddingProjects.id, { onDelete: "cascade" }),
    key: varchar("key", { length: 40 }).notNull(),
    data: jsonb("data").$type<Record<string, unknown>>().notNull().default({}),
    note: text("note"),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("couple_tool_data_uq").on(t.projectId, t.key)],
);
