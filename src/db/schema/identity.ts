import { boolean, index, integer, jsonb, pgEnum, pgTable, primaryKey, text, uniqueIndex, uuid, varchar } from "drizzle-orm/pg-core";
import { createdAt, id, ts, updatedAt } from "./_common";

export const accountTypeEnum = pgEnum("account_type", ["couple", "business", "admin"]);
export const userStatusEnum = pgEnum("user_status", ["active", "suspended", "deleted"]);
export const roleScopeEnum = pgEnum("role_scope", ["platform", "business", "couple"]);

export const users = pgTable(
  "users",
  {
    id: id(),
    email: varchar("email", { length: 320 }).notNull(),
    passwordHash: text("password_hash").notNull(),
    phone: varchar("phone", { length: 32 }),
    accountType: accountTypeEnum("account_type").notNull(),
    status: userStatusEnum("status").notNull().default("active"),
    emailVerifiedAt: ts("email_verified_at"),
    /** AES-256-GCM ile şifrelenmiş TOTP anahtarı */
    totpSecretEnc: text("totp_secret_enc"),
    totpEnabled: boolean("totp_enabled").notNull().default(false),
    failedLoginCount: integer("failed_login_count").notNull().default(0),
    lockedUntil: ts("locked_until"),
    lastLoginAt: ts("last_login_at"),
    isDemo: boolean("is_demo").notNull().default(false),
    deletionRequestedAt: ts("deletion_requested_at"),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("users_email_uq").on(t.email), index("users_account_type_idx").on(t.accountType)],
);

export const userProfiles = pgTable("user_profiles", {
  userId: uuid("user_id")
    .primaryKey()
    .references(() => users.id, { onDelete: "cascade" }),
  firstName: varchar("first_name", { length: 100 }).notNull(),
  lastName: varchar("last_name", { length: 100 }).notNull(),
  avatarAssetId: uuid("avatar_asset_id"),
  locale: varchar("locale", { length: 10 }).notNull().default("tr-TR"),
  /** { email: {...}, inApp: {...} } – kullanıcı bazlı bildirim tercihleri */
  notificationPrefs: jsonb("notification_prefs").$type<Record<string, Record<string, boolean>>>().notNull().default({}),
  updatedAt: updatedAt(),
});

export const roles = pgTable("roles", {
  id: id(),
  key: varchar("key", { length: 64 }).notNull().unique(),
  scope: roleScopeEnum("scope").notNull(),
  name: varchar("name", { length: 120 }).notNull(),
  description: text("description"),
  isSystem: boolean("is_system").notNull().default(true),
  createdAt: createdAt(),
});

export const permissions = pgTable("permissions", {
  id: id(),
  key: varchar("key", { length: 96 }).notNull().unique(),
  description: text("description").notNull(),
});

export const rolePermissions = pgTable(
  "role_permissions",
  {
    roleId: uuid("role_id")
      .notNull()
      .references(() => roles.id, { onDelete: "cascade" }),
    permissionId: uuid("permission_id")
      .notNull()
      .references(() => permissions.id, { onDelete: "cascade" }),
  },
  (t) => [primaryKey({ columns: [t.roleId, t.permissionId] })],
);

/** Platform (DüğünOS yönetimi) rolleri. İşletme ve çift rolleri kendi üyelik tablolarındadır. */
export const userRoles = pgTable(
  "user_roles",
  {
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    roleId: uuid("role_id")
      .notNull()
      .references(() => roles.id, { onDelete: "cascade" }),
    grantedBy: uuid("granted_by").references(() => users.id),
    createdAt: createdAt(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.roleId] })],
);

export const sessions = pgTable(
  "sessions",
  {
    id: id(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    /** Çerezdeki rastgele token'ın SHA-256 özeti. Ham token veritabanında tutulmaz. */
    tokenHash: varchar("token_hash", { length: 64 }).notNull(),
    /** İki aşamalı doğrulama bekleniyorsa false */
    mfaPassed: boolean("mfa_passed").notNull().default(true),
    expiresAt: ts("expires_at").notNull(),
    ip: varchar("ip", { length: 64 }),
    userAgent: text("user_agent"),
    createdAt: createdAt(),
    lastSeenAt: ts("last_seen_at"),
  },
  (t) => [uniqueIndex("sessions_token_uq").on(t.tokenHash), index("sessions_user_idx").on(t.userId)],
);

/** Basit, veritabanı tabanlı hız sınırlaması (tek sunucuda ve çoklu sunucuda tutarlı). */
export const rateLimits = pgTable("rate_limits", {
  key: varchar("key", { length: 200 }).primaryKey(),
  count: integer("count").notNull().default(0),
  windowStart: ts("window_start").notNull().defaultNow(),
});

export const consentRecords = pgTable(
  "consent_records",
  {
    id: id(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "set null" }),
    /** kvkk_aydinlatma | acik_riza_foto | ticari_ileti | cerez_analitik ... */
    consentType: varchar("consent_type", { length: 64 }).notNull(),
    version: varchar("version", { length: 32 }).notNull(),
    granted: boolean("granted").notNull(),
    ip: varchar("ip", { length: 64 }),
    createdAt: createdAt(),
  },
  (t) => [index("consent_user_idx").on(t.userId, t.consentType)],
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: id(),
    actorUserId: uuid("actor_user_id").references(() => users.id, { onDelete: "set null" }),
    action: varchar("action", { length: 96 }).notNull(),
    entityType: varchar("entity_type", { length: 64 }).notNull(),
    entityId: varchar("entity_id", { length: 64 }),
    /** Hassas veri erişimi mi? (KVKK denetimi) */
    sensitive: boolean("sensitive").notNull().default(false),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().notNull().default({}),
    ip: varchar("ip", { length: 64 }),
    createdAt: createdAt(),
  },
  (t) => [index("audit_entity_idx").on(t.entityType, t.entityId), index("audit_actor_idx").on(t.actorUserId), index("audit_created_idx").on(t.createdAt)],
);

/** Tek kullanımlık doğrulama belirteçleri (şifre sıfırlama, e-posta doğrulama). Yalnızca özet saklanır. */
export const authTokens = pgTable(
  "auth_tokens",
  {
    id: id(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    purpose: varchar("purpose", { length: 32 }).notNull(), // password_reset | email_verify
    tokenHash: varchar("token_hash", { length: 64 }).notNull(),
    expiresAt: ts("expires_at").notNull(),
    usedAt: ts("used_at"),
    createdAt: createdAt(),
  },
  (t) => [uniqueIndex("auth_tokens_hash_uq").on(t.tokenHash)],
);
