import { conference } from "@/data/conference";
import { formatTime, getDay } from "@/lib/schedule";
import { inkButton } from "@/lib/ui";
import type { ConferenceDay, SessionWithSpeaker } from "@/types";
import Image from "next/image";
import { ArrowRightIcon } from "@devhorizon/ui";

interface HeroProps {
  featured: SessionWithSpeaker;
  days: ConferenceDay[];
  onViewTalk: () => void;
}

export function Hero({ featured, days, onViewTalk }: HeroProps) {
  const day = getDay(days, featured.dayId);

  return (
    <section aria-labelledby="hero-heading" className="grid gap-8 lg:grid-cols-[1.42fr_1fr]">
      <div className="relative flex min-h-[340px] flex-col overflow-hidden bg-cream px-6 pt-6 pb-5 text-ink sm:min-h-[400px] sm:px-8 sm:pt-8">
        <span
          aria-hidden="true"
          className="text-outline pointer-events-none absolute top-[50%] left-[15%] select-none sm:top-[37%] font-display text-[clamp(4rem,9vw,8.25rem)] font-bold leading-none"
        >
          {conference.watermark}
        </span>
        <h1
          id="hero-heading"
          className="relative font-display text-[clamp(2.75rem,5.3vw,4.75rem)] font-bold leading-[0.95] tracking-tight"
        >
          {conference.headline}
          <span aria-hidden="true" className="animate-blink">
            _
          </span>
        </h1>
        <div className="relative mt-auto flex flex-wrap justify-between gap-2 border-t-2 border-ink pt-4 font-mono text-xs uppercase tracking-wider sm:text-sm">
          <span>{conference.datesShort}</span>
          <span>{conference.venueShort}</span>
        </div>
      </div>

      <div className="relative min-h-[400px] overflow-hidden bg-keynote text-ink">
        <Image
          src={conference.featuredPhoto}
          alt=""
          width={287}
          height={396}
          preload
          className="pointer-events-none absolute right-0 bottom-0 h-[50%] w-auto sm:h-full"
        />
        <div className="relative flex h-full min-h-[400px] max-w-[62%] flex-col p-6 sm:max-w-[58%]">
          <p className="font-mono text-xs uppercase tracking-wider">{"// Featured keynote"}</p>
          <p className="mt-3 font-display text-[28px] font-semibold lowercase leading-tight">
            {featured.speaker.name}
          </p>
          <p className="mt-2 font-mono text-xs uppercase leading-relaxed tracking-wider text-ink/75">
            {featured.speaker.role}
            <br />@{featured.speaker.company}
          </p>

          <p className="mt-10 font-mono text-sm font-semibold uppercase leading-snug tracking-wide">
            {featured.title}
          </p>
          <p className="mt-2 font-mono text-xs uppercase tracking-normal text-ink/75 sm:tracking-wider">
            {day?.date} / {formatTime(featured.startTime)} / {featured.room}
          </p>

          <div className="mt-auto pt-8">
            <button type="button" onClick={onViewTalk} aria-haspopup="dialog" className={inkButton}>
              View talk <ArrowRightIcon width={18} height={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
