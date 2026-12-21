import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";
import { sessions, speakerPage } from "@/test/fixtures";
import type { Session } from "@/types";
import { SpeakersSection } from "@/components/home/SpeakersSection";

const talks = new Map<string, Session>();
for (const session of sessions) if (!talks.has(session.speakerId)) talks.set(session.speakerId, session);

function renderSection(props: Partial<ComponentProps<typeof SpeakersSection>> = {}) {
  const handlers = {
    onOpenSpeaker: vi.fn(),
    onViewAll: vi.fn(),
    onShowFewer: vi.fn(),
    onRetry: vi.fn(),
  };
  render(
    <SpeakersSection
      page={speakerPage("all", 8)}
      status="idle"
      trackName={null}
      talks={talks}
      {...handlers}
      {...props}
    />,
  );
  return handlers;
}

function speakerCards() {
  return screen.queryAllByRole("button", { name: /@/ });
}

describe("SpeakersSection", () => {
  it("shows the first page as featured speakers", () => {
    renderSection();

    expect(screen.getByRole("heading", { name: "Featured speakers" })).toBeInTheDocument();
    expect(screen.getByText("Showing 8 of 12")).toBeInTheDocument();
    expect(speakerCards()).toHaveLength(8);
  });

  it("shows each speaker's first talk on their card", () => {
    renderSection();
    expect(screen.getByRole("button", { name: /^elena vasquez/i })).toHaveTextContent(
      "The next frontier of web development",
    );
  });

  it("opens a speaker when their card is clicked", async () => {
    const { onOpenSpeaker } = renderSection();

    await userEvent.click(screen.getByRole("button", { name: /^naomi tanaka/i }));
    expect(onOpenSpeaker).toHaveBeenCalledWith(expect.objectContaining({ id: "naomi-tanaka" }));
  });

  it("offers to load the remaining speakers", async () => {
    const { onViewAll } = renderSection();

    const viewAll = screen.getByRole("button", { name: /view all speakers/i });
    expect(viewAll).toHaveTextContent("+4");
    await userEvent.click(viewAll);
    expect(onViewAll).toHaveBeenCalledTimes(1);
  });

  it("shows a placeholder per missing speaker while loading more", () => {
    const { container } = render(
      <SpeakersSection
        page={speakerPage("all", 8)}
        status="loading-more"
        trackName={null}
        talks={talks}
        onOpenSpeaker={() => {}}
        onViewAll={() => {}}
        onShowFewer={() => {}}
        onRetry={() => {}}
      />,
    );

    expect(screen.getByRole("list")).toHaveAttribute("aria-busy", "true");
    expect(container.querySelectorAll('li[aria-hidden="true"]')).toHaveLength(4);
    expect(screen.getByRole("button", { name: /loading speakers/i })).toBeDisabled();
  });

  it("disables 'View all' while a track filter is loading", () => {
    renderSection({ status: "filtering" });

    expect(screen.getByRole("list")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("button", { name: /view all speakers/i })).toBeDisabled();
  });

  it("switches to 'All speakers' with a way back once everyone is shown", async () => {
    const { onShowFewer } = renderSection({ page: speakerPage("all", 12) });

    expect(screen.getByRole("heading", { name: "All speakers" })).toBeInTheDocument();
    expect(screen.getByText("Showing 12 of 12")).toBeInTheDocument();
    expect(speakerCards()).toHaveLength(12);
    expect(screen.queryByRole("button", { name: /view all speakers/i })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Show featured only" }));
    expect(onShowFewer).toHaveBeenCalledTimes(1);
  });

  it("names the track and hides the buttons when one page holds the whole track", () => {
    renderSection({ page: speakerPage("performance", 8), trackName: "Performance" });

    expect(screen.getByText("Showing 3 of 3 · Performance")).toBeInTheDocument();
    expect(speakerCards()).toHaveLength(3);
    expect(screen.queryByRole("button", { name: /view all|show featured/i })).not.toBeInTheDocument();
  });

  it("says so when a track has no speakers", () => {
    renderSection({ page: { speakers: [], total: 0, hasMore: false } });
    expect(screen.getByText("No speakers in this track yet.")).toBeInTheDocument();
  });

  it("shows an error with a retry button when loading fails", async () => {
    const { onRetry } = renderSection({ status: "error" });

    expect(screen.getByText("Couldn’t load speakers.")).toBeInTheDocument();
    expect(speakerCards()).toHaveLength(0);
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
