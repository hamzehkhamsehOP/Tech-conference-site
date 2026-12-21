import { useState } from "react";
import { getDay, pickHighlights } from "@/lib/schedule";
import { outlineButton } from "@/lib/ui";
import type { ConferenceDay, SessionWithSpeaker } from "@/types";
import { SectionHeading } from "../SectionHeading";
import { SessionTicket } from "../SessionTicket";

const HIGHLIGHT_COUNT = 4;

interface ScheduleSectionProps {
  /** Sessions already filtered by the selected track, in schedule order. */
  sessions: SessionWithSpeaker[];
  days: ConferenceDay[];
  trackName: string | null;
  onOpenSession: (session: SessionWithSpeaker) => void;
}

export function ScheduleSection({ sessions, days, trackName, onOpenSession }: ScheduleSectionProps) {
  const [expanded, setExpanded] = useState(false);

  const canExpand = sessions.length > HIGHLIGHT_COUNT;
  const showAll = expanded || !canExpand;
  const visible = showAll ? sessions : pickHighlights(sessions, HIGHLIGHT_COUNT);

  function handleShowHighlights() {
    setExpanded(false);
    document.getElementById("schedule")?.scrollIntoView({ behavior: "smooth" });
  }

  const renderTicket = (session: SessionWithSpeaker, headingLevel: "h3" | "h4" = "h3") => (
    <li key={session.id}>
      <SessionTicket
        session={session}
        day={getDay(days, session.dayId)}
        onOpen={() => onOpenSession(session)}
        headingLevel={headingLevel}
      />
    </li>
  );

  return (
    <section id="schedule" aria-labelledby="schedule-heading" className="scroll-mt-28">
      <SectionHeading
        id="schedule-heading"
        code={showAll ? "FULL_SCHEDULE" : "SCHEDULE_HIGHLIGHTS"}
        label={showAll ? "Full schedule" : "Schedule highlights"}
        aside={
          <span aria-live="polite">
            {visible.length} of {sessions.length} sessions
            {trackName ? ` · ${trackName}` : ""}
          </span>
        }
      />

      {sessions.length === 0 ? (
        <p className="mt-5 border border-dashed border-line p-6 font-mono text-sm uppercase tracking-wider text-mute">
          No sessions in this track yet.
        </p>
      ) : showAll ? (
        <div className="mt-5 space-y-10">
          {days.map((day) => {
            const daySessions = visible.filter((session) => session.dayId === day.id);
            if (daySessions.length === 0) return null;
            return (
              <div key={day.id}>
                <h3 className="flex items-center gap-4 font-mono text-sm font-semibold uppercase tracking-wider text-fg">
                  {day.label.replace(" ", "_")} — {day.date}
                  <span aria-hidden="true" className="h-px flex-1 bg-line" />
                </h3>
                <ol className="mt-4 space-y-4">{daySessions.map((s) => renderTicket(s, "h4"))}</ol>
              </div>
            );
          })}
        </div>
      ) : (
        <ol className="mt-5 space-y-4">{visible.map((s) => renderTicket(s))}</ol>
      )}

      {canExpand && (
        <div className="mt-10 flex justify-center">
          {expanded ? (
            <button type="button" onClick={handleShowHighlights} className={outlineButton}>
              Show highlights only
            </button>
          ) : (
            <button type="button" onClick={() => setExpanded(true)} className={outlineButton}>
              View full schedule
              <span className="bg-lime px-1.5 text-[11px] font-bold leading-5 text-ink">
                +{sessions.length - visible.length}
              </span>
            </button>
          )}
        </div>
      )}
    </section>
  );
}
