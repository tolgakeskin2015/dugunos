/** İşletme ekip davetleri: businesses.settings.teamInvites içinde tutulur (token'ın yalnızca SHA-256 özeti). */
export type TeamInvite = { id: string; email: string; role: "manager" | "staff" | "accountant"; title: string | null; tokenHash: string; invitedBy: string; expiresAt: string };

export const INVITE_DAYS = 7;
export const MAX_TEAM = 25;

export function readInvites(settings: unknown): TeamInvite[] {
  const v = (settings as { teamInvites?: unknown } | null)?.teamInvites;
  return Array.isArray(v) ? (v.filter((x) => x && typeof x === "object" && typeof (x as TeamInvite).tokenHash === "string") as TeamInvite[]) : [];
}
