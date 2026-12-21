import { conferenceDays } from "@/data/conference";
import { sessions } from "@/data/sessions";
import { speakers } from "@/data/speakers";
import type {
  ConferenceDay,
  Session,
  SessionWithSpeaker,
  TrackFilterValue,
} from "@/types";
import { simulateLatency } from "./apiClient";

const speakersById = new Map(speakers.map((speaker) => [speaker.id, speaker]));
const dayOrder = new Map(conferenceDays.map((day, index) => [day.id, index]));

function withSpeaker(session: Session): SessionWithSpeaker {
  const speaker = speakersById.get(session.speakerId);
  if (!speaker) {
    throw new Error(
      `Session "${session.id}" references unknown speaker "${session.speakerId}"`,
    );
  }
  return { ...session, speaker };
}

export function sortSessions<T extends Session>(list: T[]): T[] {
  return [...list].sort(
    (a, b) =>
      (dayOrder.get(a.dayId) ?? 0) - (dayOrder.get(b.dayId) ?? 0) ||
      a.startTime.localeCompare(b.startTime) ||
      a.room.localeCompare(b.room),
  );
}

export function filterSessionsByTrack<T extends Session>(
  list: T[],
  track: TrackFilterValue,
): T[] {
  return track === "all" ? list : list.filter((session) => session.track === track);
}

export async function getSessions({
  track = "all",
}: { track?: TrackFilterValue } = {}): Promise<SessionWithSpeaker[]> {
  await simulateLatency();
  return sortSessions(filterSessionsByTrack(sessions, track).map(withSpeaker));
}

export async function getSessionById(
  id: string,
): Promise<SessionWithSpeaker | undefined> {
  await simulateLatency();
  const session = sessions.find((item) => item.id === id);
  return session ? withSpeaker(session) : undefined;
}

export async function getConferenceDays(): Promise<ConferenceDay[]> {
  await simulateLatency();
  return conferenceDays;
}
