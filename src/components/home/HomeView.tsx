import { filterSessionsByTrack } from "@/services/scheduleService";
import { getSpeakers, SPEAKERS_PAGE_SIZE } from "@/services/speakerService";
import type {
  ConferenceDay,
  Session,
  SessionWithSpeaker,
  SpeakerPage,
  Track,
  TrackFilterValue,
} from "@/types";
import { useMemo, useRef, useState } from "react";
import { ConferenceModal, type ModalState } from "../modals/ConferenceModal";
import { Hero } from "./Hero";
import { ScheduleSection } from "./ScheduleSection";
import { SpeakersSection, type SpeakersStatus } from "./SpeakersSection";
import { TracksSection } from "./TracksSection";

interface HomeViewProps {
  initialSpeakers: SpeakerPage;
  sessions: SessionWithSpeaker[];
  featured: SessionWithSpeaker;
  days: ConferenceDay[];
  tracks: Track[];
}

export function HomeView({ initialSpeakers, sessions, featured, days, tracks }: HomeViewProps) {
  const [track, setTrack] = useState<TrackFilterValue>("all");
  const [speakerPage, setSpeakerPage] = useState(initialSpeakers);
  const [speakersStatus, setSpeakersStatus] = useState<SpeakersStatus>("idle");
  const [modal, setModal] = useState<ModalState>(null);

  const latestRequest = useRef(0);

  const filteredSessions = useMemo(() => filterSessionsByTrack(sessions, track), [sessions, track]);
  const trackName = track === "all" ? null : (tracks.find((t) => t.id === track)?.name ?? null);

  const talks = useMemo(() => {
    const map = new Map<string, Session>();
    for (const session of sessions) {
      if (!map.has(session.speakerId)) map.set(session.speakerId, session);
    }
    return map;
  }, [sessions]);

  async function loadSpeakers(
    status: SpeakersStatus,
    request: () => Promise<SpeakerPage>,
    apply: (result: SpeakerPage) => void,
  ) {
    const requestId = ++latestRequest.current;
    setSpeakersStatus(status);
    try {
      const result = await request();
      if (requestId !== latestRequest.current) return;
      apply(result);
      setSpeakersStatus("idle");
    } catch {
      if (requestId === latestRequest.current) setSpeakersStatus("error");
    }
  }

  function loadFirstPage(nextTrack: TrackFilterValue) {
    return loadSpeakers(
      "filtering",
      () => getSpeakers({ track: nextTrack, limit: SPEAKERS_PAGE_SIZE }),
      setSpeakerPage,
    );
  }

  function handleTrackChange(nextTrack: TrackFilterValue) {
    if (nextTrack === track) return;
    setTrack(nextTrack);
    loadFirstPage(nextTrack);
  }

  function handleViewAll() {
    loadSpeakers(
      "loading-more",
      () => getSpeakers({ track, offset: speakerPage.speakers.length }),
      (rest) =>
        setSpeakerPage((current) => ({
          speakers: [...current.speakers, ...rest.speakers],
          total: rest.total,
          hasMore: rest.hasMore,
        })),
    );
  }

  function handleShowFewer() {
    latestRequest.current++; // ignore anything still in flight
    setSpeakerPage((current) => ({
      ...current,
      speakers: current.speakers.slice(0, SPEAKERS_PAGE_SIZE),
      hasMore: current.total > SPEAKERS_PAGE_SIZE,
    }));
    setSpeakersStatus("idle");
    document.getElementById("speakers")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-14 px-5 pt-10 sm:px-10 sm:pt-14">
      <Hero
        featured={featured}
        days={days}
        onViewTalk={() => setModal({ kind: "session", session: featured })}
      />

      <TracksSection tracks={tracks} value={track} onChange={handleTrackChange} />

      <SpeakersSection
        page={speakerPage}
        status={speakersStatus}
        trackName={trackName}
        talks={talks}
        onOpenSpeaker={(speaker) => setModal({ kind: "speaker", speaker })}
        onViewAll={handleViewAll}
        onShowFewer={handleShowFewer}
        onRetry={() => void loadFirstPage(track)}
      />

      <ScheduleSection
        sessions={filteredSessions}
        days={days}
        trackName={trackName}
        onOpenSession={(session) => setModal({ kind: "session", session })}
      />

      <ConferenceModal state={modal} onChange={setModal} sessions={sessions} days={days} />
    </div>
  );
}
