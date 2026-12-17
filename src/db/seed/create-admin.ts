/**
 * İlk yöneticiyi oluşturur. Şifre komut satırında değil ortam değişkeninde verilir.
 *   ADMIN_EMAIL=... ADMIN_PASSWORD=... ADMIN_NAME="Ad Soyad" npm run admin:create
 */
import { eq } from "drizzle-orm";
import { hash } from "@node-rs/argon2";
import { scriptDb } from "./client";
import * as s from "../schema";

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const [firstName, ...rest] = (process.env.ADMIN_NAME ?? "DüğünOS Yönetici").split(" ");
  if (!email || !password || password.length < 12) throw new Error("ADMIN_EMAIL ve en az 12 karakterli ADMIN_PASSWORD gerekli");
  const { db, close } = scriptDb();
  const [role] = await db.select().from(s.roles).where(eq(s.roles.key, process.env.ADMIN_ROLE ?? "super_admin"));
  if (!role) throw new Error("Rol bulunamadı. Önce `npm run db:seed` çalıştırın.");
  const passwordHash = await hash(password, { memoryCost: 19456, timeCost: 2, parallelism: 1 });
  const [user] = await db
    .insert(s.users)
    .values({ email, passwordHash, accountType: "admin", emailVerifiedAt: new Date() })
    .onConflictDoUpdate({ target: s.users.email, set: { passwordHash, accountType: "admin" } })
    .returning();
  await db.insert(s.userProfiles).values({ userId: user.id, firstName, lastName: rest.join(" ") || "-" }).onConflictDoNothing();
  await db.insert(s.userRoles).values({ userId: user.id, roleId: role.id }).onConflictDoNothing();
  console.log(`✓ Yönetici hazır: ${email} (${role.name})`);
  await close();
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
