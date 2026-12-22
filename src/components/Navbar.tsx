import { useSchedule } from '@/contexts/ScheduleContext';
import { conference } from "@/data/conference";
import { focusRing } from "@/lib/ui";
import Link from "next/link";
import { useRouter } from "next/router";
const links = [
  { href: "/", label: "Home", className: "hidden sm:inline-flex" },
  { href: "/#schedule", label: "Schedule", className: "hidden md:inline-flex" },
  { href: "/#speakers", label: "Speakers", className: "hidden md:inline-flex" },
  { href: "/my-schedule", label: "My Schedule", className: "inline-flex" },
] as const;

export function Navbar() {
  const { pathname } = useRouter();
  const {count} = useSchedule();

  return (
    <header className="sticky top-0 z-40 bg-ink/95 backdrop-blur-sm">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <nav aria-label="Main" className="flex h-20 items-center justify-between gap-4 border-b border-line">
          <Link
            href="/"
            className={`font-display text-xl font-bold tracking-tight text-lime sm:text-2xl ${focusRing}`}
          >
            {conference.logo}
          </Link>

          <ul className="flex items-center gap-3">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href} className={link.className}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex items-center gap-2 whitespace-nowrap border px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider transition sm:px-5 ${focusRing} ${
                      active
                        ? "border-lime text-lime shadow-hard-lime"
                        : "border-fg/80 text-fg hover:border-lime hover:text-lime"
                    }`}
                  >
                    {link.label}
                    {link.href === '/my-schedule' && count > 0 && (<span>{count}</span>)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
