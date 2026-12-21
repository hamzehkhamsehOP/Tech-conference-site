
export const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime";

export const outlineButton = `inline-flex items-center justify-center gap-2 border border-fg px-6 py-3 font-mono text-sm font-medium uppercase tracking-wider text-fg shadow-hard-fg transition hover:border-lime hover:text-lime hover:shadow-hard-lime disabled:cursor-wait disabled:opacity-70 ${focusRing}`;

export const inkButton = `inline-flex items-center justify-center gap-3 border-2 border-ink px-5 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-ink shadow-hard-ink transition hover:-translate-x-px hover:-translate-y-px hover:bg-ink hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`;

export const monoLabel = "font-mono text-xs uppercase tracking-wider";
