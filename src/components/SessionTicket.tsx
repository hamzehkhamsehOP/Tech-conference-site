import { formatTime } from "@/lib/schedule";
import { trackStyles } from "@/lib/trackStyles";
import { getTrackName } from "@/services/trackService";
import type { ConferenceDay, SessionWithSpeaker } from "@/types";
import { Chip } from "conference-site-package";
import type { ReactNode } from "react";
import { Barcode } from "./Barcode";
import { SaveButton } from "./SaveButton";

interface SessionTicketProps {
  session: SessionWithSpeaker;
  day?: ConferenceDay;
  onOpen: () => void;
  /** Button next to "Show details". Defaults to the Save toggle. */
  action?: ReactNode;
  /** Extra line under the actions, e.g. a time-conflict warning. */
  notice?: ReactNode;
  /** Heading level for the title, to fit the surrounding outline. */
  headingLevel?: "h3" | "h4";
}

/**
 * A schedule entry styled as a ticket: track strip, pastel body and a stub
 * with the time and a barcode. The whole ticket opens the session modal via
 * the "Show details" button's stretched ::after overlay; the action button
 * sits above that overlay so the two buttons don't nest.
 */
export function SessionTicket({
  session,
  day,
  onOpen,
  action,
  notice,
  headingLevel: Heading = "h3",
}: SessionTicketProps) {
  const trackName = getTrackName(session.track);

  return (
    <article className="group relative flex min-h-36 transition hover:-translate-y-0.5 hover:shadow-hard-lime">
      <div className="flex w-8 shrink-0 items-center justify-center border border-r-0 border-line bg-ink-2 sm:w-9">
        <span className="rotate-180 font-mono text-[10px] uppercase tracking-[0.15em] text-fg/85 [writing-mode:vertical-rl]">
          {trackName}
        </span>
      </div>

      <div className={`flex min-w-0 flex-1 text-ink ${trackStyles[session.track].bg}`}>
        <div className="min-w-0 flex-1 px-4 py-4 sm:px-6 sm:py-5">
          <Heading className="font-display text-xl font-semibold lowercase leading-tight sm:text-[28px]">
            {session.title}
          </Heading>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider">
            <span className="font-bold">{session.speaker.name}</span>
            <span className="text-ink/60">{` // ${session.speaker.company}`}</span>
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <button
              type="button"
              onClick={onOpen}
              aria-haspopup="dialog"
              aria-label={`Show details: ${session.title}`}
              className="font-mono text-[11px] uppercase tracking-wider text-ink/80 transition after:absolute after:inset-0 after:content-[''] hover:text-ink focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-lime"
            >
              <span aria-hidden="true">+ </span>Show details
            </button>
            <div className="relative z-10">
              {action ?? <SaveButton sessionId={session.id} sessionTitle={session.title} />}
            </div>
            {session.format !== "Talk" && <Chip tone="light">{session.format}</Chip>}
          </div>

          {notice}
        </div>

        <div className="flex w-24 shrink-0 flex-col items-center justify-center border-l-2 border-dashed border-ink/80 px-3 py-3 text-center sm:w-36">
          <p className="font-display text-lg font-bold leading-none sm:text-xl">
            {formatTime(session.startTime)}
          </p>
          <p className="mt-1 font-mono text-[11px] text-ink/70">{formatTime(session.endTime)}</p>
          <Barcode seed={session.id} className="mt-2 h-9 w-full max-w-24" />
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em]">
            {day?.label ?? session.dayId}
          </p>
        </div>
      </div>
    </article>
  );
}
