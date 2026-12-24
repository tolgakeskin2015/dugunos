import { index, pgTable, text, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { createdAt, id, ts } from "./_common";
import { sessions, users } from "./identity";

/**
 * Telefon uygulamasının bildirim adresleri. Kayıt oturuma bağlıdır: çıkış yapılınca, şifre değişince veya
 * hesap kapanınca oturumla birlikte silinir ve o telefona bildirim gitmez.
 */
export const pushDevices = pgTable(
  "push_devices",
  {
    id: id(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    sessionId: uuid("session_id")
      .notNull()
      .references(() => sessions.id, { onDelete: "cascade" }),
    token: text("token").notNull(),
    platform: varchar("platform", { length: 8 }).notNull(), // android | ios
    appVersion: varchar("app_version", { length: 20 }),
    lastSeenAt: ts("last_seen_at").notNull().defaultNow(),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("push_devices_token_uq").on(t.token), index("push_devices_user_idx").on(t.userId), index("push_devices_session_idx").on(t.sessionId)],
);
