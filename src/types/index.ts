export type TrackId = "frontend" | "performance" | "accessibility" | "tooling";

export type TrackFilterValue = TrackId | "all";

export interface Track {
  id: TrackId;
  name: string;
  description: string;
}

export interface Speaker {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  track: TrackId;
  bio: string;
  expertise: string[];
  photo?: string;
}

export type DayId = "day-1" | "day-2" | "day-3";

export interface ConferenceDay {
  id: DayId;
  label: string;
  date: string;
}

export type SessionFormat = "Keynote" | "Talk" | "Workshop";
export type SessionLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Session {
  id: string;
  title: string;
  abstract: string;
  track: TrackId;
  speakerId: string;
  dayId: DayId;
  startTime: string;
  endTime: string;
  room: string;
  format: SessionFormat;
  level: SessionLevel;
  tags: string[];
  highlight?: boolean;
}

export interface SessionWithSpeaker extends Session {
  speaker: Speaker;
}

export interface SpeakerPage {
  speakers: Speaker[];
  total: number;
  hasMore: boolean;
}
