import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { savedScheduleService } from "@/services/savedScheduleService";
import { days, sessionById, sessions } from "@/test/fixtures";
import { MyScheduleView } from "@/components/my-schedule/MyScheduleView";

// s-12 and s-13 are both on day 2 and overlap (13:00–14:30 and 14:00–15:00).
const talk = sessionById("s-02");
const workshop = sessionById("s-12");
const clash = sessionById("s-13");

function renderView(savedIds: string[] = []) {
  savedIds.forEach((id) => savedScheduleService.save(id));
  const user = userEvent.setup();
  render(<MyScheduleView sessions={sessions} days={days} />);
  return user;
}

function storedIds() {
  return JSON.parse(window.localStorage.getItem("techconf:saved-sessions") ?? "[]");
}

describe("MyScheduleView", () => {
  it("shows an empty state that links back to the schedule", () => {
    renderView();

    expect(screen.getByRole("heading", { level: 1, name: "my schedule" })).toBeInTheDocument();
    expect(screen.getByText(/^0 sessions saved/)).toBeInTheDocument();
    expect(screen.getByText("no sessions saved yet")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Browse the schedule" })).toHaveAttribute("href", "/#schedule");
    expect(screen.queryByRole("button", { name: /clear all/i })).not.toBeInTheDocument();
  });

  it("lists saved sessions grouped by day", () => {
    renderView([clash.id, talk.id, workshop.id]);

    expect(screen.getByText(/^3 sessions saved · stored on this device/)).toBeInTheDocument();

    const day1 = screen.getByRole("region", { name: "Day 1, Nov 15" });
    const day2 = screen.getByRole("region", { name: "Day 2, Nov 16" });
    expect(screen.queryByRole("region", { name: "Day 3, Nov 17" })).not.toBeInTheDocument();

    expect(within(day1).getByText("1 session")).toBeInTheDocument();
    expect(within(day1).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([talk.title]);
    expect(within(day2).getByText("2 sessions")).toBeInTheDocument();
    // In schedule order, whatever order they were saved in.
    expect(within(day2).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      workshop.title,
      clash.title,
    ]);
  });

  it("warns about sessions that overlap", () => {
    renderView([talk.id, workshop.id, clash.id]);

    expect(screen.getByText(`Overlaps with “${clash.title}”`)).toBeInTheDocument();
    expect(screen.getByText(`Overlaps with “${workshop.title}”`)).toBeInTheDocument();
    expect(screen.getAllByText(/^Overlaps with/)).toHaveLength(2);
  });

  it("removes a session, and the overlap warnings go with it", async () => {
    const user = renderView([talk.id, workshop.id, clash.id]);

    await user.click(screen.getByRole("button", { name: `Remove “${clash.title}” from My Schedule` }));

    expect(screen.getByText(/^2 sessions saved/)).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: clash.title })).not.toBeInTheDocument();
    expect(screen.queryByText(/^Overlaps with/)).not.toBeInTheDocument();
    expect(storedIds()).toEqual([talk.id, workshop.id]);
  });

  it("clears everything after the user confirms", async () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(true);
    const user = renderView([talk.id, workshop.id]);

    await user.click(screen.getByRole("button", { name: /clear all/i }));

    expect(confirm).toHaveBeenCalledWith("Remove all sessions from My Schedule?");
    expect(screen.getByText("no sessions saved yet")).toBeInTheDocument();
    expect(storedIds()).toEqual([]);
    confirm.mockRestore();
  });

  it("keeps everything when the user cancels Clear all", async () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    const user = renderView([talk.id, workshop.id]);

    await user.click(screen.getByRole("button", { name: /clear all/i }));

    expect(screen.getByText(/^2 sessions saved/)).toBeInTheDocument();
    expect(storedIds()).toEqual([talk.id, workshop.id]);
    confirm.mockRestore();
  });

  it("opens a saved session, and removing it in the modal updates the list", async () => {
    const user = renderView([talk.id, workshop.id]);

    await user.click(screen.getByRole("button", { name: `Show details: ${talk.title}` }));
    const modal = screen.getByRole("dialog", { name: talk.title });

    await user.click(within(modal).getByRole("button", { name: /^Remove/ }));
    expect(within(modal).getByRole("button", { name: /^Save/ })).toHaveTextContent("Add to my schedule");
    expect(screen.getByText(/^1 session saved/)).toBeInTheDocument();
  });

  it("renders a loading placeholder on the server, so the HTML matches before hydration", () => {
    savedScheduleService.save(talk.id);
    const html = renderToString(<MyScheduleView sessions={sessions} days={days} />);

    expect(html).toContain("Loading your saved sessions…");
    expect(html).not.toContain(talk.title);
    expect(html).not.toContain("no sessions saved yet");
  });
});
