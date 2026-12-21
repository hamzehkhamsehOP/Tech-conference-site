import { speakers } from "@/data/speakers";
import type { Speaker, SpeakerPage, TrackFilterValue } from "@/types";
import { simulateLatency } from "./apiClient";

/** How many speakers the home page shows before "View all speakers". */
export const SPEAKERS_PAGE_SIZE = 8;

export interface GetSpeakersParams {
  track?: TrackFilterValue;
  offset?: number;
  /** Omit to return every speaker from `offset` onwards. */
  limit?: number;
}

export function filterSpeakersByTrack(
  list: Speaker[],
  track: TrackFilterValue,
): Speaker[] {
  return track === "all" ? list : list.filter((speaker) => speaker.track === track);
}

/** Returns one page of speakers, optionally filtered by track. */
export async function getSpeakers({
  track = "all",
  offset = 0,
  limit,
}: GetSpeakersParams = {}): Promise<SpeakerPage> {
  await simulateLatency();

  const filtered = filterSpeakersByTrack(speakers, track);
  const end = limit === undefined ? filtered.length : offset + limit;

  return {
    speakers: filtered.slice(offset, end),
    total: filtered.length,
    hasMore: end < filtered.length,
  };
}

export async function getSpeakerById(id: string): Promise<Speaker | undefined> {
  await simulateLatency();
  return speakers.find((speaker) => speaker.id === id);
}
