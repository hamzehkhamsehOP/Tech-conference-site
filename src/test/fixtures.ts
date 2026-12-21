import { conferenceDays } from "@/data/conference";
import { sessions as sessionData } from "@/data/sessions";
import { speakers as speakerData } from "@/data/speakers";
import { tracks as trackData } from "@/data/tracks";
import { sortSessions } from "@/services/scheduleService";
import { filterSpeakersByTrack } from "@/services/speakerService";
import type { SessionWithSpeaker, Speaker, SpeakerPage, TrackFilterValue } from "@/types";

/* ---------- Small made-up records for focused component tests ---------- */

export function makeSpeaker(overrides: Partial<Speaker> = {}): Speaker {
  return {
    id: "jordan-reyes",
    name: "Jordan Reyes",
    role: "Staff Engineer",
    company: "Testbench",
    location: "Lisbon, PT",
    track: "frontend",
    bio: "Jordan builds design systems and writes about testing UI.",
    expertise: ["React", "Testing"],
    photo: "/speakers/jordan-reyes.jpg",
    ...overrides,
  };
}

export function makeSession(overrides: Partial<SessionWithSpeaker> = {}): SessionWithSpeaker {
  const speaker = overrides.speaker ?? makeSpeaker();
  return {
    id: "t-01",
    title: "Testing the untestable",
    abstract: "How to put a test harness around code that was never meant to have one.",
    track: "frontend",
    speakerId: speaker.id,
    dayId: "day-1",
    startTime: "09:00",
    endTime: "09:45",
    room: "Room A",
    format: "Talk",
    level: "Intermediate",
    tags: ["Testing", "Legacy"],
    ...overrides,
    speaker,
  };
}

/* ---------- The real conference data, shaped like getStaticProps returns it ---------- */

export const days = conferenceDays;
export const tracks = trackData;
export const speakers = speakerData;

const speakersById = new Map(speakerData.map((speaker) => [speaker.id, speaker]));

export const sessions: SessionWithSpeaker[] = sortSessions(
  sessionData.map((session) => ({ ...session, speaker: speakersById.get(session.speakerId)! })),
);

export function sessionById(id: string): SessionWithSpeaker {
  const session = sessions.find((item) => item.id === id);
  if (!session) throw new Error(`No session "${id}" in the data`);
  return session;
}

export function speakerById(id: string): Speaker {
  const speaker = speakersById.get(id);
  if (!speaker) throw new Error(`No speaker "${id}" in the data`);
  return speaker;
}

/** The first `limit` speakers of a track, like getSpeakers({ track, limit }). */
export function speakerPage(track: TrackFilterValue = "all", limit = 8): SpeakerPage {
  const filtered = filterSpeakersByTrack(speakerData, track);
  return {
    speakers: filtered.slice(0, limit),
    total: filtered.length,
    hasMore: limit < filtered.length,
  };
}

/** A promise you resolve or reject yourself, for controlling async order. */
export function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}
