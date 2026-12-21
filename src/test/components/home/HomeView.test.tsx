import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getSpeakers } from "@/services/speakerService";
import { days, deferred, sessionById, sessions, speakerPage, speakers, tracks } from "@/test/fixtures";
import type { SpeakerPage } from "@/types";
import { HomeView } from "@/components/home/HomeView";

// Keep the real getSpeakers, wrapped in a spy so a test can check how it was
// called or make one call slow or failing.
vi.mock("@/services/speakerService", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/services/speakerService")>();
  return { ...actual, getSpeakers: vi.fn(actual.getSpeakers) };
});

const keynote = sessionById("s-01");

function renderHome() {
  const user = userEvent.setup();
  render(
    <HomeView
      initialSpeakers={speakerPage("all", 8)}
      sessions={sessions}
      featured={keynote}
      days={days}
      tracks={tracks}
    />,
  );
  return user;
}

function trackCard(name: string) {
  return within(screen.getByRole("group", { name: "Filter by track" })).getByRole("button", {
    name: new RegExp(`^${name}`, "i"),
  });
}

/** Names on the speaker cards, in the order they are shown. */
function speakerNames() {
  const list = within(document.getElementById("speakers")!).getByRole("list");
  return within(list)
    .queryAllByRole("button")
    .map((card) => speakers.find((speaker) => card.textContent?.includes(speaker.name))?.name);
}

function dialog() {
  return document.querySelector("dialog")!;
}

