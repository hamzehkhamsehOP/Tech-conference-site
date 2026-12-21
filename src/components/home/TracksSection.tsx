import { trackStyles } from "@/lib/trackStyles";
import { focusRing } from "@/lib/ui";
import type { Track, TrackFilterValue } from "@/types";
import { SectionHeading } from "../SectionHeading";

interface TracksSectionProps {
  tracks: Track[];
  value: TrackFilterValue;
  onChange: (value: TrackFilterValue) => void;
}

/** The track cards double as the filter for speakers and the schedule. */
export function TracksSection({ tracks, value, onChange }: TracksSectionProps) {
  const activeTrack = tracks.find((track) => track.id === value);

  return (
    <section id="tracks" aria-labelledby="tracks-heading" className="scroll-mt-28">
      <SectionHeading
        id="tracks-heading"
        code="TRACKS"
        label="Tracks"
        aside={
          activeTrack ? (
            <span className="flex items-center gap-3">
              <span>
                Filtering by <span className="text-fg">{activeTrack.name}</span>
              </span>
              <button
                type="button"
                onClick={() => onChange("all")}
                className={`border border-fg/60 px-2 py-0.5 uppercase tracking-wider text-fg transition hover:border-lime hover:text-lime ${focusRing}`}
              >
                Clear ×
              </button>
            </span>
          ) : (
            "Select a track to filter speakers & schedule"
          )
        }
      />

      <div role="group" aria-label="Filter by track" className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tracks.map((track) => {
          const active = value === track.id;
          const dimmed = value !== "all" && !active;
          return (
            <button
              key={track.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(active ? "all" : track.id)}
              className={`border px-5 py-4 text-left transition ${focusRing} ${
                active
                  ? `${trackStyles[track.id].bg} border-ink shadow-hard-lime`
                  : `border-fg/90 shadow-hard-fg hover:-translate-x-px hover:-translate-y-px hover:shadow-hard-lime ${dimmed ? "opacity-55 hover:opacity-100" : ""}`
              }`}
            >
              <span
                className={`block font-display text-[22px] font-medium lowercase ${
                  active ? "text-ink" : trackStyles[track.id].text
                }`}
              >
                {track.name}
              </span>
              <span
                className={`mt-1.5 block whitespace-pre-line font-mono text-xs uppercase leading-relaxed tracking-wider ${
                  active ? "text-ink/75" : "text-mute"
                }`}
              >
                {track.description}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
