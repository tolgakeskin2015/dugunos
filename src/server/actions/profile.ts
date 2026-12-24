"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import * as s from "@/db/schema";
import { zodFieldErrors, type ActionState } from "@/lib/action";
import { audit } from "@/lib/audit";
import { getViewer } from "@/server/authz";

/** Ad, soyad ve telefon. Çift hesabında ad değişince ortak planda görünen ad da güncellenir. */
export async function updateProfile(_: ActionState, fd: FormData): Promise<ActionState> {
  const v = await getViewer();
  if (!v) redirect("/giris");
  const parsed = z
    .object({
      firstName: z.string().trim().min(2, "Adınızı girin.").max(100),
      lastName: z.string().trim().min(2, "Soyadınızı girin.").max(100),
      phone: z
        .string()
        .trim()
        .transform((x) => x.replace(/[\s()-]/g, ""))
        .refine((x) => x === "" || /^(\+90|0)?[2-5]\d{9}$/.test(x), "Geçerli bir telefon numarası girin (ör. 0532 123 45 67)."),
    })
    .safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fieldErrors: zodFieldErrors(parsed.error) };
  const d = parsed.data;
  await db.transaction(async (tx) => {
    await tx.update(s.userProfiles).set({ firstName: d.firstName, lastName: d.lastName }).where(eq(s.userProfiles.userId, v.id));
    await tx.update(s.users).set({ phone: d.phone || null }).where(eq(s.users.id, v.id));
    if (v.accountType === "couple" && d.firstName !== v.firstName) {
      const mine = await tx.select({ id: s.couples.id, name: s.couples.displayName }).from(s.couples).innerJoin(s.coupleMembers, eq(s.coupleMembers.coupleId, s.couples.id)).where(and(eq(s.coupleMembers.userId, v.id), eq(s.coupleMembers.role, "partner")));
      for (const c of mine) {
        const names = c.name.split("&").map((x) => x.trim());
        const i = names.indexOf(v.firstName);
        if (i >= 0) await tx.update(s.couples).set({ displayName: names.map((x, j) => (j === i ? d.firstName : x)).join(" & ") }).where(eq(s.couples.id, c.id));
      }
    }
  });
  await audit({ actorUserId: v.id, action: "user.profile_update", entityType: "user", entityId: v.id });
  revalidatePath("/", "layout");
  return { ok: true, message: "Bilgileriniz güncellendi." };
}
