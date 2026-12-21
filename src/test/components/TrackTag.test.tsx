import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Chip, TrackTag } from "@/components/TrackTag";

describe("TrackTag", () => {
  it("shows the track's display name in its colour", () => {
    render(<TrackTag track="accessibility" />);
    expect(screen.getByText("Accessibility")).toHaveClass("bg-t-accessibility");
  });
});

describe("Chip", () => {
  it("renders its children with the dark tone by default", () => {
    render(<Chip>#Testing</Chip>);
    expect(screen.getByText("#Testing")).toHaveClass("border-line", "text-mute");
  });

  it("switches colours for the light tone", () => {
    render(<Chip tone="light">Workshop</Chip>);
    expect(screen.getByText("Workshop")).toHaveClass("border-ink/30", "text-ink/80");
  });
});
