"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/db";
import { systemErrors } from "@/db/schema";
import { audit } from "@/lib/audit";
import { assertAdmin } from "@/server/authz";

export async function resolveSystemError(fd: FormData) {
  const { viewer } = await assertAdmin("admin.audit.view");
  const id = z.string().uuid().parse(fd.get("id"));
  await db.update(systemErrors).set({ resolvedAt: new Date() }).where(eq(systemErrors.id, id));
  await audit({ actorUserId: viewer.id, action: "system_error.resolved", entityType: "system_error", entityId: id });
  revalidatePath("/yonetim/otomatik/gelisim");
}
