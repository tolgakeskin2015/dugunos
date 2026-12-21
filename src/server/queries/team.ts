import "server-only";
import { sql } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";
import { sha256 } from "@/lib/crypto";
import { readInvites } from "@/lib/team";

/** Davet bağlantısından gelen token'a ait daveti bulur. */
export async function findTeamInvite(token: string) {
  const hash = sha256(token);
  const rows = await db
    .select({ id: s.businesses.id, name: s.businesses.displayName, settings: s.businesses.settings })
    .from(s.businesses)
    .where(sql`${s.businesses.settings} -> 'teamInvites' @> ${JSON.stringify([{ tokenHash: hash }])}::jsonb`)
    .limit(1);
  const b = rows[0];
  if (!b) return null;
  const inv = readInvites(b.settings).find((i) => i.tokenHash === hash);
  if (!inv || Date.parse(inv.expiresAt) < Date.now()) return null;
  return { businessId: b.id, businessName: b.name, invite: inv, all: readInvites(b.settings) };
}

