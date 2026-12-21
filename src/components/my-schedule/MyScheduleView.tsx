import { useIsClient } from "@/hooks/useIsClient";
import { useSavedSessions } from "@/hooks/useSavedSessions";
import { findConflicts } from "@/lib/schedule";
import { focusRing, outlineButton } from "@/lib/ui";
import type { ConferenceDay, SessionWithSpeaker } from "@/types";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AlertIcon, ArrowRightIcon, CloseIcon, TrashIcon } from "../icons";
import { ConferenceModal, type ModalState } from "../modals/ConferenceModal";
import { SectionHeading } from "../SectionHeading";
import { SessionTicket } from "../SessionTicket";

interface MyScheduleViewProps {
  sessions: SessionWithSpeaker[];
  days: ConferenceDay[];
}

export function MyScheduleView({ sessions, days }: MyScheduleViewProps) {
  const isClient = useIsClient();
  const { savedIds, remove, clear } = useSavedSessions();
  const [modal, setModal] = useState<ModalState>(null);

  const saved = useMemo(
    () => sessions.filter((session) => savedIds.includes(session.id)),
    [sessions, savedIds],
  );
  const conflicts = useMemo(() => findConflicts(saved), [saved]);

  function handleClear() {
    if (window.confirm("Remove all sessions from My Schedule?")) clear();
  }

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-10 sm:px-10 sm:pt-14">
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
        <div>
          <p className="font-mono text-[13px] font-bold uppercase tracking-wider text-lime">
            {"// MY_SCHEDULE"}
          </p>
          <h1 className="mt-3 font-display text-5xl font-bold lowercase leading-none tracking-tight sm:text-7xl">
            my schedule
            <span aria-hidden="true" className="animate-blink text-lime">
              _
            </span>
          </h1>
          <p className="mt-4 font-mono text-xs uppercase tracking-wider text-mute">
            {isClient
              ? `${saved.length} ${saved.length === 1 ? "session" : "sessions"} saved · stored on this device, no sign-in needed`
              : "Loading your saved sessions…"}
          </p>
        </div>
        {isClient && saved.length > 0 && (
          <button type="button" onClick={handleClear} className={outlineButton}>
            <TrashIcon /> Clear all
          </button>
        )}
      </header>

      {!isClient ? (
        <ScheduleSkeleton />
      ) : saved.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="mt-10 space-y-12">
          {days.map((day) => {
            const daySessions = saved.filter((session) => session.dayId === day.id);
            if (daySessions.length === 0) return null;
            return (
              <section key={day.id} aria-labelledby={`${day.id}-heading`}>
                <SectionHeading
                  id={`${day.id}-heading`}
                  code={`${day.label.replace(" ", "_")} — ${day.date}`}
                  label={`${day.label}, ${day.date}`}
                  aside={`${daySessions.length} ${daySessions.length === 1 ? "session" : "sessions"}`}
                />
                <ol className="mt-5 space-y-4">
                  {daySessions.map((session) => {
                    const clashing = conflicts.get(session.id) ?? [];
                    return (
                      <li key={session.id}>
                        <SessionTicket
                          session={session}
                          day={day}
                          onOpen={() => setModal({ kind: "session", session })}
                          action={
                            <button
                              type="button"
                              onClick={() => remove(session.id)}
                              aria-label={`Remove “${session.title}” from My Schedule`}
                              className="inline-flex items-center gap-1.5 border border-ink/60 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink transition hover:bg-ink hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
                            >
                              <CloseIcon width={13} height={13} /> Remove
                            </button>
                          }
                          notice={
                            clashing.length > 0 && (
                              <p className="mt-3 inline-flex items-start gap-2 border border-dashed border-ink/70 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider">
                                <AlertIcon width={14} height={14} className="mt-px shrink-0" />
                                <span>
                                  Overlaps with{" "}
                                  {clashing.map((other) => `“${other.title}”`).join(", ")}
                                </span>
                              </p>
                            )
                          }
                        />
                      </li>
                    );
                  })}
                </ol>
              </section>
            );
          })}
        </div>
      )}

      <ConferenceModal state={modal} onChange={setModal} sessions={sessions} days={days} />
    </div>
  );
}

function EmptyState() {
  return (
    <div className="mt-10 flex flex-col items-center border border-dashed border-line px-6 py-20 text-center">
      <p className="font-display text-3xl font-semibold lowercase sm:text-4xl">
        no sessions saved yet<span className="text-lime">_</span>
      </p>
      <p className="mt-4 max-w-md font-mono text-xs uppercase leading-relaxed tracking-wider text-mute">
        Browse the schedule and press <span className="text-fg">Save</span> on the sessions you
        don’t want to miss. They’ll show up here.
      </p>
      <Link href="/#schedule" className={`${outlineButton} mt-8 ${focusRing}`}>
        Browse the schedule <ArrowRightIcon />
      </Link>
    </div>
  );
}

function ScheduleSkeleton() {
  return (
    <div className="mt-10 space-y-4" aria-hidden="true">
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="h-36 animate-pulse border border-line bg-ink-2" />
      ))}
    </div>
  );
}
