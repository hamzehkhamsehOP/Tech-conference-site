import type { TrackId } from "@/types";

interface TrackStyle {
  bg: string;
  text: string;
}

export const trackStyles: Record<TrackId, TrackStyle> = {
  frontend: { bg: "bg-t-frontend", text: "text-t-frontend" },
  performance: { bg: "bg-t-performance", text: "text-t-performance" },
  accessibility: { bg: "bg-t-accessibility", text: "text-t-accessibility" },
  tooling: { bg: "bg-t-tooling", text: "text-t-tooling" },
};
