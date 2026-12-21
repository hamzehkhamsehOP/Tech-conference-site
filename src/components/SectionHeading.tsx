import type { ReactNode } from "react";

interface SectionHeadingProps {
  id?: string;
  code: string;
  label: string;
  aside?: ReactNode;
  as?: "h1" | "h2";
}

export function SectionHeading({ id, code, label, aside, as: Tag = "h2" }: SectionHeadingProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
      <Tag
        id={id}
        aria-label={label}
        className="font-mono text-[13px] font-bold uppercase tracking-wider text-lime"
      >
        {`// ${code}`}
      </Tag>
      {aside && (
        <div className="font-mono text-xs uppercase tracking-wider text-mute">{aside}</div>
      )}
    </div>
  );
}
