import { useSavedSessions } from "@/hooks/useSavedSessions";
import { BookmarkIcon, CheckIcon, PlusIcon } from "@devhorizon/ui";

type Tone = "light" | "dark" | "primary";

interface SaveButtonProps {
  sessionId: string;
  sessionTitle: string;
  tone?: Tone;
  className?: string;
}

const styles: Record<Tone, { idle: string; saved: string; size: string }> = {
  light: {
    idle: "border-ink/60 text-ink hover:bg-ink hover:text-fg",
    saved: "border-ink bg-ink text-fg hover:bg-ink/85",
    size: "px-2.5 py-1 text-[11px]",
  },
  dark: {
    idle: "border-fg/70 text-fg hover:border-lime hover:text-lime",
    saved: "border-lime bg-lime text-ink hover:bg-lime/85",
    size: "px-2.5 py-1 text-[11px]",
  },
  primary: {
    idle: "border-lime bg-lime text-ink shadow-hard-fg hover:bg-lime/90",
    saved: "border-lime text-lime hover:bg-lime/10",
    size: "px-5 py-3 text-xs",
  },
};

export function SaveButton({ sessionId, sessionTitle, tone = "light", className = "" }: SaveButtonProps) {
  const { isSaved, toggle } = useSavedSessions();
  const saved = isSaved(sessionId);
  const style = styles[tone];

  const label = saved
    ? `Remove “${sessionTitle}” from My Schedule`
    : `Save “${sessionTitle}” to My Schedule`;

  const text =
    tone === "primary"
      ? saved
        ? "In my schedule"
        : "Add to my schedule"
      : saved
        ? "Saved"
        : "Save";

  const Icon = saved ? CheckIcon : tone === "primary" ? PlusIcon : BookmarkIcon;

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={label}
      title={label}
      onClick={(event) => {
        event.stopPropagation();
        toggle(sessionId);
      }}
      className={`inline-flex items-center justify-center gap-1.5 border font-mono font-semibold uppercase tracking-wider transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime ${style.size} ${saved ? style.saved : style.idle} ${className}`}
    >
      <Icon width={13} height={13} />
      {text}
    </button>
  );
}
