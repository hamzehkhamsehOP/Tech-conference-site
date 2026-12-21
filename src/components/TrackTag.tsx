import { trackStyles } from "@/lib/trackStyles";
import { getTrackName } from "@/services/trackService";
import type { TrackId } from "@/types";

export function TrackTag({ track }: { track: TrackId }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink ${trackStyles[track].bg}`}
    >
      {getTrackName(track)}
    </span>
  );
}

export function Chip({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <span
      className={`inline-flex items-center border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
        tone === "dark" ? "border-line text-mute" : "border-ink/30 text-ink/80"
      }`}
    >
      {children}
    </span>
  );
}
