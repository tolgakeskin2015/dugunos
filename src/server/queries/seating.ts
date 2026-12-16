import "server-only";
import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import * as s from "@/db/schema";

export async function loadSeatingData(projectId: string) {
  const [tables, guests] = await Promise.all([
    db
      .select({ id: s.seatingTables.id, name: s.seatingTables.name, capacity: s.seatingTables.capacity, shape: s.seatingTables.shape, sortOrder: s.seatingTables.sortOrder })
      .from(s.seatingTables)
      .where(eq(s.seatingTables.projectId, projectId))
      .orderBy(asc(s.seatingTables.sortOrder)),
    db
      .select({
        id: s.guests.id,
        fullName: s.guests.fullName,
        side: s.guests.side,
        groupName: s.guests.groupName,
        partySize: s.guests.partySize,
        rsvpStatus: s.guests.rsvpStatus,
        attendingCount: s.guests.attendingCount,
        seatingTableId: s.guests.seatingTableId,
      })
      .from(s.guests)
      .where(eq(s.guests.projectId, projectId))
      .orderBy(asc(s.guests.fullName)),
  ]);
  return { tables, guests };
}
