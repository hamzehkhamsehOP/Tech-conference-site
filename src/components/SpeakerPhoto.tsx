import Image from "next/image";
import { trackStyles } from "@/lib/trackStyles";
import type { Speaker } from "@/types";

function initials(name: string) {
  return name
    .split(/[\s-]+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

interface SpeakerPhotoProps {
  speaker: Pick<Speaker, "name" | "track" | "photo">;
  /** Sizes hint for next/image, e.g. "(min-width: 1024px) 25vw, 50vw". */
  sizes: string;
  className?: string;
  /** Initials size for the placeholder. */
  initialsClassName?: string;
}

/**
 * The speaker's photo on a pastel grid background. Speakers without a photo
 * get their initials on the same background, so cards always line up.
 */
export function SpeakerPhoto({
  speaker,
  sizes,
  className = "",
  initialsClassName = "text-6xl",
}: SpeakerPhotoProps) {
  return (
    <div className={`relative overflow-hidden ${trackStyles[speaker.track].bg} ${className}`}>
      {speaker.photo ? (
        <Image
          src={speaker.photo}
          alt=""
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      ) : (
        <div className="bg-grid absolute inset-0 grid place-items-center" aria-hidden="true">
          <span className={`font-display font-bold text-ink/80 ${initialsClassName}`}>
            {initials(speaker.name)}
          </span>
        </div>
      )}
    </div>
  );
}
