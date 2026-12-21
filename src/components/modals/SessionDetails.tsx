import { formatTimeRange, getDay } from "@/lib/schedule";
import { trackStyles } from "@/lib/trackStyles";
import { getTrackName } from "@/services/trackService";
import type { ConferenceDay, SessionWithSpeaker, Speaker } from "@/types";
import { ArrowRightIcon } from "@devhorizon/ui";
import { SaveButton } from "../SaveButton";
import { SpeakerPhoto } from "../SpeakerPhoto";
import { Chip } from "../TrackTag";
import { ModalSection } from "./ModalSection";

interface SessionDetailsProps {
  titleId: string;
  session: SessionWithSpeaker;
  days: ConferenceDay[];
  onSelectSpeaker: (speaker: Speaker) => void;
}

export function SessionDetails({ titleId, session, days, onSelectSpeaker }: SessionDetailsProps) {
  const day = getDay(days, session.dayId);
  const { speaker } = session;

  return (
    <article>
      <header className={`bg-grid px-6 pt-6 pb-7 pr-16 text-ink sm:px-8 ${trackStyles[session.track].bg}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-xs font-bold uppercase tracking-wider">
            {`// ${getTrackName(session.track)}`}
          </span>
          <Chip tone="light">{session.format}</Chip>
          <Chip tone="light">{session.level}</Chip>
        </div>
        <h2 id={titleId} className="mt-4 font-display text-3xl font-semibold lowercase leading-tight sm:text-4xl">
          {session.title}
        </h2>
        <p className="mt-4 font-mono text-xs uppercase tracking-wider text-ink/80">
          {day?.label} / {day?.date} / {formatTimeRange(session)} / {session.room}
        </p>
      </header>

      <div className="space-y-8 px-6 py-7 sm:px-8">
        <ModalSection code="Abstract" label="Abstract">
          <p className="text-sm leading-relaxed text-fg/90">{session.abstract}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {session.tags.map((tag) => (
              <li key={tag}>
                <Chip>#{tag}</Chip>
              </li>
            ))}
          </ul>
        </ModalSection>

        <ModalSection code="Speaker" label="Speaker">
          <div className="flex flex-col gap-4 border border-line p-4 sm:flex-row">
            <SpeakerPhoto
              speaker={speaker}
              sizes="112px"
              className="size-28 shrink-0"
              initialsClassName="text-3xl"
            />
            <div className="min-w-0">
              <p className="font-display text-2xl font-medium lowercase">{speaker.name}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider text-mute">
                {speaker.role} @{speaker.company}
              </p>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-fg/80">{speaker.bio}</p>
              <button
                type="button"
                onClick={() => onSelectSpeaker(speaker)}
                className="mt-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-lime hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
              >
                View speaker profile <ArrowRightIcon />
              </button>
            </div>
          </div>
        </ModalSection>

        <footer className="flex justify-end border-t border-line pt-6">
          <SaveButton sessionId={session.id} sessionTitle={session.title} tone="primary" />
        </footer>
      </div>
    </article>
  );
}
