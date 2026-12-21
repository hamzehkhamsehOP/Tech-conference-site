import { formatTimeRange, getDay } from "@/lib/schedule";
import { trackStyles } from "@/lib/trackStyles";
import type { ConferenceDay, SessionWithSpeaker, Speaker } from "@/types";
import { ArrowRightIcon, MapPinIcon } from "@devhorizon/ui";
import { SaveButton } from "../SaveButton";
import { SpeakerPhoto } from "../SpeakerPhoto";
import { Chip, TrackTag } from "../TrackTag";
import { ModalSection } from "./ModalSection";

interface SpeakerDetailsProps {
  titleId: string;
  speaker: Speaker;
  sessions: SessionWithSpeaker[];
  days: ConferenceDay[];
  onSelectSession: (session: SessionWithSpeaker) => void;
}

export function SpeakerDetails({ titleId, speaker, sessions, days, onSelectSession }: SpeakerDetailsProps) {
  return (
    <article>
      <header className="grid sm:grid-cols-[220px_1fr]">
        <SpeakerPhoto
          speaker={speaker}
          sizes="(min-width: 640px) 220px, 100vw"
          className="aspect-[316/249] w-full sm:aspect-auto sm:h-full sm:min-h-56"
        />
        <div className="px-6 py-6 pr-16 sm:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-lime">
            {"// Speaker"}
          </p>
          <h2 id={titleId} className="mt-2 font-display text-3xl font-semibold lowercase leading-tight sm:text-4xl">
            {speaker.name}
          </h2>
          <p className="mt-2 font-mono text-xs uppercase leading-relaxed tracking-wider text-mute">
            {speaker.role} @{speaker.company}
          </p>
          <p className="mt-2 flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-mute">
            <MapPinIcon width={14} height={14} /> {speaker.location}
          </p>
          <div className="mt-4">
            <TrackTag track={speaker.track} />
          </div>
        </div>
      </header>

      <div className="space-y-8 border-t border-line px-6 py-7 sm:px-8">
        <ModalSection code="About" label="About">
          <p className="text-sm leading-relaxed text-fg/90">{speaker.bio}</p>
        </ModalSection>

        <ModalSection code="Expertise" label="Expertise">
          <ul className="flex flex-wrap gap-2">
            {speaker.expertise.map((skill) => (
              <li key={skill}>
                <Chip>{skill}</Chip>
              </li>
            ))}
          </ul>
        </ModalSection>

        <ModalSection
          code={sessions.length === 1 ? "Session" : `Sessions (${sessions.length})`}
          label={sessions.length === 1 ? "Session" : `Sessions (${sessions.length})`}
        >
          <ul className="space-y-3">
            {sessions.map((session) => {
              const day = getDay(days, session.dayId);
              return (
                <li
                  key={session.id}
                  className={`flex flex-col gap-3 p-4 text-ink sm:flex-row sm:items-center ${trackStyles[session.track].bg}`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectSession(session)}
                    className="group flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                  >
                    <span className="flex items-center gap-2 font-display text-lg font-semibold lowercase leading-snug">
                      {session.title}
                      <ArrowRightIcon className="shrink-0 transition group-hover:translate-x-1" />
                    </span>
                    <span className="mt-1 block font-mono text-[11px] uppercase tracking-wider text-ink/70">
                      {day?.label} / {day?.date} / {formatTimeRange(session)} / {session.room}
                    </span>
                  </button>
                  <SaveButton sessionId={session.id} sessionTitle={session.title} />
                </li>
              );
            })}
          </ul>
        </ModalSection>
      </div>
    </article>
  );
}
