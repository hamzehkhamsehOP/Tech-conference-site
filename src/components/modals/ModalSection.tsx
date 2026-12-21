import type { ReactNode } from "react";

export function ModalSection({ code, label, children }: { code: string; label: string; children: ReactNode }) {
  return (
    <section>
      <h3 aria-label={label} className="font-mono text-xs font-bold uppercase tracking-wider text-lime">
        {`// ${code}`}
      </h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}
