import { tracks } from "@/data/tracks";
import type { Track, TrackId } from "@/types";
import { simulateLatency } from "./apiClient";

export async function getTracks(): Promise<Track[]> {
  await simulateLatency();
  return tracks;
}

export function getTrackName(trackId: TrackId): string {
  return tracks.find((track) => track.id === trackId)?.name ?? trackId;
}
