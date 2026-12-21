# DEVHORIZON_26 — conference site

A multi-page tech conference site built with **Next.js 16 (Pages Router)**, **TypeScript** and **Tailwind CSS v4**. Speakers and sessions are demo data.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
npm test         # unit tests in watch mode (npm run test:run runs them once)
npm run test:coverage   # run once with a coverage report for the components (coverage/index.html)
```

## Features

| Requirement | Where |
| --- | --- |
| Two pages: Home and My Schedule | `src/pages/index.tsx` (`/`), `src/pages/my-schedule.tsx` (`/my-schedule`) |
| Services files | `src/services/` |
| Click a speaker → modal with speaker data | `SpeakerCard` → `ConferenceModal` → `SpeakerDetails` |
| "View all speakers" loads more speakers | `SpeakersSection` + `getSpeakers({ offset })` in `speakerService` (8 featured, 12 total) |
| Click a session → modal with topic and speaker data | `SessionTicket` ("+ Show details") → `ConferenceModal` → `SessionDetails` |
| Track filter for speakers and sessions | The `// TRACKS` cards (`TracksSection`). Click a track to filter; click it again, or **Clear ×**, to reset |
| Save sessions without signing in, count in the navbar | `savedScheduleService` (localStorage) + `useSavedSessions` + the badge on **My Schedule** |

Also included:
- **Featured keynote:** "View talk" in the hero opens the keynote's modal.
- **Linked modals:** from a session you can open its speaker's profile, and from a speaker any of their sessions.
- **Schedule:** shows four highlights first; **View full schedule** expands to every session, grouped by day.
- **My Schedule:** groups saved sessions by day, warns about sessions that overlap, and stays in sync across browser tabs.

## Routing (Pages Router)

Every file in `src/pages/` is a route: `index.tsx` is `/` and `my-schedule.tsx` is `/my-schedule`.

- **Shared layout:** `_app.tsx` wraps every page in `Layout` (navbar + footer). Only the page inside changes when you navigate, so the navbar's saved-count badge never resets.
- **Data:** each page's `getStaticProps` calls the services at build time and passes the results to the page as props. Both pages are generated as static HTML (`●` in `npm run build`).
- **Titles:** `PageHead` (built on `next/head`) sets each page's `<title>` and description.
- **Links:** `<Link>` from `next/link` switches pages without a full reload. `/#schedule`, `/#speakers` and `/#tracks` are links to sections on Home, not separate routes.
- **Active link:** the navbar reads `useRouter().pathname` from `next/router` to highlight the current page.
- **Not routes:** the modals, the track filter and "view all" are state inside the page, so the URL doesn't change.

## Tests

Every component in `src/components/` has a unit test in `src/test/components/`, in the same subfolder (`components/home/HomeView.tsx` → `test/components/home/HomeView.test.tsx`), and together they cover 100% of the components. They use **Vitest**, **React Testing Library** and **jsdom**, set up as in the Next.js testing guide.

- **What they check:** what the user sees and can do: text, roles and accessible names, clicks and the keyboard, rather than class names or internals.
- **Data:** `src/test/fixtures.ts` has small made-up speakers and sessions for focused tests, plus the real demo data for the sections and pages.
- **Real services:** the views call the real services. `src/test/setup.ts` removes the simulated network delay, resets saved sessions after every test, and fills the gaps in jsdom: `<dialog>` (`showModal`, `close`, <kbd>Esc</kbd>) and scrolling.
- **Mocks:** only `next/router` (Navbar, Layout) and `next/head` (PageHead) are mocked. `HomeView`'s tests wrap `getSpeakers` in a spy so they can make one request slow or failing, which is how the stale-response and error states are tested.

## Design

Based on the DEVHORIZON_26 mockup:
- **Fonts:** Chakra Petch for display text and JetBrains Mono for everything else, loaded with `next/font`.
- **Colours:** a navy background with lime accents, and one pastel colour per track. All colours are defined in `src/styles/globals.css` under `@theme`.
- **Speaker photos:** in `public/speakers/`, cropped from the mockup at about 312×245 px. Replace them with the original high-resolution files when you have them. Speakers without a `photo` get their initials on a background in their track's colour.

## Project structure

```
src/
├── pages/                      # Each file is a route
│   ├── _app.tsx                # Wraps every page: global CSS, fonts, Layout (navbar + footer)
│   ├── _document.tsx           # The <html> and <body> tags (server only)
│   ├── index.tsx               # "/"            Home: getStaticProps loads data through the services
│   ├── my-schedule.tsx         # "/my-schedule" My Schedule
│   └── 404.tsx                 # Shown for any unknown URL
├── styles/globals.css          # Theme: colours, fonts, hard shadows, grid pattern
├── components/
│   ├── home/                   # HomeView (filter state), Hero, TracksSection, SpeakersSection, ScheduleSection
│   ├── my-schedule/            # MyScheduleView
│   ├── modals/                 # Modal (<dialog>), ConferenceModal, SpeakerDetails, SessionDetails
│   └── …                       # Layout, PageHead, Navbar, Footer, SpeakerCard, SessionTicket, SaveButton, …
├── data/                       # Demo data: speakers, sessions, tracks, conference info
├── services/
│   ├── speakerService.ts       # getSpeakers (filter + pagination), getSpeakerById
│   ├── scheduleService.ts      # getSessions (joined with speakers), getSessionById, getConferenceDays
│   ├── trackService.ts         # getTracks, getTrackName
│   ├── savedScheduleService.ts # saved sessions in localStorage (external store)
│   └── apiClient.ts            # simulated latency in the browser
├── hooks/                      # useSavedSessions, useIsClient
├── lib/                        # schedule helpers (highlights, conflicts), track colours, shared classes
├── test/
│   ├── components/             # Unit tests, in the same folders as src/components
│   ├── setup.ts                # Vitest setup: jsdom gaps, store reset, no fake latency
│   └── fixtures.ts             # Test speakers and sessions, plus the real demo data
└── types/                      # shared TypeScript types
```

### Notes

- **Async services:** the services are async even though the data is local, so you can swap them for real API calls without touching the components. In the browser they add a short delay so loading states are visible.
- **Saved sessions:** these are read with `useSyncExternalStore`. The server renders "nothing saved", and the browser's saved list replaces it once the page loads, which avoids hydration errors.
- **Modals:** these use the native `<dialog>` element, so the browser handles focus trapping, <kbd>Esc</kbd> to close and the backdrop.
