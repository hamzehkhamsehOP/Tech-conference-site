import { outlineButton } from "@/lib/ui";
import { SPEAKERS_PAGE_SIZE } from "@/services/speakerService";
import type { Session, Speaker, SpeakerPage } from "@/types";
import { Spinner } from "../icons";
import { SectionHeading } from "../SectionHeading";
import { SpeakerCard, SpeakerCardSkeleton } from "../SpeakerCard";

export type SpeakersStatus = "idle" | "filtering" | "loading-more" | "error";

interface SpeakersSectionProps {
  page: SpeakerPage;
  status: SpeakersStatus;
  trackName: string | null;
  talks: Map<string, Session>;
  onOpenSpeaker: (speaker: Speaker) => void;
  onViewAll: () => void;
  onShowFewer: () => void;
  onRetry: () => void;
}

export function SpeakersSection({
  page,
  status,
  trackName,
  talks,
  onOpenSpeaker,
  onViewAll,
  onShowFewer,
  onRetry,
}: SpeakersSectionProps) {
  const remaining = page.total - page.speakers.length;
  const busy = status === "filtering" || status === "loading-more";
  const expanded = page.speakers.length > SPEAKERS_PAGE_SIZE;

  return (
    <section id="speakers" aria-labelledby="speakers-heading" className="scroll-mt-28">
      <SectionHeading
        id="speakers-heading"
        code={expanded ? "ALL_SPEAKERS" : "FEATURED_SPEAKERS"}
        label={expanded ? "All speakers" : "Featured speakers"}
        aside={
          <span aria-live="polite">
            Showing {page.speakers.length} of {page.total}
            {trackName ? ` · ${trackName}` : ""}
          </span>
        }
      />

      {status === "error" ? (
        <div className="mt-5 border border-dashed border-rose-300 p-6 text-rose-200">
          <p className="font-mono text-sm uppercase tracking-wider">Couldn’t load speakers.</p>
          <button type="button" onClick={onRetry} className={`${outlineButton} mt-4`}>
            Try again
          </button>
        </div>
      ) : page.speakers.length === 0 ? (
        <p className="mt-5 border border-dashed border-line p-6 font-mono text-sm uppercase tracking-wider text-mute">
          No speakers in this track yet.
        </p>
      ) : (
        <ul
          aria-busy={busy}
          className={`mt-5 grid gap-6 transition-opacity sm:grid-cols-2 lg:grid-cols-4 ${
            status === "filtering" ? "opacity-40" : ""
          }`}
        >
          {page.speakers.map((speaker) => (
            <li key={speaker.id}>
              <SpeakerCard
                speaker={speaker}
                talk={talks.get(speaker.id)}
                onOpen={() => onOpenSpeaker(speaker)}
              />
            </li>
          ))}
          {status === "loading-more" &&
            Array.from({ length: remaining }, (_, index) => (
              <li key={`skeleton-${index}`} aria-hidden="true">
                <SpeakerCardSkeleton />
              </li>
            ))}
        </ul>
      )}

      <div className="mt-10 flex justify-center">
        {page.hasMore ? (
          <button type="button" onClick={onViewAll} disabled={busy} className={outlineButton}>
            {status === "loading-more" ? (
              <>
                <Spinner /> Loading speakers
              </>
            ) : (
              <>
                View all speakers
                <span className="bg-lime px-1.5 text-[11px] font-bold leading-5 text-ink">+{remaining}</span>
              </>
            )}
          </button>
        ) : (
          expanded && (
            <button type="button" onClick={onShowFewer} className={outlineButton}>
              Show featured only
            </button>
          )
        )}
      </div>
    </section>
  );
}
