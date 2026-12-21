import { focusRing } from "@/lib/ui";
import type { Session, Speaker } from "@/types";
import { SpeakerPhoto } from "./SpeakerPhoto";

interface SpeakerCardProps {
  speaker: Speaker;
  /** The speaker's first session, shown in lime at the bottom of the card. */
  talk?: Session;
  onOpen: () => void;
}

export function SpeakerCard({ speaker, talk, onOpen }: SpeakerCardProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className={`group flex h-full w-full flex-col border border-line bg-ink-2 text-left transition hover:-translate-y-0.5 hover:border-lime hover:shadow-hard-lime ${focusRing}`}
    >
      <SpeakerPhoto
        speaker={speaker}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="aspect-[316/249] w-full"
      />
      <span className="flex flex-1 flex-col px-4 pt-4 pb-4">
        <span className="font-display text-[22px] font-medium lowercase leading-tight text-fg transition group-hover:text-lime">
          {speaker.name}
        </span>
        <span className="mt-1.5 font-mono text-xs uppercase leading-relaxed tracking-wider text-mute">
          {speaker.role} @{speaker.company}
        </span>
        {talk && (
          <span className="mt-auto block pt-4">
            <span className="block border-t border-line pt-3 font-mono text-xs font-semibold uppercase leading-relaxed tracking-wider text-lime">
              {talk.title}
            </span>
          </span>
        )}
      </span>
    </button>
  );
}

export function SpeakerCardSkeleton() {
  return (
    <div className="flex h-full flex-col border border-line bg-ink-2">
      <div className="aspect-[316/249] w-full animate-pulse bg-white/5" />
      <div className="space-y-3 p-4">
        <div className="h-5 w-40 animate-pulse bg-white/10" />
        <div className="h-3 w-48 animate-pulse bg-white/5" />
        <div className="mt-6 h-3 w-36 animate-pulse bg-lime/15" />
      </div>
    </div>
  );
}
