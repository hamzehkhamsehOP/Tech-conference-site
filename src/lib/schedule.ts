import type { ConferenceDay, DayId, Session } from "@/types";

export function formatTime(time: string) {
  return time.replace(/^0/, "");
}

export function formatTimeRange(session: Pick<Session, "startTime" | "endTime">) {
  return `${formatTime(session.startTime)}–${formatTime(session.endTime)}`;
}

export function getDay(days: ConferenceDay[], dayId: DayId) {
  return days.find((day) => day.id === dayId);
}

export function pickHighlights<T extends Session>(sortedSessions: T[], count: number): T[] {
  const chosen = new Set(
    [...sortedSessions]
      .sort((a, b) => Number(Boolean(b.highlight)) - Number(Boolean(a.highlight)))
      .slice(0, count)
      .map((session) => session.id),
  );
  return sortedSessions.filter((session) => chosen.has(session.id));
}

function overlaps(a: Session, b: Session) {
  return a.dayId === b.dayId && a.startTime < b.endTime && b.startTime < a.endTime;
}

export function findConflicts<T extends Session>(list: T[]): Map<string, T[]> {
  const conflicts = new Map<string, T[]>();
  for (const session of list) {
    const clashing = list.filter((other) => other.id !== session.id && overlaps(session, other));
    if (clashing.length > 0) conflicts.set(session.id, clashing);
  }
  return conflicts;
}
