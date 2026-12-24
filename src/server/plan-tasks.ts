import "server-only";
import { eq } from "drizzle-orm";
import type { Tx } from "@/db";
import * as s from "@/db/schema";
import { DATE_TASK, planTaskChanges } from "@/lib/task-templates";

/** Düğün tarihi veya hizmet ihtiyaçları değiştiğinde planlama adımlarını yeni duruma uydurur. */
export async function syncPlanTasks(tx: Tx, p: { projectId: string; weddingDate: string | null; oldNeeds: string[]; needs: string[]; ownerUserId: string }) {
  const existing = await tx
    .select({ id: s.weddingTasks.id, title: s.weddingTasks.title, status: s.weddingTasks.status, dueDate: s.weddingTasks.dueDate })
    .from(s.weddingTasks)
    .where(eq(s.weddingTasks.projectId, p.projectId));
  const { update, add } = planTaskChanges(existing, p.weddingDate, p.oldNeeds, p.needs);
  for (const u of update) await tx.update(s.weddingTasks).set({ dueDate: u.dueDate }).where(eq(s.weddingTasks.id, u.id));
  if (p.weddingDate) {
    const date = existing.find((t) => t.title === DATE_TASK && t.status !== "done");
    if (date) await tx.update(s.weddingTasks).set({ status: "done", completedAt: new Date(), completedBy: p.ownerUserId }).where(eq(s.weddingTasks.id, date.id));
  }
  if (add.length) await tx.insert(s.weddingTasks).values(add.map((t) => ({ ...t, projectId: p.projectId, ownerUserId: p.ownerUserId })));
}

export function needsOf(analysis: unknown): string[] {
  const n = (analysis as { needs?: unknown } | null)?.needs;
  return Array.isArray(n) ? n.filter((x): x is string => typeof x === "string") : [];
}
