import type { ConferenceDay } from "@/types";

export const conference = {
  name: "DevHorizon 2026",
  logo: "DEVHORIZON_26",
  headline: "where code meets the machine",
  watermark: "HORIZON",
  description: "A three-day conference for engineers who build the interfaces humans use every day.",
  dates: "Nov 15–17, 2026",
  datesShort: "Nov 15-17, 2026",
  venue: "Pier 70",
  city: "San Francisco, CA",
  venueShort: "Pier 70, SF",
  featuredSessionId: "s-01",
  /** Larger portrait used in the heo panel. */
  featuredPhoto: "/speakers/elena-vasquez-keynote.jpg",
};

export const conferenceDays: ConferenceDay[] = [
  { id: "day-1", label: "Day 1", date: "Nov 15" },
  { id: "day-2", label: "Day 2", date: "Nov 16" },
  { id: "day-3", label: "Day 3", date: "Nov 17" },
];