describe("HomeView", () => {
  beforeEach(() => {
    vi.mocked(getSpeakers).mockReset(); // back to the real implementation
  });

  it("shows the hero, the tracks, the first 8 speakers and 4 highlighted sessions", () => {
    renderHome();

    expect(screen.getByRole("heading", { level: 1, name: "where code meets the machine" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Filter by track" })).toBeInTheDocument();
    expect(screen.getByText("Showing 8 of 12")).toBeInTheDocument();
    expect(speakerNames()).toHaveLength(8);
    expect(screen.getByText("4 of 19 sessions")).toBeInTheDocument();
  });

  describe("track filter", () => {
    it("filters both the speakers and the schedule", async () => {
      const user = renderHome();

      await user.click(trackCard("performance"));

      expect(await screen.findByText("Showing 3 of 3 · Performance")).toBeInTheDocument();
      expect(getSpeakers).toHaveBeenCalledWith({ track: "performance", limit: 8 });
      expect(speakerNames()).toEqual(["Ryan O'Sullivan", "Dinesh Chugtai", "Amara Diallo"]);
      expect(screen.getByText("4 of 6 sessions · Performance")).toBeInTheDocument();
    });

    it("goes back to everything when the track is clicked again", async () => {
      const user = renderHome();

      await user.click(trackCard("performance"));
      await screen.findByText("Showing 3 of 3 · Performance");
      await user.click(trackCard("performance"));

      expect(await screen.findByText("Showing 8 of 12")).toBeInTheDocument();
      expect(screen.getByText("4 of 19 sessions")).toBeInTheDocument();
    });

    it("ignores a slow response that arrives after the user picked another track", async () => {
      const slow = deferred<SpeakerPage>();
      vi.mocked(getSpeakers).mockImplementationOnce(() => slow.promise);
      const user = renderHome();

      await user.click(trackCard("performance")); // this request hangs
      await user.click(trackCard("accessibility")); // this one answers at once
      expect(await screen.findByText("Showing 3 of 3 · Accessibility")).toBeInTheDocument();

      await act(async () => slow.resolve(speakerPage("performance")));

      expect(screen.getByText("Showing 3 of 3 · Accessibility")).toBeInTheDocument();
      expect(speakerNames()).toEqual(["Naomi Tanaka", "Priya Sharma", "Fatima Al-Rashid"]);
    });

    it("shows an error when loading fails, and Try again reloads the track", async () => {
      vi.mocked(getSpeakers).mockRejectedValueOnce(new Error("offline"));
      const user = renderHome();

      await user.click(trackCard("tooling"));
      expect(await screen.findByText("Couldn’t load speakers.")).toBeInTheDocument();

      await user.click(screen.getByRole("button", { name: "Try again" }));
      expect(await screen.findByText("Showing 3 of 3 · Tooling")).toBeInTheDocument();
    });

    it("ignores a failure from a request the user has already moved on from", async () => {
      const slow = deferred<SpeakerPage>();
      vi.mocked(getSpeakers).mockImplementationOnce(() => slow.promise);
      const user = renderHome();

      await user.click(trackCard("performance")); // this request will fail later
      await user.click(trackCard("tooling"));
      expect(await screen.findByText("Showing 3 of 3 · Tooling")).toBeInTheDocument();

      await act(async () => slow.reject(new Error("offline")));

      expect(screen.queryByText("Couldn’t load speakers.")).not.toBeInTheDocument();
      expect(speakerNames()).toEqual(["James Okonkwo", "Lucas Moreau", "Tom Kowalski"]);
    });
  });

  describe("view all speakers", () => {
    it("loads the rest of the speakers, then shows the featured 8 again", async () => {
      const scrollIntoView = vi.spyOn(Element.prototype, "scrollIntoView");
      const user = renderHome();

      await user.click(screen.getByRole("button", { name: /view all speakers/i }));

      expect(await screen.findByText("Showing 12 of 12")).toBeInTheDocument();
      expect(getSpeakers).toHaveBeenCalledWith({ track: "all", offset: 8 });
      expect(speakerNames()).toHaveLength(12);

      await user.click(screen.getByRole("button", { name: "Show featured only" }));
      expect(screen.getByText("Showing 8 of 12")).toBeInTheDocument();
      expect(speakerNames()).toHaveLength(8);
      expect(scrollIntoView).toHaveBeenCalled();
      scrollIntoView.mockRestore();
    });

    it("shows placeholders while the next page loads", async () => {
      const slow = deferred<SpeakerPage>();
      vi.mocked(getSpeakers).mockImplementationOnce(() => slow.promise);
      const user = renderHome();

      await user.click(screen.getByRole("button", { name: /view all speakers/i }));
      expect(screen.getByRole("button", { name: /loading speakers/i })).toBeDisabled();

      await act(async () =>
        slow.resolve({ speakers: speakerPage("all", 12).speakers.slice(8), total: 12, hasMore: false }),
      );
      expect(screen.getByText("Showing 12 of 12")).toBeInTheDocument();
    });
  });

  describe("modals", () => {
    it("opens the featured keynote from the hero", async () => {
      const user = renderHome();

      await user.click(screen.getByRole("button", { name: "View talk" }));
      expect(screen.getByRole("dialog", { name: keynote.title })).toBe(dialog());
    });

    it("opens a speaker from their card, then one of their sessions", async () => {
      const user = renderHome();

      await user.click(screen.getByRole("button", { name: /^naomi tanaka/i }));
      const modal = screen.getByRole("dialog", { name: "Naomi Tanaka" });

      await user.click(within(modal).getByRole("button", { name: /^Screen readers deserve better components/ }));
      expect(screen.getByRole("dialog", { name: "Screen readers deserve better components" })).toBeInTheDocument();

      await user.click(within(dialog()).getByRole("button", { name: "Close" }));
      expect(dialog().open).toBe(false);
    });

    it("opens a session from the schedule, and saving it there updates the ticket", async () => {
      const user = renderHome();
      const highlight = sessionById("s-04");

      await user.click(screen.getByRole("button", { name: `Show details: ${highlight.title}` }));
      await user.click(within(dialog()).getByRole("button", { name: /^Save/ }));
      await user.keyboard("{Escape}");

      const ticket = screen.getByRole("heading", { name: highlight.title }).closest("article")!;
      expect(within(ticket).getByRole("button", { name: /^Remove/ })).toHaveAttribute("aria-pressed", "true");
    });
  });
});
