import Link from "next/link";
import { conference } from "@/data/conference";
import { tracks } from "@/data/tracks";
import { focusRing } from "@/lib/ui";

const navigate = [
  { href: "/", label: "Home" },
  { href: "/#schedule", label: "Schedule" },
  { href: "/#speakers", label: "Speakers" },
  { href: "/my-schedule", label: "My Schedule" },
];

const columnHeading = "font-mono text-[13px] font-bold uppercase tracking-wider text-lime";
const footerLink = `text-sm text-mute transition hover:text-lime ${focusRing}`;

export function Footer() {
  return (
    <footer className="mx-auto mt-16 w-full max-w-[1440px] px-5 sm:px-10">
      <div className="flex flex-col gap-12 border-t border-line py-12 lg:flex-row lg:justify-between">
        <div className="max-w-sm">
          <p className="font-display text-2xl font-bold text-lime">{conference.logo}</p>
          <p className="mt-4 text-sm leading-relaxed text-mute">{conference.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-20">
          <nav aria-labelledby="footer-navigate">
            <h2 id="footer-navigate" className={columnHeading}>
              <span aria-hidden="true">{"// "}</span>Navigate
            </h2>
            <ul className="mt-4 space-y-3">
              {navigate.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLink}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={columnHeading}>
              <span aria-hidden="true">{"// "}</span>Tracks
            </h2>
            <ul className="mt-4 space-y-3">
              {tracks.map((track) => (
                <li key={track.id}>
                  <Link href="/#tracks" className={footerLink}>
                    {track.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={columnHeading}>
              <span aria-hidden="true">{"// "}</span>Venue
            </h2>
            <address className="mt-4 text-sm not-italic leading-relaxed text-mute">
              {conference.venue}
              <br />
              {conference.city}
              <br />
              {conference.dates}
            </address>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 font-mono text-[11px] uppercase tracking-wider text-mute">
        <p>© 2026 DevHorizon. All rights reserved.</p>
        <a href="#top" className={`transition hover:text-lime ${focusRing}`}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
