import { index, integer, pgEnum, pgTable, text, uuid, varchar } from "drizzle-orm/pg-core";
import { createdAt, id, ts, updatedAt } from "./_common";
import { users } from "./identity";
import { businesses } from "./business";
import { weddingProjects } from "./couple";

export const operationTaskStatusEnum = pgEnum("operation_task_status", [
  "bekliyor",
  "hazirlaniyor",
  "yolda",
  "basladi",
  "tamamlandi",
  "gecikme",
  "sorun",
]);

/** Düğün günü canlı operasyon merkezi */
export const weddingOperations = pgTable("wedding_operations", {
  id: id(),
  projectId: uuid("project_id")
    .notNull()
    .unique()
    .references(() => weddingProjects.id, { onDelete: "cascade" }),
  /** Tüm işletmelerin görebileceği ortak operasyon bilgisi (adres, iletişim sorumlusu) */
  sharedBrief: text("shared_brief"),
  createdAt: createdAt(),
});

export const operationTasks = pgTable(
  "operation_tasks",
  {
    id: id(),
    operationId: uuid("operation_id")
      .notNull()
      .references(() => weddingOperations.id, { onDelete: "cascade" }),
    /** Görevin atandığı işletme. İşletme yalnızca kendi görevlerini görür. */
    businessId: uuid("business_id").references(() => businesses.id, { onDelete: "set null" }),
    title: varchar("title", { length: 200 }).notNull(),
    scheduledAt: ts("scheduled_at").notNull(),
    location: text("location"),
    status: operationTaskStatusEnum("status").notNull().default("bekliyor"),
    statusNote: text("status_note"),
    sortOrder: integer("sort_order").notNull().default(0),
    updatedBy: uuid("updated_by").references(() => users.id),
    updatedAt: updatedAt(),
  },
  (t) => [index("operation_tasks_op_idx").on(t.operationId, t.scheduledAt), index("operation_tasks_business_idx").on(t.businessId)],
);
